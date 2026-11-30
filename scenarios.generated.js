window.GRIDDIAGNOSE_SCENARIOS = [
  {
    "id": "combined",
    "eyebrow": "多模型联合诊断",
    "name": "台区综合异常",
    "description": "同一份快照同时识别多故障、缺相、不平衡、电压暂降/暂升、量测异常和拓扑不一致。",
    "kind": "combined",
    "network": {
      "root": "T1",
      "nodes": [
        {
          "id": "T1",
          "label": "配变 T1",
          "kind": "source",
          "longitude": 121.47,
          "latitude": 31.23
        },
        {
          "id": "J1",
          "label": "母线 J1",
          "kind": "junction",
          "longitude": 121.471,
          "latitude": 31.23
        },
        {
          "id": "J2",
          "label": "支路 J2",
          "kind": "junction",
          "longitude": 121.472,
          "latitude": 31.2305
        },
        {
          "id": "J3",
          "label": "支路 J3",
          "kind": "junction",
          "longitude": 121.472,
          "latitude": 31.2295
        },
        {
          "id": "M21",
          "label": "用户 M21",
          "kind": "meter",
          "longitude": 121.4725,
          "latitude": 31.231
        },
        {
          "id": "M22",
          "label": "用户 M22",
          "kind": "meter",
          "longitude": 121.4725,
          "latitude": 31.23
        },
        {
          "id": "M31",
          "label": "用户 M31",
          "kind": "meter",
          "longitude": 121.4725,
          "latitude": 31.229
        },
        {
          "id": "M32",
          "label": "用户 M32",
          "kind": "meter",
          "longitude": 121.473,
          "latitude": 31.2294
        },
        {
          "id": "M33",
          "label": "用户 M33",
          "kind": "meter",
          "longitude": 121.473,
          "latitude": 31.2288
        }
      ],
      "edges": [
        {
          "id": "E0",
          "from": "T1",
          "to": "J1",
          "section": "配变首段馈线"
        },
        {
          "id": "E1",
          "from": "J1",
          "to": "J2",
          "section": "J1-J2 电缆"
        },
        {
          "id": "E2",
          "from": "J1",
          "to": "J3",
          "section": "J1-J3 电缆"
        },
        {
          "id": "E3",
          "from": "J2",
          "to": "M21",
          "section": "M21 入户线"
        },
        {
          "id": "E4",
          "from": "J2",
          "to": "M22",
          "section": "M22 入户线"
        },
        {
          "id": "E5",
          "from": "J3",
          "to": "M31",
          "section": "M31 入户线"
        },
        {
          "id": "E6",
          "from": "J3",
          "to": "M32",
          "section": "M32 入户线"
        },
        {
          "id": "E7",
          "from": "J3",
          "to": "M33",
          "section": "M33 入户线"
        }
      ]
    },
    "observations": [
      {
        "node_id": "M21",
        "state": "outage",
        "confidence": 0.99,
        "observed_at": 495
      },
      {
        "node_id": "M22",
        "state": "energized",
        "confidence": 0.96,
        "observed_at": 495
      },
      {
        "node_id": "M31",
        "state": "outage",
        "confidence": 0.98,
        "observed_at": 494
      },
      {
        "node_id": "M32",
        "state": "outage",
        "confidence": 0.97,
        "observed_at": 494
      },
      {
        "node_id": "M33",
        "state": "outage",
        "confidence": 0.96,
        "observed_at": 493
      }
    ],
    "input": {
      "schema": "griddiagnose.input.v1",
      "analysis_time": 500,
      "network": {
        "root": "T1",
        "nodes": [
          {
            "id": "T1",
            "label": "配变 T1",
            "kind": "source",
            "longitude": 121.47,
            "latitude": 31.23
          },
          {
            "id": "J1",
            "label": "母线 J1",
            "kind": "junction",
            "longitude": 121.471,
            "latitude": 31.23
          },
          {
            "id": "J2",
            "label": "支路 J2",
            "kind": "junction",
            "longitude": 121.472,
            "latitude": 31.2305
          },
          {
            "id": "J3",
            "label": "支路 J3",
            "kind": "junction",
            "longitude": 121.472,
            "latitude": 31.2295
          },
          {
            "id": "M21",
            "label": "用户 M21",
            "kind": "meter",
            "longitude": 121.4725,
            "latitude": 31.231
          },
          {
            "id": "M22",
            "label": "用户 M22",
            "kind": "meter",
            "longitude": 121.4725,
            "latitude": 31.23
          },
          {
            "id": "M31",
            "label": "用户 M31",
            "kind": "meter",
            "longitude": 121.4725,
            "latitude": 31.229
          },
          {
            "id": "M32",
            "label": "用户 M32",
            "kind": "meter",
            "longitude": 121.473,
            "latitude": 31.2294
          },
          {
            "id": "M33",
            "label": "用户 M33",
            "kind": "meter",
            "longitude": 121.473,
            "latitude": 31.2288
          }
        ],
        "edges": [
          {
            "id": "E0",
            "from": "T1",
            "to": "J1",
            "section": "配变首段馈线"
          },
          {
            "id": "E1",
            "from": "J1",
            "to": "J2",
            "section": "J1-J2 电缆"
          },
          {
            "id": "E2",
            "from": "J1",
            "to": "J3",
            "section": "J1-J3 电缆"
          },
          {
            "id": "E3",
            "from": "J2",
            "to": "M21",
            "section": "M21 入户线"
          },
          {
            "id": "E4",
            "from": "J2",
            "to": "M22",
            "section": "M22 入户线"
          },
          {
            "id": "E5",
            "from": "J3",
            "to": "M31",
            "section": "M31 入户线"
          },
          {
            "id": "E6",
            "from": "J3",
            "to": "M32",
            "section": "M32 入户线"
          },
          {
            "id": "E7",
            "from": "J3",
            "to": "M33",
            "section": "M33 入户线"
          }
        ]
      },
      "unknown_topology_edge_ids": [
        "X-NEW-DEVICE"
      ],
      "observations": [
        {
          "node_id": "M21",
          "state": "outage",
          "confidence": 0.99,
          "observed_at": 495
        },
        {
          "node_id": "M22",
          "state": "energized",
          "confidence": 0.96,
          "observed_at": 495
        },
        {
          "node_id": "M31",
          "state": "outage",
          "confidence": 0.98,
          "observed_at": 494
        },
        {
          "node_id": "M32",
          "state": "outage",
          "confidence": 0.97,
          "observed_at": 494
        },
        {
          "node_id": "M33",
          "state": "outage",
          "confidence": 0.96,
          "observed_at": 493
        }
      ],
      "phase_readings": [
        {
          "node_id": "M21",
          "timestamp": 495,
          "a_voltage": 230,
          "b_voltage": 228,
          "c_voltage": 0
        },
        {
          "node_id": "M31",
          "timestamp": 495,
          "a_voltage": 241,
          "b_voltage": 208,
          "c_voltage": 230
        }
      ],
      "voltage_series": [
        {
          "node_id": "M33",
          "nominal_voltage": 230,
          "samples": [
            {
              "timestamp": 490.0,
              "voltage": 230
            },
            {
              "timestamp": 490.01,
              "voltage": 181
            },
            {
              "timestamp": 490.02,
              "voltage": 174
            },
            {
              "timestamp": 490.03,
              "voltage": 230
            },
            {
              "timestamp": 490.04,
              "voltage": 261
            },
            {
              "timestamp": 490.05,
              "voltage": 267
            },
            {
              "timestamp": 490.06,
              "voltage": 230
            }
          ]
        }
      ],
      "telemetry_series": [
        {
          "node_id": "M22",
          "samples": [
            {
              "timestamp": 200,
              "value": 1.25
            },
            {
              "timestamp": 260,
              "value": 1.25
            },
            {
              "timestamp": 320,
              "value": 1.25
            },
            {
              "timestamp": 320,
              "value": 1.25
            }
          ]
        }
      ],
      "topology_links": [
        {
          "node_id": "M22",
          "declared_parent": "J2",
          "observed_parent": "J3"
        }
      ]
    },
    "diagnostic": {
      "schema": "griddiagnose.diagnosis.v2",
      "version": "0.15.0",
      "analysis_time": 500,
      "critical_count": 6,
      "warning_count": 4,
      "warnings": [],
      "phase": {
        "findings": [
          {
            "node_id": "M21",
            "kind": "phase_loss",
            "severity": "critical",
            "metric": 2,
            "affected_phases": [
              "C"
            ],
            "summary": "one or more phase voltages are missing",
            "evidence_scope": {
              "measurement_source_id": "M21",
              "channel_ids": [
                "M21:voltage:C"
              ],
              "affected_asset_ids": [
                "M21"
              ],
              "start_time": 495,
              "end_time": 495,
              "topology_assumption_ids": []
            }
          },
          {
            "node_id": "M31",
            "kind": "voltage_unbalance",
            "severity": "critical",
            "metric": 14.580265095729013,
            "affected_phases": [
              "A",
              "B",
              "C"
            ],
            "summary": "three-phase voltage unbalance exceeds 10%",
            "evidence_scope": {
              "measurement_source_id": "M31",
              "channel_ids": [
                "M31:voltage:A",
                "M31:voltage:B",
                "M31:voltage:C"
              ],
              "affected_asset_ids": [
                "M31"
              ],
              "start_time": 495,
              "end_time": 495,
              "topology_assumption_ids": []
            }
          }
        ],
        "warnings": []
      },
      "power_quality": {
        "events": [
          {
            "node_id": "M33",
            "source_id": "M33:default",
            "phase": "A",
            "kind": "voltage_sag",
            "severity": "critical",
            "start_time": 490.01,
            "end_time": 490.02,
            "duration_sec": 0.01999999999998181,
            "extreme_voltage": 174,
            "deviation_percent": 24.347826086956527,
            "minimum_voltage": 174,
            "maximum_voltage": 181,
            "variation_percent": 3.0434782608695654,
            "evidence_scope": {
              "measurement_source_id": "M33:default",
              "channel_ids": [
                "M33:default:voltage:A"
              ],
              "affected_asset_ids": [
                "M33"
              ],
              "start_time": 490.01,
              "end_time": 490.02,
              "topology_assumption_ids": []
            }
          },
          {
            "node_id": "M33",
            "source_id": "M33:default",
            "phase": "A",
            "kind": "voltage_swell",
            "severity": "warning",
            "start_time": 490.04,
            "end_time": 490.05,
            "duration_sec": 0.01999999999998181,
            "extreme_voltage": 267,
            "deviation_percent": 16.086956521739125,
            "minimum_voltage": 261,
            "maximum_voltage": 267,
            "variation_percent": 2.608695652173913,
            "evidence_scope": {
              "measurement_source_id": "M33:default",
              "channel_ids": [
                "M33:default:voltage:A"
              ],
              "affected_asset_ids": [
                "M33"
              ],
              "start_time": 490.04,
              "end_time": 490.05,
              "topology_assumption_ids": []
            }
          }
        ],
        "warnings": []
      },
      "telemetry": {
        "findings": [
          {
            "node_id": "M22",
            "kind": "clock_anomaly",
            "severity": "warning",
            "summary": "timestamps are duplicated or not strictly increasing",
            "metric": 1,
            "evidence_scope": {
              "measurement_source_id": "M22",
              "channel_ids": [
                "telemetry:value"
              ],
              "affected_asset_ids": [
                "M22"
              ],
              "start_time": 200,
              "end_time": 320,
              "topology_assumption_ids": []
            }
          },
          {
            "node_id": "M22",
            "kind": "constant_series",
            "severity": "warning",
            "summary": "telemetry value is constant; this alone does not prove sensor failure",
            "metric": 120,
            "evidence_scope": {
              "measurement_source_id": "M22",
              "channel_ids": [
                "telemetry:value"
              ],
              "affected_asset_ids": [
                "M22"
              ],
              "start_time": 200,
              "end_time": 320,
              "topology_assumption_ids": []
            }
          },
          {
            "node_id": "M22",
            "kind": "topology_mismatch",
            "severity": "critical",
            "summary": "observed upstream relation differs from the registered topology",
            "metric": 1,
            "evidence_scope": {
              "measurement_source_id": "M22",
              "channel_ids": [],
              "affected_asset_ids": [
                "M22"
              ],
              "start_time": 500,
              "end_time": 500,
              "topology_assumption_ids": [
                "topology:M22:declared_parent"
              ]
            }
          }
        ],
        "warnings": []
      },
      "arbitration": {
        "primary_class": "supply_fault",
        "overall_confidence": 0.9414099577100388,
        "decision_margin": 0.9022608078810709,
        "causes": [
          {
            "class": "supply_fault",
            "raw_score": 5.780000000000001,
            "confidence": 0.9414099577100388,
            "subject_ids": [
              "J3",
              "M31",
              "M32",
              "M33",
              "M21"
            ],
            "supporting_models": [
              "outage",
              "phase",
              "power_quality"
            ],
            "evidence": [
              "outage hypothesis E2 explains 3 meter(s)",
              "outage hypothesis E3 explains 1 meter(s)",
              "phase model reports phase_loss at M21",
              "phase model reports voltage_unbalance at M31",
              "voltage model reports voltage_sag at M33",
              "voltage model reports voltage_swell at M33"
            ],
            "recommended_action": "Dispatch electrical inspection and verify isolation and supply restoration on the affected branches."
          },
          {
            "class": "topology_issue",
            "raw_score": 2.6,
            "confidence": 0.03914914982896785,
            "subject_ids": [
              "M22",
              "X-NEW-DEVICE"
            ],
            "supporting_models": [
              "topology",
              "telemetry"
            ],
            "evidence": [
              "declared parent differs at M22",
              "unregistered topology object X-NEW-DEVICE"
            ],
            "recommended_action": "Reconcile the registered topology with field switching records before relying on boundary localization."
          },
          {
            "class": "measurement_issue",
            "raw_score": 1.9,
            "confidence": 0.019440892460993404,
            "subject_ids": [
              "M22"
            ],
            "supporting_models": [
              "telemetry"
            ],
            "evidence": [
              "clock_anomaly at M22",
              "constant_series at M22"
            ],
            "recommended_action": "Validate the meter clock, frozen register, sensor source, and communication channel before using its measurements for repair decisions."
          }
        ],
        "contributions": [
          {
            "cause_class": "supply_fault",
            "feature": "outage_hypotheses",
            "weight": 2.2,
            "detail": "2 outage hypothesis(es) explain observed clients"
          },
          {
            "cause_class": "supply_fault",
            "feature": "outage_stage_confidence",
            "weight": 0.8,
            "detail": "accepted stages have aggregate stage confidence"
          },
          {
            "cause_class": "supply_fault",
            "feature": "phase_findings",
            "weight": 1.1400000000000001,
            "detail": "2 phase finding(s)"
          },
          {
            "cause_class": "supply_fault",
            "feature": "phase_loss",
            "weight": 0.5,
            "detail": "missing phase voltage is direct supply-side evidence"
          },
          {
            "cause_class": "supply_fault",
            "feature": "voltage_events",
            "weight": 0.74,
            "detail": "2 voltage event(s)"
          },
          {
            "cause_class": "supply_fault",
            "feature": "spatial_support",
            "weight": 0.4,
            "detail": "supply evidence spans multiple affected objects"
          },
          {
            "cause_class": "measurement_issue",
            "feature": "integrity_findings",
            "weight": 1.9,
            "detail": "2 telemetry-quality finding(s)"
          },
          {
            "cause_class": "topology_issue",
            "feature": "parent_mismatch",
            "weight": 1.5999999999999999,
            "detail": "1 declared/observed parent mismatch(es)"
          },
          {
            "cause_class": "topology_issue",
            "feature": "unknown_relationships",
            "weight": 0.4,
            "detail": "unregistered or isolated topology objects are present"
          },
          {
            "cause_class": "topology_issue",
            "feature": "outage_under_uncertainty",
            "weight": 0.6,
            "detail": "outage candidates depend on an uncertain topology"
          }
        ],
        "conflicts": [
          "outage candidates rely on a topology with registration uncertainty"
        ],
        "independent_evidence_sources": [
          "independent_outage_state",
          "telemetry_temporal_health",
          "observed_parent_relation"
        ],
        "undetermined_reasons": []
      },
      "action_plan": {
        "summary": "Start with verify_fault_section on M21.",
        "actions": [
          {
            "rank": 1,
            "priority": 1,
            "kind": "verify_fault_section",
            "target_ids": [
              "M21"
            ],
            "target_channel_ids": [],
            "rationale": "Verify candidate M21 入户线 affecting 1 meter(s).",
            "expected_information_gain": 1,
            "estimated_minutes": 21,
            "affected_customer_count": 1,
            "decision_value": 0.047619047619047616
          },
          {
            "rank": 2,
            "priority": 1,
            "kind": "verify_fault_section",
            "target_ids": [
              "J3"
            ],
            "target_channel_ids": [],
            "rationale": "Verify candidate J1-J3 电缆 affecting 3 meter(s).",
            "expected_information_gain": 1,
            "estimated_minutes": 27,
            "affected_customer_count": 3,
            "decision_value": 0.037037037037037035
          },
          {
            "rank": 3,
            "priority": 1,
            "kind": "reconcile_topology",
            "target_ids": [
              "M22"
            ],
            "target_channel_ids": [
              "topology:M22:declared_parent"
            ],
            "rationale": "Observed parent relationships disagree with the registered network.",
            "expected_information_gain": 0.9182958340544896,
            "estimated_minutes": 33,
            "affected_customer_count": 1,
            "decision_value": 0.027827146486499685
          },
          {
            "rank": 4,
            "priority": 1,
            "kind": "collect_phase_currents",
            "target_ids": [
              "M21",
              "M31"
            ],
            "target_channel_ids": [
              "M21:current:A",
              "M21:current:B",
              "M21:current:C",
              "M31:current:A",
              "M31:current:B",
              "M31:current:C"
            ],
            "rationale": "Phase currents distinguish a supply-side missing phase from a stuck voltage sensor.",
            "expected_information_gain": 3.134004704859899e-08,
            "estimated_minutes": 12,
            "affected_customer_count": 2,
            "decision_value": 2.611670587383249e-09
          },
          {
            "rank": 5,
            "priority": 2,
            "kind": "restore_telemetry",
            "target_ids": [
              "M31",
              "M32",
              "M33"
            ],
            "target_channel_ids": [
              "M31:reported_state",
              "M32:reported_state",
              "M33:reported_state"
            ],
            "rationale": "Recover missing meter reports to reduce blind evidence in the fault subtree.",
            "expected_information_gain": 0.8112781244591328,
            "estimated_minutes": 10.5,
            "affected_customer_count": 3,
            "decision_value": 0.07726458328182217
          },
          {
            "rank": 6,
            "priority": 2,
            "kind": "inspect_sensor",
            "target_ids": [
              "M22"
            ],
            "target_channel_ids": [
              "telemetry:value"
            ],
            "rationale": "Check sensor power, clock, sampling, and communication before trusting its values.",
            "expected_information_gain": 0.9182958340544896,
            "estimated_minutes": 17,
            "affected_customer_count": 1,
            "decision_value": 0.05401740200320527
          },
          {
            "rank": 7,
            "priority": 2,
            "kind": "complete_topology",
            "target_ids": [
              "X-NEW-DEVICE"
            ],
            "target_channel_ids": [],
            "rationale": "Resolve unregistered or cyclic topology evidence before radial localization.",
            "expected_information_gain": 0.5435644431995964,
            "estimated_minutes": 41,
            "affected_customer_count": 1,
            "decision_value": 0.01325766934633162
          },
          {
            "rank": 8,
            "priority": 2,
            "kind": "verify_restoration_sequence",
            "target_ids": [
              "M31",
              "M32",
              "M33",
              "M21"
            ],
            "target_channel_ids": [
              "M31:reported_state",
              "M32:reported_state",
              "M33:reported_state",
              "M21:reported_state"
            ],
            "rationale": "Verify restored meters in this order, prioritizing blind reports before remaining affected customers.",
            "expected_information_gain": 3.134004704859899e-08,
            "estimated_minutes": 16,
            "affected_customer_count": 4,
            "decision_value": 1.958752940537437e-09
          }
        ]
      },
      "provenance": {
        "contract_version": "griddiagnose.diagnosis.v2",
        "input_schema": "griddiagnose.input.v1",
        "engine_version": "0.15.0",
        "multi_fault_strategy": "greedy",
        "input_limit_bytes": 2097152,
        "input_sha256": "827c7514c0b7a59da2aa5b912faa8589d8ebcf5d29236ba38e22341c8904162d",
        "config_sha256": "e07659f440cef6acb8f4c2f8b1e49685469ddd7cf15e4239a21b57f8d91e5e2a",
        "profile_version": "default-2026.11",
        "profile_sha256": "e513941cffd1a0eccd35c1133e5b124c4362f4cc7a1d30c2c545d3f43e4161fa",
        "weights_sha256": "d82c48a43f941242f9de38445df4bb9e8dd46f863cf1dc3451652011260503e1",
        "trace_id": "gd-827c7514c0b7a59d"
      },
      "topology": {
        "status": "partial",
        "node_count": 9,
        "edge_count": 8,
        "connected_components": 1,
        "cycle_rank": 0,
        "unknown_edge_ids": [
          "X-NEW-DEVICE"
        ],
        "isolated_node_ids": [],
        "warnings": [
          "topology is partial; 1 relationship(s) are unregistered"
        ]
      },
      "outage": {
        "faults": [
          {
            "rank": 1,
            "candidate": {
              "edge_id": "E2",
              "fault_node_id": "J3",
              "section": "J1-J3 电缆",
              "asset_id": "E2",
              "cable_id": "",
              "cabinet_id": "",
              "raw_score": 1.3726749793257402,
              "confidence": 0.49854747480039957,
              "affected_meter_ids": [
                "M31",
                "M32",
                "M33"
              ],
              "supporting_node_ids": [
                "M22",
                "M31",
                "M32",
                "M33"
              ],
              "contradicting_node_ids": [
                "M21"
              ],
              "blind_node_ids": [],
              "topology_assumption_ids": [
                "E0",
                "E2"
              ]
            },
            "newly_explained_meter_ids": [
              "M31",
              "M32",
              "M33"
            ]
          },
          {
            "rank": 2,
            "candidate": {
              "edge_id": "E3",
              "fault_node_id": "M21",
              "section": "M21 入户线",
              "asset_id": "E3",
              "cable_id": "",
              "cabinet_id": "",
              "raw_score": 1.7697207927487413,
              "confidence": 0.8016393636162891,
              "affected_meter_ids": [
                "M21"
              ],
              "supporting_node_ids": [
                "M21",
                "M22"
              ],
              "contradicting_node_ids": [],
              "blind_node_ids": [
                "M31",
                "M32",
                "M33"
              ],
              "topology_assumption_ids": [
                "E0",
                "E1",
                "E3"
              ]
            },
            "newly_explained_meter_ids": [
              "M21"
            ]
          }
        ],
        "residual_outage_meter_ids": [],
        "iterations": 2,
        "warnings": [],
        "candidate_relationships": [
          {
            "left_edge_id": "E2",
            "right_edge_id": "E3",
            "shared_affected_meter_ids": [],
            "left_only_affected_meter_ids": [
              "M31",
              "M32",
              "M33"
            ],
            "right_only_affected_meter_ids": [
              "M21"
            ],
            "shared_topology_assumption_ids": [
              "E0"
            ],
            "left_only_topology_assumption_ids": [
              "E2"
            ],
            "right_only_topology_assumption_ids": [
              "E1",
              "E3"
            ]
          }
        ]
      }
    }
  },
  {
    "id": "branch",
    "eyebrow": "缺失告警场景",
    "name": "东侧电缆故障",
    "description": "M52 在停电后掉线，算法仍利用边界与相邻电表定位到 E17。",
    "kind": "analysis",
    "network": {
      "root": "T1",
      "nodes": [
        {
          "id": "T1",
          "label": "配变 T1",
          "kind": "source",
          "asset_id": "T1"
        },
        {
          "id": "J1",
          "label": "干线 A",
          "kind": "junction",
          "asset_id": "J1"
        },
        {
          "id": "J2",
          "label": "干线 B",
          "kind": "junction",
          "asset_id": "J2"
        },
        {
          "id": "J3",
          "label": "西支路",
          "kind": "junction",
          "asset_id": "J3"
        },
        {
          "id": "J4",
          "label": "北支路",
          "kind": "junction",
          "asset_id": "J4"
        },
        {
          "id": "J5",
          "label": "东支路",
          "kind": "junction",
          "asset_id": "J5"
        },
        {
          "id": "M11",
          "label": "用户 M11",
          "kind": "meter",
          "asset_id": "M11"
        },
        {
          "id": "M12",
          "label": "用户 M12",
          "kind": "meter",
          "asset_id": "M12"
        },
        {
          "id": "M13",
          "label": "用户 M13",
          "kind": "meter",
          "asset_id": "M13"
        },
        {
          "id": "M21",
          "label": "用户 M21",
          "kind": "meter",
          "asset_id": "M21"
        },
        {
          "id": "M22",
          "label": "用户 M22",
          "kind": "meter",
          "asset_id": "M22"
        },
        {
          "id": "M31",
          "label": "用户 M31",
          "kind": "meter",
          "asset_id": "M31"
        },
        {
          "id": "M32",
          "label": "用户 M32",
          "kind": "meter",
          "asset_id": "M32"
        },
        {
          "id": "M33",
          "label": "用户 M33",
          "kind": "meter",
          "asset_id": "M33"
        },
        {
          "id": "M41",
          "label": "用户 M41",
          "kind": "meter",
          "asset_id": "M41"
        },
        {
          "id": "M42",
          "label": "用户 M42",
          "kind": "meter",
          "asset_id": "M42"
        },
        {
          "id": "M43",
          "label": "用户 M43",
          "kind": "meter",
          "asset_id": "M43"
        },
        {
          "id": "M51",
          "label": "用户 M51",
          "kind": "meter",
          "asset_id": "M51"
        },
        {
          "id": "M52",
          "label": "用户 M52",
          "kind": "meter",
          "asset_id": "M52"
        },
        {
          "id": "M53",
          "label": "用户 M53",
          "kind": "meter",
          "asset_id": "M53"
        }
      ],
      "edges": [
        {
          "id": "E00",
          "from": "T1",
          "to": "J1",
          "section": "配变首段馈线",
          "asset_id": "E00",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E01",
          "from": "J1",
          "to": "M11",
          "section": "M11 入户线",
          "asset_id": "E01",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E02",
          "from": "J1",
          "to": "M12",
          "section": "M12 入户线",
          "asset_id": "E02",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E03",
          "from": "J1",
          "to": "M13",
          "section": "M13 入户线",
          "asset_id": "E03",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E04",
          "from": "J1",
          "to": "J3",
          "section": "西侧电缆",
          "asset_id": "E04",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E05",
          "from": "J3",
          "to": "M31",
          "section": "M31 入户线",
          "asset_id": "E05",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E06",
          "from": "J3",
          "to": "M32",
          "section": "M32 入户线",
          "asset_id": "E06",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E07",
          "from": "J3",
          "to": "M33",
          "section": "M33 入户线",
          "asset_id": "E07",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E10",
          "from": "J1",
          "to": "J2",
          "section": "干线 J1-J2",
          "asset_id": "E10",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E11",
          "from": "J2",
          "to": "M21",
          "section": "M21 入户线",
          "asset_id": "E11",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E12",
          "from": "J2",
          "to": "M22",
          "section": "M22 入户线",
          "asset_id": "E12",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E13",
          "from": "J2",
          "to": "J4",
          "section": "北侧电缆",
          "asset_id": "E13",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E14",
          "from": "J4",
          "to": "M41",
          "section": "M41 入户线",
          "asset_id": "E14",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E15",
          "from": "J4",
          "to": "M42",
          "section": "M42 入户线",
          "asset_id": "E15",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E16",
          "from": "J4",
          "to": "M43",
          "section": "M43 入户线",
          "asset_id": "E16",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E17",
          "from": "J2",
          "to": "J5",
          "section": "东侧电缆",
          "asset_id": "E17",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E18",
          "from": "J5",
          "to": "M51",
          "section": "M51 入户线",
          "asset_id": "E18",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E19",
          "from": "J5",
          "to": "M52",
          "section": "M52 入户线",
          "asset_id": "E19",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E20",
          "from": "J5",
          "to": "M53",
          "section": "M53 入户线",
          "asset_id": "E20",
          "cable_id": "",
          "cabinet_id": ""
        }
      ]
    },
    "observations": [
      {
        "node_id": "J2",
        "state": "energized",
        "confidence": 0.95,
        "observed_at": 177
      },
      {
        "node_id": "M11",
        "state": "energized",
        "confidence": 0.98,
        "observed_at": 176
      },
      {
        "node_id": "M12",
        "state": "energized",
        "confidence": 0.96,
        "observed_at": 177
      },
      {
        "node_id": "M13",
        "state": "energized",
        "confidence": 0.95,
        "observed_at": 176
      },
      {
        "node_id": "M21",
        "state": "energized",
        "confidence": 0.98,
        "observed_at": 177
      },
      {
        "node_id": "M22",
        "state": "energized",
        "confidence": 0.91,
        "observed_at": 176
      },
      {
        "node_id": "M31",
        "state": "energized",
        "confidence": 0.94,
        "observed_at": 176
      },
      {
        "node_id": "M32",
        "state": "energized",
        "confidence": 0.97,
        "observed_at": 177
      },
      {
        "node_id": "M33",
        "state": "energized",
        "confidence": 0.93,
        "observed_at": 176
      },
      {
        "node_id": "M41",
        "state": "energized",
        "confidence": 0.96,
        "observed_at": 177
      },
      {
        "node_id": "M42",
        "state": "energized",
        "confidence": 0.97,
        "observed_at": 176
      },
      {
        "node_id": "M43",
        "state": "energized",
        "confidence": 0.94,
        "observed_at": 177
      },
      {
        "node_id": "M51",
        "state": "outage",
        "confidence": 0.99,
        "observed_at": 172
      },
      {
        "node_id": "M52",
        "state": "unknown",
        "confidence": 0.8,
        "observed_at": 160
      },
      {
        "node_id": "M53",
        "state": "outage",
        "confidence": 0.97,
        "observed_at": 173
      }
    ],
    "analysis": {
      "analysis_time": 180,
      "used_observation_count": 15,
      "warnings": [],
      "candidates": [
        {
          "edge_id": "E17",
          "fault_node_id": "J5",
          "section": "东侧电缆",
          "asset_id": "E17",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": 12.838637227896369,
          "confidence": 0.8959167786154045,
          "affected_meter_ids": [
            "M51",
            "M52",
            "M53"
          ],
          "supporting_node_ids": [
            "J2",
            "M11",
            "M12",
            "M13",
            "M21",
            "M22",
            "M31",
            "M32",
            "M33",
            "M41",
            "M42",
            "M43",
            "M51",
            "M53"
          ],
          "contradicting_node_ids": [],
          "blind_node_ids": [
            "M52"
          ],
          "topology_assumption_ids": [
            "E00",
            "E10",
            "E17"
          ]
        },
        {
          "edge_id": "E18",
          "fault_node_id": "M51",
          "section": "M51 入户线",
          "asset_id": "E18",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": 9.982406098958844,
          "confidence": 0.051501781469598586,
          "affected_meter_ids": [
            "M51"
          ],
          "supporting_node_ids": [
            "J2",
            "M11",
            "M12",
            "M13",
            "M21",
            "M22",
            "M31",
            "M32",
            "M33",
            "M41",
            "M42",
            "M43",
            "M51"
          ],
          "contradicting_node_ids": [
            "M53"
          ],
          "blind_node_ids": [
            "M52"
          ],
          "topology_assumption_ids": [
            "E00",
            "E10",
            "E17",
            "E18"
          ]
        },
        {
          "edge_id": "E20",
          "fault_node_id": "M53",
          "section": "M53 入户线",
          "asset_id": "E20",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": 9.938465519208961,
          "confidence": 0.04928776219839187,
          "affected_meter_ids": [
            "M53"
          ],
          "supporting_node_ids": [
            "J2",
            "M11",
            "M12",
            "M13",
            "M21",
            "M22",
            "M31",
            "M32",
            "M33",
            "M41",
            "M42",
            "M43",
            "M53"
          ],
          "contradicting_node_ids": [
            "M51"
          ],
          "blind_node_ids": [
            "M52"
          ],
          "topology_assumption_ids": [
            "E00",
            "E10",
            "E17",
            "E20"
          ]
        },
        {
          "edge_id": "E19",
          "fault_node_id": "M52",
          "section": "M52 入户线",
          "asset_id": "E19",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": 6.957467897770644,
          "confidence": 0.0025009688518156524,
          "affected_meter_ids": [
            "M52"
          ],
          "supporting_node_ids": [
            "J2",
            "M11",
            "M12",
            "M13",
            "M21",
            "M22",
            "M31",
            "M32",
            "M33",
            "M41",
            "M42",
            "M43"
          ],
          "contradicting_node_ids": [
            "M51",
            "M53"
          ],
          "blind_node_ids": [
            "M52"
          ],
          "topology_assumption_ids": [
            "E00",
            "E10",
            "E17",
            "E19"
          ]
        },
        {
          "edge_id": "E12",
          "fault_node_id": "M22",
          "section": "M22 入户线",
          "asset_id": "E12",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": 3.57844872692502,
          "confidence": 8.523518394240243e-05,
          "affected_meter_ids": [
            "M22"
          ],
          "supporting_node_ids": [
            "J2",
            "M11",
            "M12",
            "M13",
            "M21",
            "M31",
            "M32",
            "M33",
            "M41",
            "M42",
            "M43"
          ],
          "contradicting_node_ids": [
            "M22",
            "M51",
            "M53"
          ],
          "blind_node_ids": [
            "M52"
          ],
          "topology_assumption_ids": [
            "E00",
            "E10",
            "E12"
          ]
        },
        {
          "edge_id": "E07",
          "fault_node_id": "M33",
          "section": "M33 入户线",
          "asset_id": "E07",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": 3.504184569324018,
          "confidence": 7.913459588044147e-05,
          "affected_meter_ids": [
            "M33"
          ],
          "supporting_node_ids": [
            "J2",
            "M11",
            "M12",
            "M13",
            "M21",
            "M22",
            "M31",
            "M32",
            "M41",
            "M42",
            "M43"
          ],
          "contradicting_node_ids": [
            "M33",
            "M51",
            "M53"
          ],
          "blind_node_ids": [
            "M52"
          ],
          "topology_assumption_ids": [
            "E00",
            "E04",
            "E07"
          ]
        },
        {
          "edge_id": "E05",
          "fault_node_id": "M31",
          "section": "M31 入户线",
          "asset_id": "E05",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": 3.4670524905235163,
          "confidence": 7.625004985023747e-05,
          "affected_meter_ids": [
            "M31"
          ],
          "supporting_node_ids": [
            "J2",
            "M11",
            "M12",
            "M13",
            "M21",
            "M22",
            "M32",
            "M33",
            "M41",
            "M42",
            "M43"
          ],
          "contradicting_node_ids": [
            "M31",
            "M51",
            "M53"
          ],
          "blind_node_ids": [
            "M52"
          ],
          "topology_assumption_ids": [
            "E00",
            "E04",
            "E05"
          ]
        },
        {
          "edge_id": "E16",
          "fault_node_id": "M43",
          "section": "M43 入户线",
          "asset_id": "E16",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": 3.446832719767006,
          "confidence": 7.472377379779898e-05,
          "affected_meter_ids": [
            "M43"
          ],
          "supporting_node_ids": [
            "J2",
            "M11",
            "M12",
            "M13",
            "M21",
            "M22",
            "M31",
            "M32",
            "M33",
            "M41",
            "M42"
          ],
          "contradicting_node_ids": [
            "M43",
            "M51",
            "M53"
          ],
          "blind_node_ids": [
            "M52"
          ],
          "topology_assumption_ids": [
            "E00",
            "E10",
            "E13",
            "E16"
          ]
        },
        {
          "edge_id": "E03",
          "fault_node_id": "M13",
          "section": "M13 入户线",
          "asset_id": "E03",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": 3.4299204117230144,
          "confidence": 7.347064880381445e-05,
          "affected_meter_ids": [
            "M13"
          ],
          "supporting_node_ids": [
            "J2",
            "M11",
            "M12",
            "M21",
            "M22",
            "M31",
            "M32",
            "M33",
            "M41",
            "M42",
            "M43"
          ],
          "contradicting_node_ids": [
            "M13",
            "M51",
            "M53"
          ],
          "blind_node_ids": [
            "M52"
          ],
          "topology_assumption_ids": [
            "E00",
            "E03"
          ]
        },
        {
          "edge_id": "E02",
          "fault_node_id": "M12",
          "section": "M12 入户线",
          "asset_id": "E02",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": 3.3721383542775674,
          "confidence": 6.934568561093204e-05,
          "affected_meter_ids": [
            "M12"
          ],
          "supporting_node_ids": [
            "J2",
            "M11",
            "M13",
            "M21",
            "M22",
            "M31",
            "M32",
            "M33",
            "M41",
            "M42",
            "M43"
          ],
          "contradicting_node_ids": [
            "M12",
            "M51",
            "M53"
          ],
          "blind_node_ids": [
            "M52"
          ],
          "topology_assumption_ids": [
            "E00",
            "E02"
          ]
        },
        {
          "edge_id": "E14",
          "fault_node_id": "M41",
          "section": "M41 入户线",
          "asset_id": "E14",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": 3.3721383542775656,
          "confidence": 6.934568561093191e-05,
          "affected_meter_ids": [
            "M41"
          ],
          "supporting_node_ids": [
            "J2",
            "M11",
            "M12",
            "M13",
            "M21",
            "M22",
            "M31",
            "M32",
            "M33",
            "M42",
            "M43"
          ],
          "contradicting_node_ids": [
            "M41",
            "M51",
            "M53"
          ],
          "blind_node_ids": [
            "M52"
          ],
          "topology_assumption_ids": [
            "E00",
            "E10",
            "E13",
            "E14"
          ]
        },
        {
          "edge_id": "E15",
          "fault_node_id": "M42",
          "section": "M42 入户线",
          "asset_id": "E15",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": 3.3556562541220125,
          "confidence": 6.821209074990147e-05,
          "affected_meter_ids": [
            "M42"
          ],
          "supporting_node_ids": [
            "J2",
            "M11",
            "M12",
            "M13",
            "M21",
            "M22",
            "M31",
            "M32",
            "M33",
            "M41",
            "M43"
          ],
          "contradicting_node_ids": [
            "M42",
            "M51",
            "M53"
          ],
          "blind_node_ids": [
            "M52"
          ],
          "topology_assumption_ids": [
            "E00",
            "E10",
            "E13",
            "E15"
          ]
        },
        {
          "edge_id": "E06",
          "fault_node_id": "M32",
          "section": "M32 入户线",
          "asset_id": "E06",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": 3.334791171532848,
          "confidence": 6.68035852340151e-05,
          "affected_meter_ids": [
            "M32"
          ],
          "supporting_node_ids": [
            "J2",
            "M11",
            "M12",
            "M13",
            "M21",
            "M22",
            "M31",
            "M33",
            "M41",
            "M42",
            "M43"
          ],
          "contradicting_node_ids": [
            "M32",
            "M51",
            "M53"
          ],
          "blind_node_ids": [
            "M52"
          ],
          "topology_assumption_ids": [
            "E00",
            "E04",
            "E06"
          ]
        },
        {
          "edge_id": "E01",
          "fault_node_id": "M11",
          "section": "M11 入户线",
          "asset_id": "E01",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": 3.3185241753215107,
          "confidence": 6.572568245533184e-05,
          "affected_meter_ids": [
            "M11"
          ],
          "supporting_node_ids": [
            "J2",
            "M12",
            "M13",
            "M21",
            "M22",
            "M31",
            "M32",
            "M33",
            "M41",
            "M42",
            "M43"
          ],
          "contradicting_node_ids": [
            "M11",
            "M51",
            "M53"
          ],
          "blind_node_ids": [
            "M52"
          ],
          "topology_assumption_ids": [
            "E00",
            "E01"
          ]
        },
        {
          "edge_id": "E11",
          "fault_node_id": "M21",
          "section": "M21 入户线",
          "asset_id": "E11",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": 3.2974439887881286,
          "confidence": 6.435467413440343e-05,
          "affected_meter_ids": [
            "M21"
          ],
          "supporting_node_ids": [
            "J2",
            "M11",
            "M12",
            "M13",
            "M22",
            "M31",
            "M32",
            "M33",
            "M41",
            "M42",
            "M43"
          ],
          "contradicting_node_ids": [
            "M21",
            "M51",
            "M53"
          ],
          "blind_node_ids": [
            "M52"
          ],
          "topology_assumption_ids": [
            "E00",
            "E10",
            "E11"
          ]
        },
        {
          "edge_id": "E04",
          "fault_node_id": "J3",
          "section": "西侧电缆",
          "asset_id": "E04",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": -3.7336740566616933,
          "confidence": 5.688585982703678e-08,
          "affected_meter_ids": [
            "M31",
            "M32",
            "M33"
          ],
          "supporting_node_ids": [
            "J2",
            "M11",
            "M12",
            "M13",
            "M21",
            "M22",
            "M41",
            "M42",
            "M43"
          ],
          "contradicting_node_ids": [
            "M31",
            "M32",
            "M33",
            "M51",
            "M53"
          ],
          "blind_node_ids": [
            "M52"
          ],
          "topology_assumption_ids": [
            "E00",
            "E04"
          ]
        },
        {
          "edge_id": "E13",
          "fault_node_id": "J4",
          "section": "北侧电缆",
          "asset_id": "E13",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": -3.8650749598754905,
          "confidence": 4.988128577493819e-08,
          "affected_meter_ids": [
            "M41",
            "M42",
            "M43"
          ],
          "supporting_node_ids": [
            "J2",
            "M11",
            "M12",
            "M13",
            "M21",
            "M22",
            "M31",
            "M32",
            "M33"
          ],
          "contradicting_node_ids": [
            "M41",
            "M42",
            "M43",
            "M51",
            "M53"
          ],
          "blind_node_ids": [
            "M52"
          ],
          "topology_assumption_ids": [
            "E00",
            "E10",
            "E13"
          ]
        },
        {
          "edge_id": "E10",
          "fault_node_id": "J2",
          "section": "干线 J1-J2",
          "asset_id": "E10",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": -8.592132016744408,
          "confidence": 4.4157333920234766e-10,
          "affected_meter_ids": [
            "M21",
            "M22",
            "M41",
            "M42",
            "M43",
            "M51",
            "M52",
            "M53"
          ],
          "supporting_node_ids": [
            "M11",
            "M12",
            "M13",
            "M31",
            "M32",
            "M33",
            "M51",
            "M53"
          ],
          "contradicting_node_ids": [
            "J2",
            "M21",
            "M22",
            "M41",
            "M42",
            "M43"
          ],
          "blind_node_ids": [
            "M52"
          ],
          "topology_assumption_ids": [
            "E00",
            "E10"
          ]
        },
        {
          "edge_id": "E00",
          "fault_node_id": "J1",
          "section": "配变首段馈线",
          "asset_id": "E00",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": -30.00227684294367,
          "confidence": 2.221749491396775e-19,
          "affected_meter_ids": [
            "M11",
            "M12",
            "M13",
            "M21",
            "M22",
            "M31",
            "M32",
            "M33",
            "M41",
            "M42",
            "M43",
            "M51",
            "M52",
            "M53"
          ],
          "supporting_node_ids": [
            "M51",
            "M53"
          ],
          "contradicting_node_ids": [
            "J2",
            "M11",
            "M12",
            "M13",
            "M21",
            "M22",
            "M31",
            "M32",
            "M33",
            "M41",
            "M42",
            "M43"
          ],
          "blind_node_ids": [
            "M52"
          ],
          "topology_assumption_ids": [
            "E00"
          ]
        },
        {
          "edge_id": "SOURCE",
          "fault_node_id": "T1",
          "section": "Transformer / feeder",
          "asset_id": "T1",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": -30.35227684294367,
          "confidence": 1.5656404049259142e-19,
          "affected_meter_ids": [
            "M11",
            "M12",
            "M13",
            "M21",
            "M22",
            "M31",
            "M32",
            "M33",
            "M41",
            "M42",
            "M43",
            "M51",
            "M52",
            "M53"
          ],
          "supporting_node_ids": [
            "M51",
            "M53"
          ],
          "contradicting_node_ids": [
            "J2",
            "M11",
            "M12",
            "M13",
            "M21",
            "M22",
            "M31",
            "M32",
            "M33",
            "M41",
            "M42",
            "M43"
          ],
          "blind_node_ids": [
            "M52"
          ],
          "topology_assumption_ids": [
            "E00",
            "E01",
            "E02",
            "E03",
            "E04",
            "E05",
            "E06",
            "E07",
            "E10",
            "E11",
            "E12",
            "E13",
            "E14",
            "E15",
            "E16",
            "E17",
            "E18",
            "E19",
            "E20"
          ]
        }
      ]
    }
  },
  {
    "id": "feeder",
    "eyebrow": "台区级故障",
    "name": "配电变压器失电",
    "description": "根节点和全部电表失电，系统将 SOURCE 与第一条馈线正确拆分。",
    "kind": "analysis",
    "network": {
      "root": "T1",
      "nodes": [
        {
          "id": "T1",
          "label": "配变 T1",
          "kind": "source",
          "asset_id": "T1"
        },
        {
          "id": "J1",
          "label": "干线 A",
          "kind": "junction",
          "asset_id": "J1"
        },
        {
          "id": "J2",
          "label": "干线 B",
          "kind": "junction",
          "asset_id": "J2"
        },
        {
          "id": "M1",
          "label": "用户 M1",
          "kind": "meter",
          "asset_id": "M1"
        },
        {
          "id": "M2",
          "label": "用户 M2",
          "kind": "meter",
          "asset_id": "M2"
        },
        {
          "id": "M3",
          "label": "用户 M3",
          "kind": "meter",
          "asset_id": "M3"
        },
        {
          "id": "M4",
          "label": "用户 M4",
          "kind": "meter",
          "asset_id": "M4"
        }
      ],
      "edges": [
        {
          "id": "E0",
          "from": "T1",
          "to": "J1",
          "section": "首段馈线",
          "asset_id": "E0",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E1",
          "from": "J1",
          "to": "M1",
          "section": "M1 入户线",
          "asset_id": "E1",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E2",
          "from": "J1",
          "to": "J2",
          "section": "主线",
          "asset_id": "E2",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E3",
          "from": "J2",
          "to": "M2",
          "section": "M2 入户线",
          "asset_id": "E3",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E4",
          "from": "J2",
          "to": "M3",
          "section": "M3 入户线",
          "asset_id": "E4",
          "cable_id": "",
          "cabinet_id": ""
        },
        {
          "id": "E5",
          "from": "J2",
          "to": "M4",
          "section": "M4 入户线",
          "asset_id": "E5",
          "cable_id": "",
          "cabinet_id": ""
        }
      ]
    },
    "observations": [
      {
        "node_id": "T1",
        "state": "outage",
        "confidence": 0.99,
        "observed_at": 319
      },
      {
        "node_id": "M1",
        "state": "outage",
        "confidence": 0.99,
        "observed_at": 319
      },
      {
        "node_id": "M2",
        "state": "outage",
        "confidence": 0.98,
        "observed_at": 319
      },
      {
        "node_id": "M3",
        "state": "outage",
        "confidence": 0.99,
        "observed_at": 319
      },
      {
        "node_id": "M4",
        "state": "outage",
        "confidence": 0.97,
        "observed_at": 319
      }
    ],
    "analysis": {
      "analysis_time": 320,
      "used_observation_count": 5,
      "warnings": [],
      "candidates": [
        {
          "edge_id": "SOURCE",
          "fault_node_id": "T1",
          "section": "Transformer / feeder",
          "asset_id": "T1",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": 4.2519640609441955,
          "confidence": 0.9402355290804152,
          "affected_meter_ids": [
            "M1",
            "M2",
            "M3",
            "M4"
          ],
          "supporting_node_ids": [
            "T1",
            "M1",
            "M2",
            "M3",
            "M4"
          ],
          "contradicting_node_ids": [],
          "blind_node_ids": [],
          "topology_assumption_ids": [
            "E0",
            "E1",
            "E2",
            "E3",
            "E4",
            "E5"
          ]
        },
        {
          "edge_id": "E0",
          "fault_node_id": "J1",
          "section": "首段馈线",
          "asset_id": "E0",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": 1.4522103982902046,
          "confidence": 0.057189867670997846,
          "affected_meter_ids": [
            "M1",
            "M2",
            "M3",
            "M4"
          ],
          "supporting_node_ids": [
            "M1",
            "M2",
            "M3",
            "M4"
          ],
          "contradicting_node_ids": [
            "T1"
          ],
          "blind_node_ids": [],
          "topology_assumption_ids": [
            "E0"
          ]
        },
        {
          "edge_id": "E2",
          "fault_node_id": "J2",
          "section": "主线",
          "asset_id": "E2",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": -1.6573774251272277,
          "confidence": 0.002551774298790248,
          "affected_meter_ids": [
            "M2",
            "M3",
            "M4"
          ],
          "supporting_node_ids": [
            "M2",
            "M3",
            "M4"
          ],
          "contradicting_node_ids": [
            "T1",
            "M1"
          ],
          "blind_node_ids": [],
          "topology_assumption_ids": [
            "E0",
            "E2"
          ]
        },
        {
          "edge_id": "E1",
          "fault_node_id": "M1",
          "section": "M1 入户线",
          "asset_id": "E1",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": -7.736671177247934,
          "confidence": 5.843035548614163e-06,
          "affected_meter_ids": [
            "M1"
          ],
          "supporting_node_ids": [
            "M1"
          ],
          "contradicting_node_ids": [
            "T1",
            "M2",
            "M3",
            "M4"
          ],
          "blind_node_ids": [],
          "topology_assumption_ids": [
            "E0",
            "E1"
          ]
        },
        {
          "edge_id": "E4",
          "fault_node_id": "M3",
          "section": "M3 入户线",
          "asset_id": "E4",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": -7.736671177247934,
          "confidence": 5.843035548614163e-06,
          "affected_meter_ids": [
            "M3"
          ],
          "supporting_node_ids": [
            "M3"
          ],
          "contradicting_node_ids": [
            "T1",
            "M1",
            "M2",
            "M4"
          ],
          "blind_node_ids": [],
          "topology_assumption_ids": [
            "E0",
            "E2",
            "E4"
          ]
        },
        {
          "edge_id": "E3",
          "fault_node_id": "M2",
          "section": "M2 入户线",
          "asset_id": "E3",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": -7.7684868708100945,
          "confidence": 5.660061477797457e-06,
          "affected_meter_ids": [
            "M2"
          ],
          "supporting_node_ids": [
            "M2"
          ],
          "contradicting_node_ids": [
            "T1",
            "M1",
            "M3",
            "M4"
          ],
          "blind_node_ids": [],
          "topology_assumption_ids": [
            "E0",
            "E2",
            "E3"
          ]
        },
        {
          "edge_id": "E5",
          "fault_node_id": "M4",
          "section": "M4 入户线",
          "asset_id": "E5",
          "cable_id": "",
          "cabinet_id": "",
          "raw_score": -7.800302564372258,
          "confidence": 5.482817221614366e-06,
          "affected_meter_ids": [
            "M4"
          ],
          "supporting_node_ids": [
            "M4"
          ],
          "contradicting_node_ids": [
            "T1",
            "M1",
            "M2",
            "M3"
          ],
          "blind_node_ids": [],
          "topology_assumption_ids": [
            "E0",
            "E2",
            "E5"
          ]
        }
      ]
    }
  },
  {
    "id": "restore",
    "eyebrow": "抢修闭环",
    "name": "复电范围核验",
    "description": "E17 修复后两户恢复，M53 尚未回传，系统判定为部分完成而非全部成功。",
    "kind": "restore",
    "network": {
      "root": "T1",
      "nodes": [
        {
          "id": "T1",
          "label": "配变 T1",
          "kind": "source"
        },
        {
          "id": "J1",
          "label": "干线 A",
          "kind": "junction"
        },
        {
          "id": "J2",
          "label": "干线 B",
          "kind": "junction"
        },
        {
          "id": "J5",
          "label": "东支路",
          "kind": "junction"
        },
        {
          "id": "M11",
          "label": "用户 M11",
          "kind": "meter"
        },
        {
          "id": "M21",
          "label": "用户 M21",
          "kind": "meter"
        },
        {
          "id": "M51",
          "label": "用户 M51",
          "kind": "meter"
        },
        {
          "id": "M52",
          "label": "用户 M52",
          "kind": "meter"
        },
        {
          "id": "M53",
          "label": "用户 M53",
          "kind": "meter"
        }
      ],
      "edges": [
        {
          "id": "E00",
          "from": "T1",
          "to": "J1",
          "section": "首段馈线"
        },
        {
          "id": "E01",
          "from": "J1",
          "to": "M11",
          "section": "M11 入户线"
        },
        {
          "id": "E10",
          "from": "J1",
          "to": "J2",
          "section": "主线"
        },
        {
          "id": "E11",
          "from": "J2",
          "to": "M21",
          "section": "M21 入户线"
        },
        {
          "id": "E17",
          "from": "J2",
          "to": "J5",
          "section": "东侧电缆"
        },
        {
          "id": "E18",
          "from": "J5",
          "to": "M51",
          "section": "M51 入户线"
        },
        {
          "id": "E19",
          "from": "J5",
          "to": "M52",
          "section": "M52 入户线"
        },
        {
          "id": "E20",
          "from": "J5",
          "to": "M53",
          "section": "M53 入户线"
        }
      ]
    },
    "observations": [
      {
        "node_id": "M11",
        "state": "energized",
        "confidence": 0.98,
        "observed_at": 379
      },
      {
        "node_id": "M21",
        "state": "energized",
        "confidence": 0.98,
        "observed_at": 379
      },
      {
        "node_id": "M51",
        "state": "energized",
        "confidence": 0.99,
        "observed_at": 379
      },
      {
        "node_id": "M52",
        "state": "energized",
        "confidence": 0.98,
        "observed_at": 379
      },
      {
        "node_id": "M53",
        "state": "unknown",
        "confidence": 0.8,
        "observed_at": 360
      }
    ],
    "restoration": {
      "fault_edge_id": "E17",
      "status": "partial",
      "expected_affected_meter_ids": [
        "M51",
        "M52",
        "M53"
      ],
      "restored_meter_ids": [
        "M51",
        "M52"
      ],
      "still_out_meter_ids": [],
      "unknown_meter_ids": [
        "M53"
      ],
      "unexpected_outage_node_ids": []
    }
  }
];
