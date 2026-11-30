# Host benchmarking

`scripts/benchmark_hosts.py` executes a versioned plan on local or SSH hosts.
Each host has an ID, transport, worker command, and CLI binary.

```bash
python scripts/benchmark_hosts.py \
  --plan examples/host_benchmark_plan.json \
  --out benchmark/hosts.json
```

The result records median and P95 elapsed time, output bytes, host transport,
and the local reporting platform.

The framework is tested with two independent plan entries:

```bash
python scripts/verify_host_benchmark.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
```

Actual gateway sizing still requires running the same plan on the target
hardware. The example verifies the runner and contracts; it does not invent
hardware measurements.
