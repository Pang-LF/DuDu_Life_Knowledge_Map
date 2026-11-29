# Meta / UCL Retrieval-Augmented Generation over Wikipedia, 2020

## Case ID

`CASE.META.RAG.WIKIPEDIA.RETRIEVAL.2020`

## Why This Case Matters

RAG separates a fixed generator's parametric state from an external, replaceable document index. The case demonstrates that application capability can change when retrieval state changes even if model parameters do not, while also exposing new failure paths in query construction, retrieval, source quality, context assembly and generation.

## Narrative

### Before

Pretrained sequence models stored substantial statistical knowledge in parameters, but precise access, provenance and local knowledge updates remained difficult. Knowledge-intensive generation relied too heavily on a closed parameter state.

### Pressure Builds

The research system used a roughly 400-million-parameter BART-large generator while its December 2018 Wikipedia corpus contained about 21 million non-overlapping 100-word passages. The parameter count and passage count described separate state boundaries rather than one combined model size.

### Turning Point

The team combined a DPR-initialized dense retriever with BART. For each question, the retriever ranked top-k passages and the generator conditioned on the question plus retrieved text. RAG-Sequence and RAG-Token marginalized over documents at sequence and token levels respectively.

### Cascade

External text could be inspected, replaced and expanded, but system performance now depended on query encoding, corpus coverage, ranking, selected passages and generation. The retrieved document was treated as a latent variable, and the retriever and generator were trained jointly without direct labels for the correct document on each example.

### Decision

The authors kept Wikipedia as non-parametric memory that could be hot-swapped. With 2016 and 2018 indexes, world-leader questions reached 70% and 68% accuracy when the index matched the requested year, versus 12% and 4% when deliberately mismatched, without retraining the generator.

### Outcome

The paper reported state-of-the-art results on three open-domain QA tasks at publication and more specific, diverse and factual generation than a parametric-only BART baseline. In 452 paired Jeopardy question-generation comparisons, evaluators judged RAG more factual in 42.7% of pairs, BART more factual in 7.1%, and both factual in a further 17%.

### Aftermath

RAG became a widely reused architecture pattern for connecting generative models to updateable evidence. The paper also warned that Wikipedia and other sources can contain factual errors and bias; retrieved context does not itself guarantee permission, truth, citation fidelity, production reliability or safe business action.

## Explained Numbers

- `400M parameters`: BART-large generator scale, a shared model-state quantity rather than external document count.
- `21M passages`: approximately 21 million 100-word Wikipedia chunks in the searchable non-parametric memory, not model parameters or all current Wikipedia pages.
- `70% / 68% versus 12% / 4%`: matched versus mismatched 2016 / 2018 world-leader indexes, evidence that replaceable retrieval state can change system output without model retraining.
- `452 pairs`: the denominator for one human comparison study, not a production traffic sample.
- `42.7% versus 7.1%`: share of paired outputs where RAG or BART was judged more factual, not either model's universal accuracy.

## Evidence Boundaries

- The case is a 2020 research architecture, not an enterprise product with identity, authorization, service-level, monitoring and incident-response controls.
- The corpus was a December 2018 English Wikipedia snapshot split into 100-word passages; enterprise documents have different structure, rights, freshness and access requirements.
- DPR initialization, BART, training objectives, retrieval and decoding jointly shaped results; the study does not isolate a universal causal effect of retrieval.
- Benchmark and human-evaluation results are task-specific and do not establish performance in medical, legal, policy or other high-risk domains.
- Hot-swapping an index demonstrates updateability, not automatic truth, faithful use of evidence or protection against prompt injection and data leakage.

## Sources

- https://proceedings.neurips.cc/paper/2020/hash/6b493230-Abstract.html
- https://proceedings.neurips.cc/paper_files/paper/2020/file/6b493230205f780e1bc26945df7481e5-Paper.pdf
- https://aclanthology.org/2020.emnlp-main.550/
