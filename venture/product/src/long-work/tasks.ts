/**
 * Tasks (step 23): a long tool call becomes a job with a handle.
 * The handle is the step 19 Workflow instance ID. Status lives in a
 * company-scoped TaskStore so get_job_status and (when the SDK gains a
 * runtime) tasks/get read the same row. Another company never sees it.
 */

import { processInstanceId } from "../process-id";
import { startOnce, type WorkflowStarter } from "../start-once";

export type TaskStatus =
  | "running"
  | "waiting_for_you"
  | "ready_to_approve"
  | "complete"
  | "failed"
  | "stopped";

export interface TaskRecord {
  taskId: string;
  companyId: string;
  /** Person who started the job; re-checked before consequential steps. */
  startedBy: string;
  period: string;
  status: TaskStatus;
  startedAt: string;
  updatedAt: string;
  /** Short summary only — never record contents. */
  summary: string;
  result?: Record<string, unknown>;
}

export interface TaskStore {
  put(task: TaskRecord): Promise<void>;
  get(taskId: string): Promise<TaskRecord | null>;
}

/** In-memory store for tests and local; Neon/DO replaces it later. */
export class MemoryTaskStore implements TaskStore {
  private readonly rows = new Map<string, TaskRecord>();

  async put(task: TaskRecord): Promise<void> {
    this.rows.set(task.taskId, { ...task });
  }

  async get(taskId: string): Promise<TaskRecord | null> {
    const row = this.rows.get(taskId);
    return row ? { ...row } : null;
  }
}

export interface StartCloseTaskInput {
  companyId: string;
  userId: string;
  period: string;
  workflows: WorkflowStarter;
  store: TaskStore;
  now?: Date;
}

export interface StartCloseTaskResult {
  taskId: string;
  created: boolean;
  status: TaskStatus;
  summary: string;
  /** Tenant envelope written onto the Workflow params. */
  envelope: { companyId: string; userId: string; period: string; startedBy: string };
}

/**
 * Start the monthly-close Workflow once and record the task handle.
 * Returns immediately with status "running" — never waits for the run.
 */
export async function startCloseTask(
  input: StartCloseTaskInput,
): Promise<StartCloseTaskResult> {
  const { companyId, userId, period, workflows, store } = input;
  const now = (input.now ?? new Date()).toISOString();
  const taskId = processInstanceId(companyId, period);
  const envelope = {
    companyId,
    userId,
    period,
    startedBy: userId,
  };
  const result = await startOnce(workflows, taskId, {
    companyId,
    period,
    startedBy: userId,
  });
  const existing = await store.get(taskId);
  const task: TaskRecord = {
    taskId,
    companyId,
    startedBy: userId,
    period,
    status: result.created ? "running" : (existing?.status ?? "running"),
    startedAt: existing?.startedAt ?? now,
    updatedAt: now,
    summary: result.created
      ? `Close ${period} started; workflow ${taskId} is running.`
      : `Close ${period} already running as ${taskId}.`,
  };
  await store.put(task);
  return {
    taskId,
    created: result.created,
    status: task.status,
    summary: task.summary,
    envelope,
  };
}

export interface JobStatusResult {
  ok: boolean;
  taskId?: string;
  status?: TaskStatus;
  period?: string;
  summary?: string;
  result?: Record<string, unknown>;
  recentEvents?: Array<Record<string, unknown>>;
  error?: string;
}

/**
 * Status for the signed-in company only. A handle from another company
 * is indistinguishable from an unknown handle (no existence leak).
 */
export async function getJobStatus(input: {
  taskId: string;
  companyId: string;
  store: TaskStore;
  recentEvents?: Array<Record<string, unknown>>;
}): Promise<JobStatusResult> {
  const task = await input.store.get(input.taskId);
  if (!task || task.companyId !== input.companyId) {
    return {
      ok: false,
      error: "No job with that handle for this company. Check the id you were given.",
    };
  }
  return {
    ok: true,
    taskId: task.taskId,
    status: task.status,
    period: task.period,
    summary: task.summary,
    ...(task.result ? { result: task.result } : {}),
    ...(input.recentEvents ? { recentEvents: input.recentEvents } : {}),
  };
}

/** Update status (Workflow / event listeners). Refuses cross-tenant writes. */
export async function updateTaskStatus(input: {
  taskId: string;
  companyId: string;
  store: TaskStore;
  status: TaskStatus;
  summary?: string;
  result?: Record<string, unknown>;
  now?: Date;
}): Promise<TaskRecord | null> {
  const task = await input.store.get(input.taskId);
  if (!task || task.companyId !== input.companyId) return null;
  const next: TaskRecord = {
    ...task,
    status: input.status,
    updatedAt: (input.now ?? new Date()).toISOString(),
    ...(input.summary ? { summary: input.summary } : {}),
    ...(input.result ? { result: input.result } : {}),
  };
  await input.store.put(next);
  return next;
}
