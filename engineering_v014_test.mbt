///|
fn evidence_network() -> @griddiagnose.Network {
  @griddiagnose.Network::new(
    "T",
    [
      @griddiagnose.Node::new(
        "T",
        @griddiagnose.NodeKind::Source,
        asset_id="ASSET-TX-01",
      ),
      @griddiagnose.Node::new(
        "J1",
        @griddiagnose.NodeKind::Junction,
        asset_id="ASSET-CAB-01",
      ),
      @griddiagnose.Node::new(
        "J2",
        @griddiagnose.NodeKind::Junction,
        asset_id="ASSET-CAB-02",
      ),
      @griddiagnose.Node::new(
        "M1",
        @griddiagnose.NodeKind::Meter,
        asset_id="ASSET-METER-01",
      ),
      @griddiagnose.Node::new(
        "M2",
        @griddiagnose.NodeKind::Meter,
        asset_id="ASSET-METER-02",
      ),
      @griddiagnose.Node::new(
        "M3",
        @griddiagnose.NodeKind::Meter,
        asset_id="ASSET-METER-03",
      ),
    ],
    [
      @griddiagnose.Edge::new(
        "E0",
        "T",
        "J1",
        section="feeder",
        asset_id="ASSET-CABLE-0",
        cable_id="CABLE-0",
        cabinet_id="CAB-01",
      ),
      @griddiagnose.Edge::new(
        "E1",
        "J1",
        "J2",
        section="trunk",
        asset_id="ASSET-CABLE-1",
        cable_id="CABLE-1",
        cabinet_id="CAB-02",
      ),
      @griddiagnose.Edge::new(
        "E2",
        "J1",
        "M1",
        section="service-1",
        asset_id="ASSET-CABLE-2",
        cable_id="CABLE-2",
      ),
      @griddiagnose.Edge::new(
        "E3",
        "J2",
        "M2",
        section="service-2",
        asset_id="ASSET-CABLE-3",
        cable_id="CABLE-3",
      ),
      @griddiagnose.Edge::new(
        "E4",
        "J2",
        "M3",
        section="service-3",
        asset_id="ASSET-CABLE-4",
        cable_id="CABLE-4",
      ),
    ],
  )
}

///|
fn candidate_by_edge(
  candidates : Array[@griddiagnose.Candidate],
  edge_id : String,
) -> @griddiagnose.Candidate {
  for candidate in candidates {
    if candidate.edge_id == edge_id {
      return candidate
    }
  }
  abort("candidate " + edge_id + " was not generated")
}

///|
test "findings carry channel time and asset scopes" {
  let input = @griddiagnose.DiagnosticInput::new(
    100.0,
    phase_readings=[
      @griddiagnose.PhaseReading::new(
        "M1",
        90.0,
        230.0,
        230.0,
        0.0,
        source_id="PMU-M1",
        asset_id="ASSET-METER-01",
      ),
    ],
    telemetry_series=[
      @griddiagnose.TelemetrySeries::new(
        "M2",
        [
          @griddiagnose.TelemetryPoint::new(0.0, 12.0),
          @griddiagnose.TelemetryPoint::new(30.0, 12.0),
          @griddiagnose.TelemetryPoint::new(60.0, 12.0),
        ],
        source_id="RTU-M2",
        channel_id="current:A",
        asset_id="ASSET-METER-02",
      ),
    ],
  )
  let report = @griddiagnose.run_diagnostic(input)
  let phase = report.phase.findings[0]
  assert_eq(phase.scope.measurement_source_id, "PMU-M1")
  assert_eq(phase.scope.channel_ids, ["PMU-M1:voltage:C"])
  assert_eq(phase.scope.affected_asset_ids, ["ASSET-METER-01"])
  assert_true(phase.scope.start_time == 90.0 && phase.scope.end_time == 90.0)
  let telemetry = report.telemetry.findings[0]
  assert_eq(telemetry.scope.measurement_source_id, "RTU-M2")
  assert_eq(telemetry.scope.channel_ids, ["current:A"])
  assert_eq(telemetry.scope.affected_asset_ids, ["ASSET-METER-02"])
  assert_true(telemetry.scope.end_time >= telemetry.scope.start_time)
}

///|
test "progress snapshots are monotonic and expose workload counts" {
  let snapshots : Array[@griddiagnose.DiagnosticProgress] = []
  let input = @griddiagnose.DiagnosticInput::new(
    100.0,
    network=evidence_network(),
    outage_observations=[
      @griddiagnose.Observation::new(
        "M2",
        @griddiagnose.PowerState::Outage,
        1.0,
        100.0,
      ),
    ],
    phase_readings=[
      @griddiagnose.PhaseReading::new("M1", 100.0, 230.0, 230.0, 0.0),
    ],
    voltage_series=[
      @griddiagnose.VoltageSeries::new("M2", 230.0, [
        @griddiagnose.VoltagePoint::new(0.0, 230.0),
        @griddiagnose.VoltagePoint::new(1.0, 180.0),
        @griddiagnose.VoltagePoint::new(2.0, 180.0),
      ]),
    ],
    telemetry_series=[
      @griddiagnose.TelemetrySeries::new("M3", [
        @griddiagnose.TelemetryPoint::new(99.0, 1.0),
        @griddiagnose.TelemetryPoint::new(100.0, 2.0),
      ]),
    ],
  )
  let outcome = @griddiagnose.run_diagnostic_with_progress(input, on_progress=fn(
    progress,
  ) {
    snapshots.push(progress)
  })
  assert_true(outcome is Ok(_))
  assert_true(snapshots.length() >= 10)
  let mut previous = -1
  let mut previous_samples = -1
  for progress in snapshots {
    assert_true(progress.completed_steps >= previous)
    assert_true(progress.processed_samples >= previous_samples)
    assert_true(progress.processed_nodes <= progress.total_nodes)
    assert_true(progress.processed_samples <= progress.total_samples)
    assert_true(progress.remaining_steps >= 0)
    previous = progress.completed_steps
    previous_samples = progress.processed_samples
  }
  let final_progress = snapshots[snapshots.length() - 1]
  assert_eq(final_progress.total_nodes, 6)
  assert_eq(final_progress.total_observations, 1)
  assert_eq(final_progress.total_samples, 6)
}

///|
test "candidate evidence exposes overlaps and shared topology assumptions" {
  let network = evidence_network()
  let result = @griddiagnose.infer_faults(
    network,
    [
      @griddiagnose.Observation::new(
        "M1",
        @griddiagnose.PowerState::Energized,
        1.0,
        100.0,
      ),
      @griddiagnose.Observation::new(
        "M2",
        @griddiagnose.PowerState::Outage,
        1.0,
        100.0,
      ),
      @griddiagnose.Observation::new(
        "M3",
        @griddiagnose.PowerState::Outage,
        1.0,
        100.0,
      ),
    ],
    100.0,
  )
  let trunk = candidate_by_edge(result.candidates, "E1")
  let service = candidate_by_edge(result.candidates, "E4")
  assert_eq(trunk.asset_id, "ASSET-CABLE-1")
  assert_eq(trunk.cable_id, "CABLE-1")
  assert_eq(trunk.cabinet_id, "CAB-02")
  let relationship = @griddiagnose.compare_candidate_evidence(trunk, service)
  assert_eq(relationship.shared_affected_meter_ids, ["M3"])
  assert_eq(relationship.left_only_affected_meter_ids, ["M2"])
  assert_eq(relationship.right_only_affected_meter_ids, [])
  assert_eq(relationship.shared_topology_assumption_ids, ["E0", "E1"])
  assert_eq(relationship.left_only_topology_assumption_ids, [])
  assert_eq(relationship.right_only_topology_assumption_ids, ["E4"])
}

///|
test "batch manifests bind bounded per-job configuration" {
  let source =
    #|{
    #|  "schema": "griddiagnose.batch.v1",
    #|  "jobs": [
    #|    {
    #|      "id": "feeder-a",
    #|      "input": "a.json",
    #|      "config": {
    #|        "multi_fault_strategy": "set-cover",
    #|        "profile_version": "site-a",
    #|        "undervoltage_ratio": 0.88,
    #|        "stale_after_sec": 180,
    #|        "supply_scale": 1.2
    #|      }
    #|    },
    #|    {"id": "feeder-b", "input": "b.json"}
    #|  ]
    #|}
  let manifest = @griddiagnose.parse_batch_manifest(source)
  assert_eq(manifest.jobs.length(), 2)
  assert_eq(manifest.manifest_sha256.length(), 64)
  let job_config = manifest.jobs[0].config.unwrap()
  assert_true(
    job_config.multi_fault_strategy
    is @griddiagnose.MultiFaultStrategy::SetCover,
  )
  assert_eq(job_config.profile.version, "site-a")
  assert_eq(job_config.profile.undervoltage_ratio, 0.88)
  assert_eq(job_config.profile.stale_after_sec, 180.0)
  assert_eq(job_config.weights.supply_scale, 1.2)
  assert_true(manifest.jobs[1].config is None)
}

///|
test "batch manifests reject duplicate ids and unknown config" {
  let duplicate =
    #|{"schema":"griddiagnose.batch.v1","jobs":[
    #|{"id":"same","input":"a.json"},
    #|{"id":"same","input":"b.json"}]}
  let duplicate_outcome = Ok(@griddiagnose.parse_batch_manifest(duplicate)) catch {
    @griddiagnose.AnalysisError::InvalidInput(message) => Err(message)
    error => Err(error.describe())
  }
  assert_true(duplicate_outcome is Err(_))
  let unknown_config =
    #|{"schema":"griddiagnose.batch.v1","jobs":[
    #|{"id":"one","input":"a.json","config":{"opaque":"ignored"}}]}
  let unknown_outcome = Ok(@griddiagnose.parse_batch_manifest(unknown_config)) catch {
    @griddiagnose.AnalysisError::InvalidInput(message) => Err(message)
    error => Err(error.describe())
  }
  assert_true(unknown_outcome is Err(_))
}
