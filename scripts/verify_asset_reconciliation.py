#!/usr/bin/env python3
"""Verify matching and deliberately mismatched asset registries."""

from __future__ import annotations

import json
import tempfile
from pathlib import Path

from jsonschema import Draft202012Validator

from reconcile_assets import reconcile


ROOT = Path(__file__).resolve().parents[1]


def main() -> None:
    schema = json.loads(
        (ROOT / "schema/griddiagnose-asset-reconciliation.schema.json").read_text(
            encoding="utf-8"
        )
    )
    validator = Draft202012Validator(schema)
    clean = reconcile(
        ROOT / "examples/asset_network.json",
        ROOT / "examples/asset_registry.json",
    )
    errors = list(validator.iter_errors(clean))
    if errors:
        raise SystemExit(f"clean reconciliation schema error: {errors[0].message}")
    if clean["counts"]["issues"] != 0:
        raise SystemExit(f"matching assets produced issues: {clean['issues']}")

    with tempfile.TemporaryDirectory(prefix="griddiagnose-assets-") as temp:
        root = Path(temp)
        document = json.loads(
            (ROOT / "examples/asset_registry.json").read_text(encoding="utf-8")
        )
        document["assets"][0]["status"] = "retired"
        for asset in document["assets"]:
            if asset["asset_id"] == "ASSET-CABLE-2":
                asset["cabinet_id"] = "CAB-99"
        document["assets"].append(
            {
                "asset_id": "ORPHAN-CABLE",
                "kind": "cable",
                "edge_id": "E404",
                "status": "active",
            }
        )
        registry_path = root / "registry.json"
        registry_path.write_text(json.dumps(document), encoding="utf-8")
        mismatched = reconcile(ROOT / "examples/asset_network.json", registry_path)
    codes = {issue["code"] for issue in mismatched["issues"]}
    expected = {
        "retired_asset_in_use",
        "cabinet_mismatch",
        "orphan_registry_asset",
    }
    if codes != expected:
        raise SystemExit(f"asset issue classes mismatch: {codes}")
    print(
        json.dumps(
            {
                "clean_assets": clean["counts"]["network_assets"],
                "mismatch_issues": len(mismatched["issues"]),
                "issue_classes": sorted(codes),
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
