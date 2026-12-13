# Diagnostic 29 — 35 questions, 60 minutes

Closed book, no AI app open. Answer on paper or in a plain text file.

**1.** Exhibit: a task's status responses.

- **A. Start the task again; it has stopped working**
- **B. Nothing: the task finishes by itself at 09:40**
- **C. Wait, then poll the status again until it says completed**
- **D. Approve the review step, and the task continues to completion**

**2.** A founder is tempted to call a paid pilot "revenue". What does the academy say? *Choose one.*

- **A. Leave it out entirely; pilots aren't real money**
- **B. Calling it revenue is fine if the pilot is likely to convert**
- **C. Calling it revenue is fine: money came in**
- **D. Say what it is: a paid pilot, with its amount and terms**

**3.** A founder changes how documents are split into passages. How do they know search didn't get worse? *Choose one.*

- **A. Try a dozen typical questions by hand and check that the answers still look about right**
- **B. Ask the model to compare old and new passages and say which split is better**
- **C. Run the fixed retrieval question set in CI, which checks the right passages are found**
- **D. Wait for customers to report worse answers after the change ships**

**4.** A finding can't be fixed before the pilot. What does the academy expect? *Choose one.*

- **A. Fix it partly, and mark it as fixed in the review**
- **B. Note it in the backlog, and decide at the end of the pilot whether it matters**
- **C. Fix the most visible part of it, so pilot customers don't notice it**
- **D. Accept it in writing, with a reason, an owner and a date to revisit**

**5.** An advisor tells a founder: "Your interviews were with friends of friends; three of the ten said they would 'definitely' buy." The founder wants to proceed. What should the founder weigh? *Choose one.*

- **A. Three "definite" buyers in ten is a strong signal, and friends of friends have little reason to flatter**
- **B. The advisor is right, so the founder should rerun the same questions with strangers by email**
- **C. The advisor's view is one opinion; the founder should run ten more interviews with the same group**
- **D. Friends and future promises are weak evidence; seek actions, such as a pilot, from strangers in the profile**

**6.** A tool's input schema accepts any string for a "period" field, and the model sometimes sends "last month-ish". Which change helps most? *Choose one.*

- **A. A tight schema, such as year and month in a fixed format, with a clear error if wrong**
- **B. Accept the string, and have the tool ask the model to restate it as a date first**
- **C. Accept the string and let the tool work out the period from whatever words it is given**
- **D. Ask the model, in the tool's description, to be precise whenever it writes dates**

**7.** A founder writes a kill criterion before interviews. Which one is best? *Choose one.*

- **A. "If fewer than 4 of 10 owners paid for help with this last year, we change the problem or buyer"**
- **B. "If the interviews go badly, we will rethink the idea and decide what to do next with the team"**
- **C. "If nobody likes the idea after hearing the pitch, we will stop and look for a new idea to test"**
- **D. "If at least 7 of 10 owners say the idea would help them, we go ahead and build it"**

**8.** A founder logs their choice of which data queries the dashboard may use before the co-founder argues for others. Why does the academy ask this? *Choose one.*

- **A. So the decision log has an entry before the build starts**
- **B. So graders see the first choice made, not the one that was kept**
- **C. The founder makes the design call first, so the decision is theirs**
- **D. So the co-founder's suggestions count only as tie-breakers**

**9.** Put these in order for production readiness: (1) alert on symptoms; (2) set service levels for the jobs customers care about; (3) run an incident drill with the runbook; (4) load-test at ten times volume. *Choose one.*

- **A. 4, 2, 1, 3**
- **B. 3, 4, 2, 1**
- **C. 1, 2, 3, 4**
- **D. 2, 3, 1, 4**

**10.** Under the PPP strategy, when should a startup pivot to independence? *Choose one.*

- **A. As soon as a rival pivots away from the same incumbent and its marketplace**
- **B. When the incumbent first raises its marketplace fees**
- **C. When its pivot triggers are met, measured against the founder's own thresholds**
- **D. As soon as it has its first ten paying customers, whatever the numbers say**

**11.** A worker's job uses four model calls. A founder wants the cost per job. Which approach is right? *Choose one.*

- **A. Add up the input and output tokens of all four calls, each priced at its model's rates**
- **B. Take the cost of the first call and multiply it by four; the calls in one job are about the same**
- **C. Divide the month's whole model bill by the number of customers, which gives the cost of each job directly**
- **D. Use the output tokens only: input tokens are cheap enough that they make little difference**

**12.** A search tool finds no passage close enough to a question. What should it do? *Choose one.*

- **A. Return the nearest passage anyway: some answer beats no answer**
- **B. Return the nearest passage with a note that it may not answer the question**
- **C. Abstain: say plainly that the documents don't answer the question**
- **D. Let the model answer from general knowledge, without saying so**

**13.** Why does a canary use about one assignment in ten? *Choose one.*

- **A. It limits harm if the release is worse, while giving enough work to measure**
- **B. It matches the share of customers who opt in to new releases**
- **C. It keeps the canary's model costs below the learning budget**
- **D. It is the share at which the gate's error estimates become exact for every release**

**14.** A founder's `CLAUDE.md` pins `@earendil-works/pi-durable` to the 1.8.x range. Why? *Choose one.*

- **A. So an update can't change the worker's behaviour without the founder knowing**
- **B. So every machine that installs the project gets exactly the same build of it**
- **C. So the host caches the library between requests and the worker starts faster**
- **D. So the version matches the one in the academy's step, which the grader requires**

**15.** Put these in order for getting paid: (1) check payment on the server on every call; (2) put the price live in test mode; (3) meter from usage rows; (4) write the order form and terms. *Choose one.*

- **A. 3, 2, 4, 1**
- **B. 4, 1, 2, 3**
- **C. 1, 3, 2, 4**
- **D. 2, 3, 1, 4**

**16.** Exhibit: a security review row.

- **A. Encrypt the address in the response, so only the model can read it**
- **B. Return only the fields the job needs, with a test the address never appears**
- **C. Mask the address in the logs, so it isn't stored anywhere it could later leak**
- **D. Accept the risk: the customer already knows their own address**

**17.** A founder researches competitors with an AI research tool and finds strong support for their idea in every source. What trap does the academy warn about? *Choose one.*

- **A. Loss of objectivity: a tool that can find anything finds support for anything, so ask for the case against**
- **B. Scope creep: the founder is adding features because the research makes every one of them look needed**
- **C. Competitor neglect: the founder has assumed that no other company is already working on the same problem**
- **D. Price anchoring: the founder will set a price too low because competitors' prices seem low**

**18.** A builder and an accountant found a company that will piggyback on accounting systems. Under the PPP strategy, what does the accountant's judgment become? *Choose one.*

- **A. Nothing the product holds itself; the vendors' systems already hold the rules**
- **B. The knowledge the expert-in-the-middle works by, captured as approved rules, and part of the moat**
- **C. Training data for the vendor's own AI features, shared under the marketplace's terms**
- **D. A one-time setup of each customer's account, after which the vendor's rules take over**

**19.** A manager answers, "Oh, invoicing is fine, mostly." What is the best probe? *Choose one.*

- **A. "OK. Let's move on to the next question, about staff schedules."**
- **B. "When was the last time it wasn't fine? Walk me through it."**
- **C. "Are you sure? Most managers I've spoken to say it is a real problem."**
- **D. "Could you rate it from 1 to 10, so I can compare your answer with other managers?"**

**20.** Which retention measure tells a founder most about product-market fit? *Choose one.*

- **A. Cohort retention at Day 7 and Day 30**
- **B. The number of features used per session**
- **C. Total active users this month**
- **D. The time each session lasts**

**21.** After a change by the coding agent, 3 of 120 tests fail. The founder wants to keep iterating quickly while the agent fixes them. What is the sensible way to rerun tests? *Choose one.*

- **A. Mark the three tests as skipped for now, so that the suite is green and the agent can move on to other work**
- **B. Skip the tests until all three fixes are done, then run the full suite once at the very end of the day**
- **C. Rerun only the three failing tests after each fix, then run the whole suite once before committing**
- **D. Rerun the full suite after every small fix, so that nothing can ever slip through between the fixes**

**22.** A founder chooses their channel. What should it come from? *Choose one.*

- **A. The channel the largest competitor gets most of its customers from**
- **B. The cheapest channel to try first, whatever the buyers use**
- **C. The channel the founder is most comfortable working in**
- **D. Where interviews and pilots showed the buyers already are**

**23.** Why does the academy want the startup to run its own operations on its own platform? *Choose one.*

- **A. Because the platform's usage numbers look larger with the startup's jobs in**
- **B. The company proves its product by depending on it for real work**
- **C. Because customers can then see how the startup runs its own internal work**
- **D. Because it is cheaper than buying the operations tools other companies use**

**24.** Exhibit: a pilot's iteration log.

- **A. The customer's satisfaction score for cycle 2**
- **B. Nothing: a heard problem is enough for one cycle**
- **C. The change made and its measured effect**
- **D. The name of the person who complained**

**25.** Which TWO hard tests prove a Pi Durable worker in a Durable Object is ready? *Choose two.*

- **A. A crash right after a side effect, with no repeat on restart**
- **B. A run under heavy load, with a hundred conversations at once**
- **C. A run with a recorded model answer, checked against a saved transcript**
- **D. A rejection and a missed deadline, each handled as the spec says**

**26.** Which TWO make the evaluation gate trustworthy? *Choose two.*

- **A. The gate is skipped when a lesson seems obviously right**
- **B. It tests candidates on held-out cases they never saw**
- **C. The gate uses the cases the lesson was learned from**
- **D. The judge is not the lesson's author**

**27.** A founder sets a sprint cadence for the team. What is the main purpose? *Choose one.*

- **A. A regular rhythm for planning, building and review, so work moves without the founder**
- **B. To match the two-week sprints that investors expect to see in a startup's team**
- **C. To set firm deadlines: teams work faster near the end of a sprint**
- **D. To let the coding agent choose what to build in each sprint by itself**

**28.** A startup proves tenant isolation in Postgres. Which other stores must the cross-tenant suite cover? *Choose one.*

- **A. Only the stores that the coding agent's audit marks as risky after reading the code**
- **B. Every store holding customer data: durable objects, workflows, files, logs and memory**
- **C. Only file storage: uploaded files are where most real tenant leaks are found**
- **D. None; if the database is isolated, every store built on top of it inherits that isolation**

**29.** Put these in order: (1) dreaming proposes candidates; (2) experience records are written; (3) the evaluation gate tests candidates on held-out cases; (4) a passing candidate goes on to release. *Choose one.*

- **A. 2, 3, 1, 4**
- **B. 2, 1, 3, 4**
- **C. 2, 1, 4, 3**
- **D. 1, 2, 3, 4**

**30.** A founder wants to publish a case study of their first client. What must they have? *Choose one.*

- **A. The client's written permission to the case study and its numbers**
- **B. The coding agent's check that all the numbers in it look reasonable**
- **C. A verbal yes from the client's staff on a call**
- **D. A screenshot of the client's dashboard, with the figures blurred**

**31.** A worker costs $0.40 in model calls and $0.10 in runtime per job, plus 6 minutes of review at $30 an hour. The price per accepted job is $8. What is Contribution I per job? *Choose one.*

- **A. $2.00**
- **B. $4.50**
- **C. $5.00**
- **D. $7.50**

**32.** Which TWO make a tool's error useful to the model? *Choose two.*

- **A. It says what was wrong with the call, in plain words the model can act on**
- **B. It says what to do next, such as a valid value or the allowed range**
- **C. It includes the server's full stack trace, so that nothing is hidden from it**
- **D. It returns only a numeric error code, to keep the response small and cheap**

**33.** Which TWO stop new debt while old debt is paid down? *Choose two.*

- **A. A goal to cut the number of open debt items by half each month**
- **B. Checks that block a change from merging when it breaks a rule**
- **C. Decisions written into the standing instructions every session reads**
- **D. A weekly agent audit that lists any new problems it finds**

**34.** Exhibit: a trace from one run of a support worker.

- **A. Each call resends the conversation so far, so input tokens grow every turn, and the same tool ran twice**
- **B. The worker should be moved to a bigger model: three calls show that it can't do the job in one call**
- **C. The run failed; the last call requested no tool and therefore produced no answer for the customer**
- **D. The model's output is the main cost of the run, so shorter answers would make the most difference to the cost**

**35.** Why must the cross-tenant suite keep passing in every later step? *Choose one.*

- **A. Every change can open a new path between companies, so the proof is repeated**
- **B. Because the suite also checks speed, which later steps can slow down without notice**
- **C. Because the rubric checks it only at the milestone steps**
- **D. Because the suite is cheaper to keep than to rewrite when a later step needs it**
