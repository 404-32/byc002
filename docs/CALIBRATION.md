# Calibration replay

The calibration dataset contract is `griddiagnose.calibration.v1`. Each case
identifies an input file and its expected primary causal class.

```bash
python scripts/verify_calibration_dataset.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
```

The committed `examples/calibration_cases.json` replays four known contrast
classes. It demonstrates that a labeled dataset can be versioned and evaluated
without changing the engine.

This example is synthetic. Real calibration requires an anonymized utility
dataset with documented collection periods, missing-data causes, topology
versions, and operator-confirmed outcomes. The same contract can carry that
dataset when it is available.
