# Artificial Intelligence Industry Apprenticeship（人工智能行业学徒制）

## Scope

This apprenticeship follows how data, training, foundation models, inference, applications, agents and workflows become useful capabilities and business systems. It tracks content, metadata, model state, compute, money, rights, control and residual risk rather than treating AI as one model or one vendor.

## Progress

### 2026-11-28 — Model State Is Shared; Live Request State Is Not

- Continuity: continued directly from the completed 2026-11-27 Foundation Model lesson; no new completion gap was present, and the historical 2026-11-20 gap remains unfilled.
- Question: what does one model-API payment buy, and why can input tokens, output tokens, latency, throughput and accepted-response cost not be substituted for one another?
- Parent concept: inference applies a fixed trained model state to a new input without backpropagation or parameter updates; generative autoregressive inference is one form of this parent concept.
- Core object: `FRONTIER.AI.INFERENCE_FOUNDATION_FORWARD_DECODING` separates shared model state from request-local tokens, sampling configuration, KV cache and timing state.
- Minimum unit: one live prompt is tokenized, processed in prefill to create prompt KV state and first-token logits, then decoded one token at a time until a stop condition, detokenized and released.
- Service metrics: TTFT, ITL, end-to-end latency, request throughput and token throughput use different clocks and denominators; a transparent 128-output-token model with 0.90-second TTFT and 35-ms ITL yields about 5.35 seconds end to end.
- vLLM evidence: for OPT-13B on a 40-GB A100, the paper listed about 26 GB of parameters and 12 GB for KV cache; one maximum-length request could require about 1.6 GB, while compared contiguous-allocation systems stored actual token state in only 20.4%–38.2% of allocated cache.
- System decision: PagedAttention maps logical KV blocks to non-contiguous physical blocks and allocates them as sequences grow, allowing more real requests to batch despite a 20%–26% local attention-kernel latency overhead in the paper's microbenchmark.
- Outcome boundary: the paper summarized roughly 2–4 times throughput at similar latency across its reported comparisons, but gains depended on model, sequence distribution, baseline, arrival process and whether memory rather than compute was binding.
- Vocabulary: Model Serving, Input / Output Token, TTFT, ITL, KV Cache and Throughput are explained through their historical problem, payer, beneficiary, example and common misunderstanding.
- Money and power: customers or applications pay for a service boundary; providers pay for model development or licensing, accelerators, HBM, servers, networking, energy, redundancy and operations; application teams retain task quality, workflow and business-interruption risk.
- Transparent economics: a hypothetical 120-unit-per-hour deployment costs 4 units per accepted response at 30 accepted responses per hour and 2 units at 60, only if quality and SLO remain fixed; these are not vendor prices.
- Status: `FRONTIER.AI.INFERENCE_FOUNDATION_FORWARD_DECODING` and `BUS.AI.INFERENCE_SERVING_ECONOMICS` at L1 candidate; Foundation Model, Training and prior Compute nodes are review / transfer only.
- Next: Application Architecture Foundation — how prompts, retrieval, rules, tools, state and evaluation surround one model call without prematurely treating the system as an agent.

### 2026-11-27 — One Shared Checkpoint Is Not One Finished Product

- Continuity: continued directly from the completed 2026-11-26 Training Step lesson; no new completion gap was present, and the historical 2026-11-20 gap remains unfilled.
- Question: why do model developers bear one expensive pretraining cost while downstream customers still pay for adaptation, evaluation, inference and workflow integration?
- Parent concept: a trained model combines architecture, input representation, learned parameters and configuration; a checkpoint is a versioned snapshot rather than a complete task product.
- Core object: `FRONTIER.AI.FOUNDATION_MODEL_PRETRAINING_TRANSFER_ADAPTATION` separates broad pretraining, measured transfer, task adaptation and qualified downstream models.
- Minimum unit: the same BERT checkpoint becomes sentiment classification through a `[CLS]` classifier, answer extraction through token start/end outputs and named-entity recognition through token labels; common parameters are reused while interfaces, labels, losses and evaluations differ.
- BERT evidence: BooksCorpus and English Wikipedia supplied about 3.3 billion words; Base / Large contained about 110M / 340M parameters and used masked-token plus next-sentence objectives.
- Compute boundary: the paper reports one million pretraining steps and about four days on 16 / 64 TPU chips; downstream fine-tuning was much shorter, but different hardware counts and omitted data, search and engineering costs prevent a direct price ratio.
- Outcome boundary: GLUE 82.1 is a mixed-metric aggregate excluding WNLI; SQuAD 1.1 93.2 is a seven-model ensemble with TriviaQA, while the comparable single model was 91.8; neither is a universal-capability percentage.
- Vocabulary: Model Checkpoint, Fine-tuning, Model API and Downstream Task are defined by the historical problem, payer, beneficiary, example and common misunderstanding.
- Economics: shared pretraining cost is amortized across downstream tasks that pass evaluation, not downloads or attempted customers; each task retains data, adaptation, evaluation, serving, maintenance and workflow cost.
- Transparent model: a hypothetical 10-million-unit pretraining asset divided by 100 attempted tasks appears to cost 100,000 each, but if only 20 qualify the shared cost is 500,000 per accepted task before 80,000 of downstream work; these are not company prices.
- Status: `FRONTIER.AI.FOUNDATION_MODEL_PRETRAINING_TRANSFER_ADAPTATION` and `BUS.AI.FOUNDATION_MODEL_PLATFORM_ECONOMICS` at L1 candidate; prior Data, Training and Infrastructure nodes are review / transfer only.
- Next: Inference Foundation — how a fixed adapted model turns one live input into output through tokenization, forward computation and decoding under latency and cost constraints.

### 2026-11-26 — GPU-hours Are Not Validated Model Progress

- Continuity: continued directly from the completed 2026-11-25 Qualified Training Data lesson; no new completion gap was present, and the historical 2026-11-20 gap remains unfilled.
- Question: why can a training buyer pay for GPU-hours without purchasing validated model progress, and who bears the cost of completed runs whose checkpoints fail evaluation?
- Parent concept: Training fixes a model structure, qualified data, objective and update rule, then repeatedly changes parameters to improve performance within a named evaluation boundary.
- Core object: `FRONTIER.AI.TRAINING_FOUNDATION_PARAMETER_UPDATE` separates Prediction, Loss, Gradient, Backpropagation, Optimizer and held-out Evaluation instead of hiding them inside the phrase learned from error.
- Minimum unit: a scalar example starts with `x = 2`, `y = 1`, `w = 0`; prediction 0 and loss 0.5 produce gradient -2, and learning rate 0.1 moves the weight to 0.2 and loss to 0.18. Learning rate 1 instead overshoots to loss 4.5.
- Bell Labs evidence: the 1989 ZIP-code network used 2,578 independent parameters across 98,442 connections, trained on 9,840 examples and tested on 2,707; after 30 passes it reported 1.1% training error and 3.4% test error.
- Service boundary: rejecting 5.7% of the complete test set produced 1% error on the remainder, but thresholds were selected using test performance, so coverage and evaluation independence must remain explicit.
- Data boundary: the authors attributed about half of substitution errors to faulty segmentation and another quarter to wrong desired categories, showing that optimization can faithfully fit upstream defects.
- Vocabulary: Training Run, Checkpoint, Hyperparameter and Validated Model Progress are defined by the problem each solves, who controls it and what it does not prove.
- Money flow: model labs buy data, labor and infrastructure and usually bear research failure; providers can correctly bill resources without guaranteeing scientific progress; product and evaluation teams pay to qualify checkpoints before deployment.
- Transparent model: ten experiments using eight GPUs for 12 hours consume 960 GPU-hours; if two checkpoints pass evaluation, each accepted candidate absorbs 480 GPU-hours before data, labor, storage and recovery. These are hypothetical units, not a company bill.
- Status: `FRONTIER.AI.TRAINING_FOUNDATION_PARAMETER_UPDATE` and `BUS.AI.MODEL_TRAINING_ECONOMICS` at L1 candidate; Qualified Training Data, AI Infrastructure and prior compute nodes are review / transfer only.
- Next: Foundation Model Foundation — how a trained shared parameter state becomes reusable across tasks through pretraining, transfer and adaptation.

### 2026-11-25 — Free Web Access Is Not Free Qualified Training Data

- Continuity: entered the Artificial Intelligence module directly from the completed 2026-11-24 AI Infrastructure Bridge; no new completion gap was present, and the historical 2026-11-20 gap remains unfilled.
- Question: when does one crawled web record become qualified training input, why is free access not zero-cost data, and who pays for curation and governance?
- Parent concept: an AI System coordinates data, training objective, algorithm, compute, evaluation, deployment, oversight and feedback; a training workload updates parameters from qualified inputs against an objective.
- Core object: `FRONTIER.AI.QUALIFIED_TRAINING_DATA_FOUNDATION` defines qualified data as versioned records accepted for a named purpose after provenance, rights, extraction, integrity, relevance, deduplication, safety, representation, split, contamination and reproducibility gates.
- Minimum unit: one clinic webpage is followed from Common Crawl capture through stable identity, rights review, text extraction, language and content filtering, duplicate handling, label-status declaration, train / validation / test separation and a versioned manifest.
- C4 evidence: the T5 paper compared 745 GB filtered C4 with a 6.1 TB English-classified unfiltered variant; filtered C4 scored higher on all seven listed downstream metrics, but the experiment did not isolate individual filters or establish universal quality.
- Audit evidence: Dodge et al. reported 395M documents / 198B tokens / 380 GB for a no-blocklist variant and 365M / 156B / 305 GB for final C4.EN. These compressed-JSON figures cannot be merged with T5 or current TFDS sizes.
- Representation boundary: a 100,000-document exclusion sample found only 31% of excluded documents in clusters largely sexual in nature; proxy dialect classification estimated uneven removal rates, but it is not author-identity ground truth and does not by itself prove downstream-model harm.
- Contamination boundary: normalized exact overlap ranged from below 2% to above 50% across benchmark components; overlap warns that evaluation independence can fail but does not prove label leakage or quantified score inflation.
- Industry roles: creators / rights holders, crawlers / archives, licensors, dataset builders, annotators, infrastructure providers, model labs and the public control different assets, payments, rights, deletion paths and residual risks.
- Vocabulary: Data Curation, Provenance, Deduplication and Data Contamination are defined by the problem each solves, who pays, who benefits, an example and common misunderstandings.
- Money and power: archives can make bytes free while labs still pay engineering, compute, review, licensing, governance, deletion and rebuild costs; durable power can come from qualified proprietary inputs, licenses, data-production relationships, curation systems and feedback loops rather than raw byte count.
- Status: `FRONTIER.AI.QUALIFIED_TRAINING_DATA_FOUNDATION` and `BUS.AI.TRAINING_DATA_SUPPLY_GOVERNANCE` at L1 candidate; prior compute and systems nodes are review / transfer only.
- Next: Training Foundation — how prediction, loss, gradient and parameter update write statistical structure from one qualified example into a model.
