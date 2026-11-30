# Performance baseline

## Scope

Measurements are process-level JavaScript CLI runs on the current Windows
development host. They include Node startup and JSON parsing and are regression
indicators, not CPU microbenchmarks.

## Outage benchmark

- 36 deterministic cases
- Median latency: approximately 87.2 ms
- P95 latency: approximately 100.4 ms
- CI maximum median: 250 ms

## Near-limit stress

```bash
python scripts/stress_large_input.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js \
  --nodes 3000 --samples 5000 --max-seconds 15
```

| Metric | Value |
|---|---:|
| Nodes | 3,000 |
| Meter observations | 1,500 |
| Voltage samples | approximately 5,000 |
| Input bytes | approximately 0.59 MiB |
| Runtime | approximately 0.59 s |

The ranking path uses postorder subtree aggregation and materializes detailed
evidence only for bounded Top-N candidates.

The same gate also requires rejection of a 10,001-node document and a
2,097,153-byte document at the declared resource limits.

## 0.13 deterministic diagnostics

| Metric | Current result |
|---|---:|
| Outage Top-1 accuracy, 36 cases | 91.67% |
| Outage Top-3 recall, 36 cases | 94.44% |
| Multi-model accuracy, 72 cases | 100% |
| Three-to-five-fault set-cover coverage, 30 cases | 88.06% |
| Core line coverage | 79.69% |
| OpenDSS 600-bus fault replay | approximately 0.14 s diagnostic stage |

## Quality gates

```bash
python scripts/evaluate.py --cases 36 --min-top1 0.90 --min-top3 0.93 --max-median-ms 250
python scripts/check_coverage.py --minimum 75
python scripts/stress_large_input.py --nodes 3000 --samples 5000 --max-seconds 15
```
