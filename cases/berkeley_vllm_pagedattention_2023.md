# Berkeley vLLM and PagedAttention, 2023

## Case ID

`CASE.BERKELEY.VLLM.PAGEDATTENTION.2023`

## Why This Case Matters

vLLM makes the distinction between shared model state and request-local inference state concrete. A model can fit in accelerator memory while variable, dynamically growing KV caches still constrain concurrency, queueing, latency and cost. The case also shows why a slower local kernel can produce a faster end-to-end service when it removes a more important system constraint.

## Narrative

### Before

Early LLM serving systems placed each request's KV cache in a contiguous allocation, often reserving enough space for the maximum possible sequence. The model weights were shared and stable, but unused request reservations could not be reassigned efficiently.

### Pressure Builds

Prompt and output lengths varied, future output length was unknown, and autoregressive generation added one token at a time. The paper's profiling found that only 20.4%–38.2% of allocated KV-cache memory in the compared systems stored actual token states. For OPT-13B on one 40 GB A100, parameters occupied about 26 GB, about 12 GB remained for KV cache, and a maximum-length request could require about 1.6 GB of cache.

### Turning Point

The Berkeley team introduced PagedAttention, inspired by operating-system paging. It divided each logical sequence's KV state into fixed-size blocks and mapped them to non-contiguous physical GPU blocks through a block table, allocating additional blocks only as generated tokens required them.

### Cascade

Prefill created prompt KV state and the first output token. Each subsequent decode iteration selected requests, allocated newly required blocks, read prior KV state, executed the fixed model, stored the new token state and returned a sampled token. Requests could share prompt blocks and use copy-on-write when their generated sequences diverged.

### Decision

vLLM combined PagedAttention with a centralized scheduler, block-level memory manager, custom GPU kernels and preemption. The design optimized completed serving work under latency rather than the latency of one isolated attention kernel.

### Outcome

Across the paper's specified OPT / LLaMA, A100 and ShareGPT / Alpaca experiments, the abstract summarized roughly 2–4 times throughput at similar latency relative to FasterTransformer and Orca. On ShareGPT basic sampling, vLLM sustained about 1.7–2.7 times the request rate of the infeasible Orca Oracle and about 2.7–8 times Orca Max at similar normalized latency. Gains varied by model and workload and shrank when short sequences made cache management non-binding.

### Aftermath

The work reframed LLM inference as dynamic request-state management as well as model execution. It also retained a trade-off: the paged attention kernel had 20%–26% higher latency than the highly optimized FasterTransformer attention kernel in a microbenchmark, yet end-to-end throughput improved because better memory use enabled larger effective batches.

## Explained Numbers

- `26 GB / 12 GB / 40 GB`: OPT-13B parameter size, KV-cache allocation and total A100 memory in the paper's server configuration; these are different memory objects and not a universal split.
- `1.6 GB`: reported upper-bound KV cache for one maximum-length OPT request, not the cache size of every prompt.
- `20.4%–38.2%`: share of allocated baseline KV-cache memory holding actual token state, not GPU compute utilization or model accuracy.
- `2–4×`: the paper abstract's throughput summary under similar latency across reported comparisons, not a current universal vLLM speedup.
- `20%–26%`: local attention-kernel latency overhead from paged indirection in the paper's microbenchmark, showing local and end-to-end performance can rank differently.

## Evidence Boundaries

- The evidence is a 2023 SOSP paper using specified OPT / LLaMA models, Google Cloud A2 / A100 hardware and then-current baselines.
- ShareGPT and Alpaca provided token-length distributions, while request arrival times were synthesized with a Poisson process because timestamps were unavailable.
- Orca was reimplemented by the vLLM authors; the Oracle variant assumes advance output-length knowledge and is not deployable.
- The paper's normalized latency divides end-to-end request latency by output length and should not be substituted for TTFT, ITL or tail latency.
- No complete provider cost, energy, private price, margin or business-value data were published.

## Sources

- https://arxiv.org/abs/2309.06180
- https://doi.org/10.1145/3600006.3613165
- https://github.com/vllm-project/vllm
- https://docs.vllm.ai/en/stable/benchmarking/cli/
