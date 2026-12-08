/**
 * The platform's workers as versioned definitions, with the role contract
 * each is held to. The policy in docs/platform-policy.md is the source; this
 * file turns it into data the control plane registers.
 */

import type { RoleContract } from "./contracts";
import type { WorkerDefinition, WorkerRegistry } from "./workers";

export interface WorkerWithContract {
  definition: WorkerDefinition;
  contract: RoleContract;
}

export const WORKER_DEFINITIONS: WorkerWithContract[] = [
  {
    definition: {
      id: "categorizer",
      instructions: "Suggest a bookkeeping category for a bank line from the expert's approved rules.",
      tools: ["suggest_category", "list_transactions"],
    },
    contract: {
      workerId: "categorizer",
      tools: ["suggest_category", "list_transactions"],
      processes: [],
      dataClasses: ["customer-financial"],
    },
  },
  {
    definition: {
      id: "close",
      instructions: "Run a shop's monthly close and post only after the reviewer approves.",
      tools: [
        "start_close",
        "get_close_status",
        "list_exceptions",
        "approve_close",
        "post_entries",
      ],
    },
    contract: {
      workerId: "close",
      tools: [
        "start_close",
        "get_close_status",
        "list_exceptions",
        "approve_close",
        "post_entries",
      ],
      processes: ["monthly-close"],
      dataClasses: ["customer-financial"],
    },
  },
  {
    definition: {
      id: "owner-questions",
      instructions: "Answer the owner's money questions exactly from the books, or say you cannot.",
      tools: ["ask_books", "list_transactions", "get_close_status"],
    },
    contract: {
      workerId: "owner-questions",
      tools: ["ask_books", "list_transactions", "get_close_status"],
      processes: [],
      dataClasses: ["customer-financial", "personal"],
    },
  },
];

export function registerAll(registry: WorkerRegistry): void {
  for (const { definition } of WORKER_DEFINITIONS) {
    registry.register(definition);
  }
}

export function contractFor(workerId: string): RoleContract {
  const found = WORKER_DEFINITIONS.find((w) => w.definition.id === workerId);
  if (!found) throw new Error(`unknown worker: ${workerId}`);
  return found.contract;
}
