# Performance baseline

## Scope

Measurements are process-level JavaScript CLI runs on the current Windows
development host. They include Node startup and JSON parsing and are regression
indicators, not CPU microbenchmarks.

## Outage benchmark

- 36 deterministic cases
- Median latency: approximately 83.9 ms
- P95 latency: approximately 92.2 ms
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

## 0.15 deterministic diagnostics

| Metric | Current result |
|---|---:|
| Outage Top-1 accuracy, 36 cases | 91.67% |
| Outage Top-3 recall, 36 cases | 94.44% |
| Multi-model accuracy, 72 cases | 100% |
| Two-to-five-fault set-cover coverage, 64 CI cases | gate >= 75% |
| Core line coverage | 80.67% (gate >= 75%) |
| OpenDSS 1,500-bus fault replay | approximately 0.37 s end to end locally |
| AMI large replay, 6,136 rows / 768 nodes | approximately 1.65 MiB input |
| CIM large replay, 1,000 nodes / 999 edges | passes end to end |
| External interop matrix | 501 deterministic variants |
| Irregular voltage-series gate | 64 series / 12,288 samples |
| Current local long-series runtime | approximately 0.13 s |
| Host benchmark contract | local and SSH runners verified |

## Quality gates

```bash
python scripts/evaluate.py --cases 36 --min-top1 0.90 --min-top3 0.93 --max-median-ms 250
python scripts/check_coverage.py --minimum 75
python scripts/stress_large_input.py --nodes 3000 --samples 5000 --max-seconds 15
```
