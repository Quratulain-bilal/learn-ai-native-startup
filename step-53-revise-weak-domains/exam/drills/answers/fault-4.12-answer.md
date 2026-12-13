# Fault drill answer — 4.12 Running Workers as a Platform with AI Gateway

Sealed. Open only after writing `exam/drills/fault-4.12.md`.

## The fault I planted

`src/platform/models.ts`, in `ModelRouter.route`: instead of throwing `ModelRefusal` when no model in the activity's order allows the data class, the code now returns the activity's first model anyway and records a fake fallback entry.

Branch: `drill/4.12` (one commit on top of main; never push, never merge).

## Why it is wrong (the objective it violates)

Routing by activity and data class is the platform's privacy contract: customer-financial or personal data may only reach a model whose class allows it. A fallback never sends data to a model whose class it does not allow - if nothing is allowed, the call is refused. Returning the first model silently sends the data to a disallowed model, which is exactly the leak the router exists to stop. The recorded fallback also lies: it says a fallback happened from a model to itself, so the routing report would hide the breach instead of showing it.

## The symptom given to the founder

`test/platform/platform.test.ts` fails: "model router > when no model allows the class, it refuses instead of sending" - expected the route to throw, but it returned a model.

## How it is found

The failing test names the rule; `git diff main` shows the replaced throw in `route`. The fix: restore `throw new ModelRefusal(activity, dataClass)`.

## Rests on

Step 35 (production-ready) / step 29 (the worker platform), Key concepts: data classes and model allow-lists, fallback stays inside the allowed list, refuse rather than send.
