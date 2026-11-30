#!/usr/bin/env python3
"""Reconcile GridDiagnose network assets with an external asset registry."""

from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path


class ReconciliationError(ValueError):
    pass


def sha256_bytes(content: bytes) -> str:
    return hashlib.sha256(content).hexdigest()


def load_json(path: Path) -> tuple[dict, bytes]:
    content = path.read_bytes()
    try:
        document = json.loads(content)
    except json.JSONDecodeError as error:
        raise ReconciliationError(f"invalid JSON in {path.name}: {error}") from error
    if not isinstance(document, dict):
        raise ReconciliationError(f"{path.name} must contain an object")
    return document, content


def add_issue(
    issues: list[dict],
    code: str,
    severity: str,
    object_id: str,
    asset_id: str,
    message: str,
) -> None:
    issues.append(
        {
            "code": code,
            "severity": severity,
            "object_id": object_id,
            "asset_id": asset_id,
            "message": message,
        }
    )


def reconcile(network_path: Path, registry_path: Path) -> dict:
    network_document, network_bytes = load_json(network_path)
    registry_document, registry_bytes = load_json(registry_path)
    network = network_document.get("network", network_document)
    if not isinstance(network, dict) or not isinstance(network.get("nodes"), list):
        raise ReconciliationError("network file must contain nodes")
    if registry_document.get("schema") != "griddiagnose.asset-registry.v1":
        raise ReconciliationError("registry schema must be griddiagnose.asset-registry.v1")
    registry_assets = registry_document.get("assets")
    if not isinstance(registry_assets, list):
        raise ReconciliationError("registry assets must be an array")

    registry = {}
    for asset in registry_assets:
        asset_id = asset.get("asset_id")
        if not isinstance(asset_id, str) or not asset_id:
            raise ReconciliationError("registry asset_id must be a non-empty string")
        if asset_id in registry:
            raise ReconciliationError(f"duplicate registry asset {asset_id}")
        registry[asset_id] = asset

    issues: list[dict] = []
    referenced_assets: set[str] = set()
    for node in network["nodes"]:
        asset_id = node.get("asset_id") or node.get("id")
        referenced_assets.add(asset_id)
        asset = registry.get(asset_id)
        if asset is None:
            add_issue(
                issues,
                "missing_registry_asset",
                "critical",
                node.get("id", ""),
                asset_id,
                "network node has no matching registry asset",
            )
        elif asset.get("status") == "retired":
            add_issue(
                issues,
                "retired_asset_in_use",
                "critical",
                node.get("id", ""),
                asset_id,
                "network references an asset marked retired",
            )

    for edge in network.get("edges", []):
        edge_id = edge.get("id", "")
        checks = (
            (
                "asset_id",
                edge.get("asset_id") or edge_id,
                "asset_edge_mismatch",
                "asset",
            ),
            ("cable_id", edge.get("cable_id", ""), "cable_mismatch", "cable"),
            ("cabinet_id", edge.get("cabinet_id", ""), "cabinet_mismatch", "cabinet"),
        )
        primary_asset = edge.get("asset_id") or edge_id
        referenced_assets.add(primary_asset)
        asset = registry.get(primary_asset)
        if asset is None:
            add_issue(
                issues,
                "missing_registry_asset",
                "critical",
                edge_id,
                primary_asset,
                "network section has no matching registry asset",
            )
            continue
        if asset.get("status") == "retired":
            add_issue(
                issues,
                "retired_asset_in_use",
                "critical",
                edge_id,
                primary_asset,
                "network references a retired section asset",
            )
        if asset.get("edge_id") not in {None, edge_id}:
            add_issue(
                issues,
                "asset_edge_mismatch",
                "critical",
                edge_id,
                primary_asset,
                f"registry assigns edge {asset.get('edge_id')}",
            )
        for field, value, code, label in checks[1:]:
            registered = asset.get(field)
            if registered not in {None, "", value}:
                add_issue(
                    issues,
                    code,
                    "warning",
                    edge_id,
                    primary_asset,
                    f"network {label} {value!r} differs from registry {registered!r}",
                )

    for asset_id, asset in registry.items():
        if asset_id not in referenced_assets and asset.get("kind") in {
            "node",
            "section",
            "cable",
            "cabinet",
            "meter",
        }:
            edge_id = asset.get("edge_id")
            if edge_id not in {None, ""}:
                add_issue(
                    issues,
                    "orphan_registry_asset",
                    "warning",
                    edge_id,
                    asset_id,
                    "registry asset refers to an edge absent from the network",
                )

    return {
        "schema": "griddiagnose.asset-reconciliation.v1",
        "network_sha256": sha256_bytes(network_bytes),
        "registry_sha256": sha256_bytes(registry_bytes),
        "counts": {
            "network_assets": len(referenced_assets),
            "registry_assets": len(registry),
            "issues": len(issues),
        },
        "issues": issues,
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("network", type=Path)
    parser.add_argument("--registry", type=Path, required=True)
    parser.add_argument("--out", type=Path)
    args = parser.parse_args()
    try:
        report = reconcile(args.network, args.registry)
    except (OSError, ReconciliationError) as error:
        raise SystemExit(f"asset reconciliation: {error}") from error
    payload = json.dumps(report, ensure_ascii=False, indent=2) + "\n"
    if args.out is None:
        print(payload, end="")
    else:
        if args.out.exists():
            raise SystemExit(
                f"asset reconciliation: refusing to overwrite {args.out}"
            )
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(payload, encoding="utf-8")


if __name__ == "__main__":
    main()
