# Princeton / Google ReAct Reasoning and Acting, 2022–2023

## Case ID

`CASE.PRINCETON_GOOGLE.REACT.REASONING_ACTING.2022_2023`

## Why This Case Matters

ReAct makes the agent loop observable: a model alternates task context, an allowed external action and the returned observation, so a failed or informative result can change the next action. The case also has unusually useful negative evidence—ReAct did not beat reasoning-only prompting on every task—and explicit safety boundaries that prevent benchmark action from being mistaken for production authorization.

## Narrative

### Before

Reasoning-only prompts could form multi-step explanations but remained ungrounded in a changing external environment; acting-only methods could interact with tools but often failed to decompose goals, track progress or synthesize a final answer.

### Pressure Builds

In the paper's Apple Remote example, the first search identified Front Row, but a second search returned ambiguous names. A fixed one-search workflow could not finish, reason-only prompting misidentified the software, and act-only prompting reached useful observations but ended with an incorrect `Finish[yes]` action.

### Turning Point

ReAct interleaved Thought, Action and Observation. The failed Front Row search changed the next query to `Front Row (software)`; the returned page then supported `Finish[keyboard function keys]`. The external observation, not merely a longer generated explanation, altered the subsequent action.

### Cascade

For HotpotQA and FEVER the action space was restricted to Search, Lookup and Finish through a simple Wikipedia API. Human-written few-shot trajectories supplied examples, a frozen PaLM-540B generated thoughts and actions, and explicit step limits bounded fallback. In ALFWorld and WebShop, sparse reasoning helped track goals and select among textual environment actions.

### Decision

The authors ablated the same trajectories into Standard, CoT, Act and ReAct prompts, then compared reason-only, act-only and interleaved approaches. They evaluated 134 unseen ALFWorld games across six prompt permutations and 500 WebShop test instructions, while also comparing HotpotQA exact match and FEVER accuracy.

### Outcome

ReAct beat Act on HotpotQA (27.4 versus 25.7) and FEVER (60.9 versus 58.9), but trailed CoT on HotpotQA (27.4 versus 29.4). Hybrid methods reached 35.1 HotpotQA exact match and 64.6 FEVER accuracy, still far below the listed supervised task-specific results. On ALFWorld, the best of six ReAct prompts reached 71% success versus 45% for the best Act prompt, while the ReAct six-prompt average was 57%. On WebShop, ReAct success was 40.0%, Act 30.1% and human expert 59.6% across 500 instructions.

### Aftermath

ReAct became a widely reused template for language-model agents because it exposes how observations affect actions. The paper's ethics statement explicitly limited experiments to Wikipedia and a simulated WebShop without dangerous actions: agents could not actually buy products or edit Wikipedia. The results establish task value in bounded research environments, not production identity, authorization, transaction safety or long-horizon reliability.

## Explained Numbers

- `6 / 3 few-shot trajectories`: manually composed HotpotQA / FEVER examples, not training-set scale or a proof that prompt selection is irrelevant.
- `7 / 5 steps`: HotpotQA / FEVER ReAct limits before a hybrid fallback; more steps did not improve performance in the authors' setup.
- `27.4 versus 29.4`: ReAct versus CoT HotpotQA exact match, evidence that external action does not universally outperform static reasoning.
- `60.9 versus 56.3`: ReAct versus CoT FEVER accuracy, evidence that retrieval helped in this fact-verification task.
- `134 games`: unseen ALFWorld evaluation episodes; best-of-six ReAct success was 71% and the six-prompt average 57%.
- `500 instructions`: WebShop test denominator; ReAct success was 40.0%, Act 30.1% and human expert 59.6%.

## Evidence Boundaries

- PaLM-540B was not openly accessible; prompts and some GPT-3 code improve but do not complete reproducibility of the primary experiments.
- Human-written trajectories and prompt selection are part of the intervention; the paper does not isolate every individual mechanism.
- Benchmarks use different tasks, metrics and action spaces, so results cannot be averaged into one universal agent score.
- ALFWorld's 71% is a best-of-six result and should be shown alongside the 57% six-prompt average.
- WebShop's Buy Now did not create a real purchase, and Wikipedia actions could not edit the source; permission, fraud, rollback and liability were not production-tested.
- Interpretable natural-language traces can aid inspection but are not guaranteed faithful explanations of internal model computation.

## Sources

- https://openreview.net/pdf?id=WE_vluYUL-X
- https://react-lm.github.io/
- https://arxiv.org/abs/2210.03629
- https://www.nist.gov/news-events/news/2025/08/lessons-learned-consortium-tool-use-agent-systems
- https://www.nccoe.nist.gov/sites/default/files/2026-02/accelerating-the-adoption-of-software-and-ai-agent-identity-and-authorization-concept-paper.pdf
