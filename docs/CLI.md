# CLI contract

The `griddiagnose` CLI supports combined diagnosis, native batch replay, legacy
outage analysis, and restoration verification.

## Commands

```bash
griddiagnose diagnose INPUT.json [--json] [--out NEW_FILE]
griddiagnose diagnose INPUT.json --format text|json|html|csv|svg|geojson
griddiagnose batch MANIFEST.json [--json] [--out NEW_FILE] [--cancel-file FLAG]
griddiagnose analyze INPUT.json [--json] [--out NEW_FILE] \
  [--half-life SECONDS] [--prior WEIGHT]
griddiagnose verify INPUT.json [--edge EDGE_ID] [--json] [--out NEW_FILE]
```

Threshold and arbitration profiles can be overridden without rebuilding:

```bash
griddiagnose diagnose INPUT.json \
  --profile-version site-2026 \
  --undervoltage-ratio 0.85 \
  --overvoltage-ratio 1.12 \
  --sag-ratio 0.88 \
  --swell-ratio 1.12 \
  --supply-scale 1.0 \
  --measurement-scale 1.0 \
  --topology-scale 1.0 \
  --model-scale 1.0
```

A complete reproducible bundle is created through the host exporter:

```bash
python scripts/export_bundle.py INPUT.json \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js \
  --out diagnosis.zip
```

The archive contains input JSON, diagnostic JSON, HTML, CSV, SVG, GeoJSON,
schematic DXF and a SHA-256 manifest.

Cooperative cancellation and interrupted-lock recovery:

```bash
griddiagnose diagnose INPUT.json --cancel-file STOP.flag
griddiagnose diagnose INPUT.json --out diagnosis.json --recover-stale-lock
griddiagnose diagnose INPUT.json --json --progress-json
griddiagnose diagnose INPUT.json --json --timing-json
```

`--cancel-file` is checked at named model-stage checkpoints. A pre-existing
marker cancels before analysis; a host may create it later to stop after the
next checkpoint. `--recover-stale-lock` removes an explicitly abandoned
`.griddiagnose.lock` directory; default runs never steal a live lock.

`--progress-json` writes one bounded NDJSON event to stderr at every model and
serialization checkpoint. Events include phase, current model/object, processed
and total nodes/observations/samples, completed/total/remaining steps, and a
monotonic fraction. Report data remains on stdout or in `--out`.

`--timing-json` emits one `griddiagnose.timing.v1` event containing elapsed
seconds, output bytes, and the final exit code.

Without `--out`, successful results are written to stdout. `--out` writes one
new file and rejects an existing target. JavaScript and Native targets stage
the complete output in the target directory, flush it, and publish with an
operating-system no-overwrite operation. Native Windows uses `MoveFileExW` with
`WRITE_THROUGH`; Native Unix synchronizes the staged file, publishes through a
hard link, and synchronizes the parent directory.

## Native batch replay

`griddiagnose batch` executes `griddiagnose.batch.v1` manifests directly in
MoonBit. IDs must be unique, input paths are resolved relative to the manifest,
and at most 64 jobs are accepted. Invalid jobs do not prevent later jobs from
running. A pre-existing cancel marker prevents publication; a marker observed
between jobs stops the batch safely.

Each successful result contains the trace ID, input/config hashes, engine
version, profile version, strategy, primary class, and critical count. Each job
may supply a bounded `config` object for strategy, threshold profile, and
arbitration weights; absent values inherit the CLI configuration. A batch
containing failures exits with code 2; cancellation exits with code 5.

## Structured errors

`--error-json` writes one JSON object to stderr:

```json
{
  "status": "error",
  "category": "output",
  "exit_code": 4,
  "message": "refusing to overwrite existing output 'diagnosis.json'"
}
```

## Exit codes

| Code | Meaning |
|---:|---|
| 0 | Success |
| 2 | Command usage, input read, JSON, or schema error |
| 3 | Topology error |
| 4 | Output conflict or output I/O error |
| 5 | Cooperative diagnostic cancellation |

## Delivery behavior

- The CLI reads the whole input before performing diagnosis.
- `--out` does not create parent directories.
- Existing output files are never overwritten.
- A successful `--out` command leaves stdout empty.
- Output conflicts with the input path because the input already exists.
- A per-target lock directory serializes same-target producers; exactly one
  concurrent writer may succeed.
- `--test-pause-before-publish` and `--test-pause-after-publish` are bounded
  fault-injection hooks used by cross-process kill tests, not operator workflow
  options.
- An interrupted lock remains protected until `--recover-stale-lock` is
  explicitly supplied.
- Text and JSON output use the same delivery and exit-code rules.

`scripts/verify_cli.py` checks successful file creation, output conflict,
structured errors, and exit codes against the built JavaScript CLI.
