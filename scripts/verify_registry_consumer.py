#!/usr/bin/env python3
"""Install an exact Mooncakes release in a fresh external consumer."""

from __future__ import annotations

import argparse
import subprocess
import tempfile
from pathlib import Path


CONSUMER = """\
fn main {
  let network = @griddiagnose.Network::new(
    "T",
    [
      @griddiagnose.Node::new("T", @griddiagnose.NodeKind::Source),
      @griddiagnose.Node::new("M1", @griddiagnose.NodeKind::Meter),
    ],
    [@griddiagnose.Edge::new("E1", "T", "M1")],
  )
  let report = @griddiagnose.run_diagnostic(
    @griddiagnose.DiagnosticInput::new(
      100.0,
      network~,
      phase_readings=[
        @griddiagnose.PhaseReading::new("M1", 100.0, 230.0, 230.0, 0.0),
      ],
    ),
  )
  if report.action_plan.actions.length() == 0 {
    abort("registry consumer did not receive the action plan")
  }
  println(report.provenance.trace_id)
}
"""


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--version", required=True)
    parser.add_argument("--moon", default="moon")
    args = parser.parse_args()
    with tempfile.TemporaryDirectory(prefix="griddiagnose-consumer-") as temp:
        root = Path(temp)
        (root / "moon.mod").write_text(
            'name = "review/griddiagnose-consumer"\n'
            'version = "0.0.1"\n'
            'license = "Apache-2.0"\n'
            'supported_targets = [ "js" ]\n',
            encoding="utf-8",
        )
        add = subprocess.run(
            [args.moon, "add", f"404-32/griddiagnose@{args.version}"],
            cwd=root,
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        if add.returncode != 0:
            raise SystemExit(add.stderr or add.stdout)
        (root / "moon.pkg").write_text(
            'import {\n  "404-32/griddiagnose" @griddiagnose,\n}\n\n'
            'pkgtype(kind: "executable")\n',
            encoding="utf-8",
        )
        (root / "main.mbt").write_text(CONSUMER, encoding="utf-8")
        run = subprocess.run(
            [args.moon, "run", ".", "--target", "js", "--release", "--deny-warn"],
            cwd=root,
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        if run.returncode != 0:
            raise SystemExit(run.stderr or run.stdout)
        trace = run.stdout.strip().splitlines()[-1]
        if not trace.startswith("gd-"):
            raise SystemExit(f"unexpected consumer output: {run.stdout}")
        print(f"registry consumer verified: 404-32/griddiagnose@{args.version} {trace}")


if __name__ == "__main__":
    main()
