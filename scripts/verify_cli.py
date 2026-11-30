#!/usr/bin/env python3
"""Verify GridDiagnose CLI output safety and structured failures."""

from __future__ import annotations

import argparse
import json
import subprocess
import tempfile
from pathlib import Path

from jsonschema import Draft202012Validator


ROOT = Path(__file__).resolve().parents[1]


def run(
    node: str,
    cli: Path,
    *args: str,
) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        [node, str(cli), *args],
        cwd=ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=False,
    )


def require(condition: bool, message: str) -> None:
    if not condition:
        raise SystemExit(message)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--bin", type=Path, required=True)
    parser.add_argument("--node", default="node")
    args = parser.parse_args()
    cli = args.bin.resolve()
    progress_validator = Draft202012Validator(
        json.loads(
            (ROOT / "schema/griddiagnose-progress.schema.json").read_text(
                encoding="utf-8"
            )
        )
    )
    timing_validator = Draft202012Validator(
        json.loads(
            (ROOT / "schema/griddiagnose-timing.schema.json").read_text(
                encoding="utf-8"
            )
        )
    )

    with tempfile.TemporaryDirectory(prefix="griddiagnose-cli-") as temp:
        temp_root = Path(temp)
        output_path = temp_root / "diagnosis.json"
        first = run(
            args.node,
            cli,
            "diagnose",
            "examples/griddiagnose_multimodel.json",
            "--json",
            "--out",
            str(output_path),
        )
        require(first.returncode == 0, first.stderr.strip())
        report = json.loads(output_path.read_text(encoding="utf-8"))
        require(
            report["schema"] == "griddiagnose.diagnosis.v2",
            "CLI output schema mismatch",
        )
        require(first.stdout == "", "CLI --out must not duplicate output on stdout")
        require(
            not any(temp_root.glob("diagnosis.json.griddiagnose-stage-*")),
            "atomic writer leaked a staging file",
        )
        progress = run(
            args.node,
            cli,
            "diagnose",
            "examples/griddiagnose_multimodel.json",
            "--json",
            "--progress-json",
        )
        require(progress.returncode == 0, progress.stderr.strip())
        progress_events = [
            json.loads(line)
            for line in progress.stderr.splitlines()
            if line.strip()
        ]
        for event in progress_events:
            errors = list(progress_validator.iter_errors(event))
            require(not errors, f"progress schema mismatch: {errors}")
        require(len(progress_events) >= 11, "progress event count mismatch")
        steps = [item["completed_steps"] for item in progress_events]
        require(
            all(left <= right for left, right in zip(steps, steps[1:])),
            "progress steps are not monotonic",
        )
        require(
            progress_events[-1]["fraction"] == 1.0,
            "progress did not reach completion",
        )
        require(
            all(
                item["processed_nodes"] <= item["total_nodes"]
                and item["processed_samples"] <= item["total_samples"]
                for item in progress_events
            ),
            "progress exceeded known workload",
        )
        timing = run(
            args.node,
            cli,
            "diagnose",
            "examples/griddiagnose_multimodel.json",
            "--json",
            "--timing-json",
        )
        require(timing.returncode == 0, timing.stderr.strip())
        timing_event = json.loads(timing.stderr)
        require(
            not list(timing_validator.iter_errors(timing_event)),
            "timing event failed JSON Schema validation",
        )
        require(
            timing_event["schema"] == "griddiagnose.timing.v1",
            "timing schema mismatch",
        )
        require(
            timing_event["elapsed_seconds"] >= 0
            and timing_event["output_bytes"] > 0
            and timing_event["exit_code"] == 0,
            "timing event contains invalid values",
        )

        html_path = temp_root / "diagnosis.html"
        html = run(
            args.node,
            cli,
            "diagnose",
            "examples/griddiagnose_multimodel.json",
            "--format",
            "html",
            "--out",
            str(html_path),
        )
        require(html.returncode == 0, html.stderr.strip())
        require(
            "<h1>配电网联合诊断报告</h1>" in html_path.read_text(encoding="utf-8"),
            "HTML report export is invalid",
        )

        csv_path = temp_root / "diagnosis.csv"
        csv = run(
            args.node,
            cli,
            "diagnose",
            "examples/griddiagnose_multimodel.json",
            "--format",
            "csv",
            "--out",
            str(csv_path),
        )
        require(csv.returncode == 0, csv.stderr.strip())
        require(
            "model,rank,node,kind,severity,summary,metric"
            in csv_path.read_text(encoding="utf-8"),
            "CSV report export is invalid",
        )

        svg_path = temp_root / "diagnosis.svg"
        svg = run(
            args.node,
            cli,
            "diagnose",
            "examples/griddiagnose_multimodel.json",
            "--format",
            "svg",
            "--out",
            str(svg_path),
        )
        require(svg.returncode == 0, svg.stderr.strip())
        require(
            "<svg" in svg_path.read_text(encoding="utf-8"),
            "SVG report export is invalid",
        )

        geojson_path = temp_root / "diagnosis.geojson"
        geojson = run(
            args.node,
            cli,
            "diagnose",
            "examples/griddiagnose_multimodel.json",
            "--format",
            "geojson",
            "--out",
            str(geojson_path),
        )
        require(geojson.returncode == 0, geojson.stderr.strip())
        require(
            '"FeatureCollection"' in geojson_path.read_text(encoding="utf-8"),
            "GeoJSON report export is invalid",
        )

        conflict = run(
            args.node,
            cli,
            "diagnose",
            "examples/griddiagnose_multimodel.json",
            "--json",
            "--out",
            str(output_path),
            "--error-json",
        )
        require(conflict.returncode == 4, "output conflict did not return exit 4")
        conflict_error = json.loads(conflict.stderr)
        require(conflict_error["category"] == "output", "wrong conflict category")

        invalid_path = temp_root / "invalid.json"
        invalid_path.write_text(
            '{"schema":"wrong","analysis_time":1}',
            encoding="utf-8",
        )
        invalid = run(
            args.node,
            cli,
            "diagnose",
            str(invalid_path),
            "--json",
            "--error-json",
        )
        require(invalid.returncode == 2, "input error did not return exit 2")
        invalid_error = json.loads(invalid.stderr)
        require(invalid_error["category"] == "input", "wrong input error category")

    print("CLI output, exit codes, and structured errors verified")


if __name__ == "__main__":
    main()
