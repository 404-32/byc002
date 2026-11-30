///|
/// Object-level evidence boundary for one finding. The interval is inclusive;
/// an instantaneous snapshot has equal start and end times. Topology-assumption
/// IDs identify conclusions whose interpretation depends on the registered
/// upstream relation.
pub(all) struct EvidenceScope {
  measurement_source_id : String
  channel_ids : Array[String]
  affected_asset_ids : Array[String]
  start_time : Double
  end_time : Double
  topology_assumption_ids : Array[String]
}

///|
pub fn EvidenceScope::new(
  measurement_source_id : String,
  start_time : Double,
  end_time : Double,
  channel_ids? : Array[String],
  affected_asset_ids? : Array[String],
  topology_assumption_ids? : Array[String],
) -> EvidenceScope {
  {
    measurement_source_id,
    channel_ids: match channel_ids {
      Some(value) => value
      None => []
    },
    affected_asset_ids: match affected_asset_ids {
      Some(value) => value
      None => []
    },
    start_time,
    end_time,
    topology_assumption_ids: match topology_assumption_ids {
      Some(value) => value
      None => []
    },
  }
}
