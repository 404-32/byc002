# Contributing

## Setup

Use MoonBit `moonc >= 1.0.0-rc1` and Python 3.12 for verification scripts.

```bash
moon update
moon fmt
moon info
moon test --target wasm-gc --deny-warn
moon test --target js --deny-warn
```

Run the public example:

```bash
moon run examples/sdk --target wasm-gc --release --deny-warn
moon run examples/sdk --target js --release --deny-warn
```

## Changes

- Keep the combined JSON contract versioned and backward-compatible unless a
  release note explicitly introduces a schema migration.
- Add tests for behavior changes and failure boundaries.
- Update committed expected outputs when behavior changes intentionally.
- Keep diagnostics explainable: a category change should identify the evidence
  and conflict that caused it.
- Do not turn a single anomaly into a root cause without independent evidence
  when the observation is ambiguous.

## Before a pull request

Run the commands in `docs/VERIFICATION.md`, including the full outage benchmark,
multi-model suite, and independent graph oracle. Check that the generated
`.mbti` file is committed and version metadata agrees.

## Scope

Changes must preserve the project boundary: decision support for distribution
operations, not protection control, power-flow simulation, or automatic
switching.
