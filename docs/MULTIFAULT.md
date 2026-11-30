# Multi-fault strategies

GridDiagnose keeps the original greedy decomposition as a stable baseline and
adds a marginal-coverage set-cover strategy.

## Greedy

1. Rank candidates against the remaining observations.
2. Accept the top candidate if it explains a new outage.
3. Mask the accepted subtree and repeat.

This strategy follows the strongest sequential evidence, but it can be
influenced by a broad upstream hypothesis.

## Set-cover

1. Rank candidates against the complete incident snapshot.
2. Measure each candidate's marginal precision over currently uncovered outage
   meters.
3. Prefer the candidate with the highest newly covered fraction of its affected
   set.
4. Use evidence score and edge ID as deterministic tie-breakers.
5. Mask covered meters and repeat up to the fault limit.

The precision term prevents a broad upstream candidate from automatically
winning merely because it contains every outage meter.

## CLI

```bash
griddiagnose diagnose incident.json --json \
  --multi-fault-strategy greedy

griddiagnose diagnose incident.json --json \
  --multi-fault-strategy set-cover
```

The default remains `greedy` for compatibility.

## Verification

```bash
python scripts/verify_multifault_strategies.py \
  --bin _build/js/release/build/cmd/griddiagnose/griddiagnose.js
```

The CI check generates 64 deterministic incidents across nine left/right fault
combinations. Sixteen cases contain two independent leaf faults, eight contain
three, four contain four, and thirty-six contain five. All cases
include dropout, unknown states, low confidence, and occasional false outage
reports.

For every accepted multi-fault result the report includes pairwise affected-user
intersections, left-only and right-only users, and shared versus exclusive
topology assumptions. This preserves ambiguity rather than forcing overlapping
candidates into one exact asset.

The strategy is still bounded and deterministic. It is not an exhaustive global
optimizer over every subset of candidates, and it remains decision support that
requires operator review.
