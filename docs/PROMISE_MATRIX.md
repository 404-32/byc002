# Promise-to-evidence matrix

This matrix distinguishes implemented behavior from external field evidence.
Every software claim has a committed example or automated test.

| Promise | Implementation | Automated evidence |
|---|---|---|
| MoonBit-first implementation | `model`, `analysis`, `io`, `host`, CLI, browser bridge | CI build/check/test |
| Strict unified input | `io/json_io.mbt` | 51 unit tests and Schema validation |
| Combined diagnosis v2 | `analysis/diagnostic.mbt` | output Schema and 10 committed outputs |
| Outage and source fault location | `analysis/inference.mbt` | 36-case outage benchmark and graph oracle |
| Multiple and complex faults | `analysis/multi_fault.mbt` | 64-case two-to-five-fault comparison |
| Greedy and set-cover strategies | `analysis/multi_fault.mbt` | strategy comparison |
| Phase loss, unbalance, snapshot voltage | `analysis/phase.mbt` | phase oracle and contrast examples |
| Sustained sag/swell | `analysis/power_quality.mbt` | phase/event oracle |
| Irregular long voltage traces | `analysis/power_quality.mbt` | 64-series/12,288-sample property gate |
| Telemetry staleness, clock, frozen data | `analysis/telemetry.mbt` | unit and multi-model benchmarks |
| Topology assessment | `analysis/topology_assessment.mbt` | graph/property tests |
| Joint supply/measurement/topology arbitration | `analysis/arbitration.mbt` | independent arbitration oracle |
| Immutable snapshot and output budget | `io/diagnostic_snapshot.mbt` | unit tests |
| Input/config/profile/weight hashes and trace | provenance code | mutation tests |
| Entropy-based action ranking | `analysis/action_plan.mbt` | action-plan tests |
| Phase/current/sensor channel targets | `InspectionAction` contract | unit + output Schema |
| Item-level progress | `analysis/control.mbt` | monotonic progress test |
| Item-level cancellation | phase/quality/telemetry/multi-fault loops | item-cancellation unit test |
| Cancellation/write checkpoint distinction | CLI stage checkpoints | CLI/concurrency tests |
| JS staged atomic publish | `host/output_lock_js.mbt` | concurrent, recovery, kill tests |
| Native staged atomic publish | C stub and Native host adapter | Linux/Windows Native CI and kill tests |
| Native residual recovery | host stage recovery | Native unit/integration tests |
| Concurrent no-overwrite output | lock + publish | one-winner concurrency test |
| MoonBit-native batch | CLI and `io/batch_io.mbt` | manifest/result Schema and isolation test |
| Per-job strategy/profile/weights | `BatchJobConfig` | configuration-hash test |
| Phase/time/asset evidence scope | `analysis/evidence_scope.mbt` | evidence scope test |
| Candidate overlap/difference/shared assumptions | `analysis/multi_fault.mbt` | candidate relationship test |
| JSON/HTML/CSV/SVG/GeoJSON output | `io/diagnostic_exports.mbt` | CLI and browser tests |
| Schematic DXF output | DXF exporter | `ezdxf` entity/layer parse |
| Reproducible ZIP bundle | CLI exporter and browser ZIP writer | 8-entry hash test and browser ZIP parse |
| Browser Worker runs MoonBit | `bridge/browser` | Playwright |
| Browser candidate repair/recompute | `apply_candidate` bridge | Playwright |
| Browser AMI upload | browser AMI parser | Playwright |
| Browser multi-vendor AMI mapping | mapping upload | Playwright vendor fixture |
| Browser engineering exports | export buttons and bridge | Playwright all formats |
| AMI CLI adapter | `ami_csv_to_griddiagnose.py` | small, vendor, and 6,136-row tests |
| CIM/RDF adapter | `cim_xml_to_griddiagnose.py` | small and 1,000-node tests |
| OpenDSS topology subset | `opendss_topology_to_griddiagnose.py` | adapter and 501-variant matrix |
| Recursive OpenDSS Redirect | bounded expander | nested/cycle/escape test |
| OpenDSS voltage/current fault replay | OpenDSSDirect scripts | real OpenDSS solver test |
| 1,500-bus OpenDSS | generated feeder replay | CI interop gate |
| Asset/GIS reconciliation | `reconcile_assets.py` | clean and mismatch fixture test |
| Calibration dataset replay | `verify_calibration_dataset.py` | four labeled contrast cases |
| Local/SSH host benchmark | `benchmark_hosts.py` | two-host framework test |
| Progress event contract | `griddiagnose.progress.v1` | Schema validation on emitted NDJSON |
| Timing event contract | `griddiagnose.timing.v1` | Schema validation on emitted CLI event |
| OSI license and provenance | Apache-2.0 and `PROVENANCE.md` | release checks |
| Mooncakes publication | package metadata | registry consumer test |
| Canonical examples | `examples/` | input/output/auxiliary Schema validation |

## Evidence that still requires external parties

| Claim | Required external evidence |
|---|---|
| Accuracy on a specific utility network | anonymized topology, AMI, and confirmed outcomes |
| Site-specific thresholds | labeled historical incidents and false-positive history |
| Utility GIS/maintenance mapping | actual asset and work-order exports |
| Actual gateway sizing | execution on target hardware |
| CAD-office acceptance | review against the utility's CAD template |

The code and tests deliberately label these as external validation, not as
already completed results.
