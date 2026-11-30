var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC28internal7strconv9FloatInfo(param0, param1, param2) {
  this.mantissa_bits = param0;
  this.exponent_bits = param1;
  this.bias = param2;
}
function _M0DTPC14json4Json4Null() {}
_M0DTPC14json4Json4Null.prototype.$tag = 0;
var _M0DTPC14json4Json4Null__ = new _M0DTPC14json4Json4Null();
function _M0DTPC14json4Json4True() {}
_M0DTPC14json4Json4True.prototype.$tag = 1;
var _M0DTPC14json4Json4True__ = new _M0DTPC14json4Json4True();
function _M0DTPC14json4Json5False() {}
_M0DTPC14json4Json5False.prototype.$tag = 2;
var _M0DTPC14json4Json5False__ = new _M0DTPC14json4Json5False();
function _M0DTPC14json4Json6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json4Json6Number.prototype.$tag = 3;
function _M0DTPC14json4Json6String(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6String.prototype.$tag = 4;
function _M0DTPC14json4Json5Array(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json5Array.prototype.$tag = 5;
function _M0DTPC14json4Json6Object(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6Object.prototype.$tag = 6;
function _M0TP38404_2d3212griddiagnose5model17DiagnosticProfile(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this.version = param0;
  this.phase_present_ratio = param1;
  this.unbalance_warning_percent = param2;
  this.unbalance_critical_percent = param3;
  this.undervoltage_ratio = param4;
  this.overvoltage_ratio = param5;
  this.sag_ratio = param6;
  this.swell_ratio = param7;
  this.minimum_event_duration_sec = param8;
  this.stale_after_sec = param9;
  this.stuck_window_sec = param10;
}
function _M0TP38404_2d3212griddiagnose5model15InferencePolicy(param0, param1, param2, param3) {
  this.half_life_sec = param0;
  this.structural_prior = param1;
  this.outage_penalty = param2;
  this.powered_penalty = param3;
}
function _M0TP38404_2d3212griddiagnose8analysis18ArbitrationWeights(param0, param1, param2, param3) {
  this.supply_scale = param0;
  this.measurement_scale = param1;
  this.topology_scale = param2;
  this.model_scale = param3;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB4IterGUsRP38404_2d3212griddiagnose8analysis12PhaseReadingEE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGjE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB9ArrayViewGkE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGRP38404_2d3212griddiagnose5model11ObservationE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPB9ArrayViewGjE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP38404_2d3212griddiagnose5model9CandidateE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGdE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGbE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis16InspectionActionE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB3MapGsiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP38404_2d3212griddiagnose5model11ObservationE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP38404_2d3212griddiagnose8analysis12PhaseReadingE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORPB5EntryGsRP38404_2d3212griddiagnose5model11ObservationEE(param0) {
  this.val = param0;
}
function _M0TPB12MutArrayViewGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB12MutArrayViewGdE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function _M0TPB12MutArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error55404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eParse(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error55404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eParse.prototype.$tag = 9;
function _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput.prototype.$tag = 8;
function _M0DTPC15error5Error58404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eTopology(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error58404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eTopology.prototype.$tag = 7;
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 6;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar.prototype.$tag = 5;
function _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof() {}
_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof.prototype.$tag = 4;
var _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__ = new _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof();
function _M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber.prototype.$tag = 3;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape.prototype.$tag = 2;
function _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey.prototype.$tag = 1;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded() {}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv6Number(param0, param1, param2, param3) {
  this.exponent = param0;
  this.mantissa = param1;
  this.negative = param2;
  this.many_digits = param3;
}
function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $i64_clz(a) {
  a = BigInt.asUintN(64, a);
  if (a === 0n) return 64;
  const hi = Number(a >> 32n);
  if (hi !== 0) {
    return Math.clz32(hi);
  }
  return 32 + Math.clz32(Number(a & 0xffffffffn));
}
function _M0TPC28internal7strconv12EiselProduct(param0, param1) {
  this.lo = param0;
  this.hi = param1;
}
function _M0TPC28internal7strconv7Decimal(param0, param1, param2, param3, param4, param5) {
  this.digits = param0;
  this.digits_num = param1;
  this.decimal_point = param2;
  this.negative = param3;
  this.truncated = param4;
  this.overflowed = param5;
}
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0TPC14json8Position(param0, param1) {
  this.line = param0;
  this.column = param1;
}
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64(a) {
  return Number(BigInt.asIntN(64, a));
}
function _M0TPC14json11LexedNumber(param0, param1) {
  this.repr = param0;
  this.value = param1;
}
function _M0TPC14json14JsonNumberScan(param0, param1, param2, param3, param4) {
  this.negative = param0;
  this.is_integer = param1;
  this.mantissa = param2;
  this.exponent = param3;
  this.many_digits = param4;
}
function _M0TPC14json12ParseContext(param0, param1, param2, param3, param4) {
  this.offset = param0;
  this.input = param1;
  this.end_offset = param2;
  this.reject_duplicate_keys = param3;
  this.preserve_number_repr = param4;
}
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRPC14json4JsonE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json11ParserStack9Outermost() {}
_M0DTPC14json11ParserStack9Outermost.prototype.$tag = 0;
var _M0DTPC14json11ParserStack9Outermost__ = new _M0DTPC14json11ParserStack9Outermost();
function _M0DTPC14json11ParserStack11InsideArray(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json11ParserStack11InsideArray.prototype.$tag = 1;
function _M0DTPC14json11ParserStack12InsideObject(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTPC14json11ParserStack12InsideObject.prototype.$tag = 2;
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPC14json10WriteFrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json10WriteFrame5Array(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame5Array.prototype.$tag = 0;
function _M0DTPC14json10WriteFrame6Object(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame6Object.prototype.$tag = 1;
var _M0FPC28encoding4utf816encode__utf8__js = (() => {
   const encoder = new TextEncoder();
   return function(src, start, len, bom) {
     const end = start + len;
     const encoded = encoder.encode(src.slice(start, end));
     if (!bom) {
       return encoded;
     }
     const result = new Uint8Array(encoded.length + 3);
     result[0] = 0xEF;
     result[1] = 0xBB;
     result[2] = 0xBF;
     result.set(encoded, 3);
     return result;
   };
 })();
function _M0TP38404_2d3212griddiagnose5model4Node(param0, param1, param2, param3, param4, param5) {
  this.id = param0;
  this.label = param1;
  this.kind = param2;
  this.asset_id = param3;
  this.longitude = param4;
  this.latitude = param5;
}
function _M0TP38404_2d3212griddiagnose5model4Edge(param0, param1, param2, param3, param4, param5, param6) {
  this.id = param0;
  this.from_id = param1;
  this.to_id = param2;
  this.section = param3;
  this.asset_id = param4;
  this.cable_id = param5;
  this.cabinet_id = param6;
}
function _M0TP38404_2d3212griddiagnose5model7Network(param0, param1, param2) {
  this.root_id = param0;
  this.nodes = param1;
  this.edges = param2;
}
function _M0TP38404_2d3212griddiagnose5model11Observation(param0, param1, param2, param3) {
  this.node_id = param0;
  this.state = param1;
  this.confidence = param2;
  this.observed_at = param3;
}
function _M0TP311moonbitlang1x6crypto6SHA256(param0, param1, param2, param3) {
  this.reg = param0;
  this.len = param1;
  this.buf = param2;
  this.buf_index = param3;
}
function _M0TP38404_2d3212griddiagnose8analysis18TopologyAssessment(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.status = param0;
  this.node_count = param1;
  this.edge_count = param2;
  this.connected_components = param3;
  this.cycle_rank = param4;
  this.unknown_edge_ids = param5;
  this.isolated_node_ids = param6;
  this.warnings = param7;
}
function _M0DTP38404_2d3212griddiagnose8analysis13TopologyError12EmptyNetwork() {}
_M0DTP38404_2d3212griddiagnose8analysis13TopologyError12EmptyNetwork.prototype.$tag = 0;
var _M0DTP38404_2d3212griddiagnose8analysis13TopologyError12EmptyNetwork__ = new _M0DTP38404_2d3212griddiagnose8analysis13TopologyError12EmptyNetwork();
function _M0DTP38404_2d3212griddiagnose8analysis13TopologyError12RootNotFound(param0) {
  this._0 = param0;
}
_M0DTP38404_2d3212griddiagnose8analysis13TopologyError12RootNotFound.prototype.$tag = 1;
function _M0DTP38404_2d3212griddiagnose8analysis13TopologyError15DuplicateNodeId(param0) {
  this._0 = param0;
}
_M0DTP38404_2d3212griddiagnose8analysis13TopologyError15DuplicateNodeId.prototype.$tag = 2;
function _M0DTP38404_2d3212griddiagnose8analysis13TopologyError15DuplicateEdgeId(param0) {
  this._0 = param0;
}
_M0DTP38404_2d3212griddiagnose8analysis13TopologyError15DuplicateEdgeId.prototype.$tag = 3;
function _M0DTP38404_2d3212griddiagnose8analysis13TopologyError15UnknownEndpoint(param0) {
  this._0 = param0;
}
_M0DTP38404_2d3212griddiagnose8analysis13TopologyError15UnknownEndpoint.prototype.$tag = 4;
function _M0DTP38404_2d3212griddiagnose8analysis13TopologyError9NotRadial() {}
_M0DTP38404_2d3212griddiagnose8analysis13TopologyError9NotRadial.prototype.$tag = 5;
var _M0DTP38404_2d3212griddiagnose8analysis13TopologyError9NotRadial__ = new _M0DTP38404_2d3212griddiagnose8analysis13TopologyError9NotRadial();
function _M0DTP38404_2d3212griddiagnose8analysis13TopologyError12Disconnected(param0) {
  this._0 = param0;
}
_M0DTP38404_2d3212griddiagnose8analysis13TopologyError12Disconnected.prototype.$tag = 6;
function _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis4TreeRP38404_2d3212griddiagnose8analysis13TopologyErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis4TreeRP38404_2d3212griddiagnose8analysis13TopologyErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis4TreeRP38404_2d3212griddiagnose8analysis13TopologyErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis4TreeRP38404_2d3212griddiagnose8analysis13TopologyErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGUsiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRPB5ArrayGUiiEEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGUiiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPB5ArrayGiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP38404_2d3212griddiagnose8analysis4Tree(param0, param1, param2, param3, param4) {
  this.root = param0;
  this.order = param1;
  this.parent = param2;
  this.parent_edge = param3;
  this.children = param4;
}
function _M0TP38404_2d3212griddiagnose8analysis14TelemetryPoint(param0, param1) {
  this.timestamp = param0;
  this.value = param1;
}
function _M0TP38404_2d3212griddiagnose8analysis15TelemetrySeries(param0, param1, param2, param3, param4) {
  this.node_id = param0;
  this.source_id = param1;
  this.channel_id = param2;
  this.asset_id = param3;
  this.samples = param4;
}
function _M0TP38404_2d3212griddiagnose8analysis23TopologyLinkObservation(param0, param1, param2) {
  this.node_id = param0;
  this.declared_parent_id = param1;
  this.observed_parent_id = param2;
}
function _M0DTPB6ResultGuRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGuRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGuRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGuRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE2Ok.prototype.$tag = 1;
function _M0DTP38404_2d3212griddiagnose8analysis19DiagnosticCancelled9Cancelled(param0) {
  this._0 = param0;
}
_M0DTP38404_2d3212griddiagnose8analysis19DiagnosticCancelled9Cancelled.prototype.$tag = 0;
function _M0TP38404_2d3212griddiagnose8analysis17DiagnosticControl(param0, param1) {
  this.should_cancel_fn = param0;
  this.on_stage_fn = param1;
}
function _M0TP38404_2d3212griddiagnose8analysis13EvidenceScope(param0, param1, param2, param3, param4, param5) {
  this.measurement_source_id = param0;
  this.channel_ids = param1;
  this.affected_asset_ids = param2;
  this.start_time = param3;
  this.end_time = param4;
  this.topology_assumption_ids = param5;
}
function _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis16TelemetryFindingE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP38404_2d3212griddiagnose8analysis22DiagnosticItemProgress(param0, param1, param2, param3) {
  this.phase = param0;
  this.current_object_id = param1;
  this.processed_items = param2;
  this.total_items = param3;
}
function _M0TP38404_2d3212griddiagnose8analysis15TelemetryReport(param0, param1) {
  this.findings = param0;
  this.warnings = param1;
}
function _M0TP38404_2d3212griddiagnose8analysis16TelemetryFinding(param0, param1, param2, param3, param4, param5) {
  this.node_id = param0;
  this.kind = param1;
  this.severity = param2;
  this.summary = param3;
  this.metric = param4;
  this.scope = param5;
}
function _M0TP38404_2d3212griddiagnose8analysis12VoltagePoint(param0, param1) {
  this.timestamp = param0;
  this.voltage = param1;
}
function _M0TP38404_2d3212griddiagnose8analysis13VoltageSeries(param0, param1, param2, param3, param4) {
  this.node_id = param0;
  this.source_id = param1;
  this.phase = param2;
  this.nominal_voltage = param3;
  this.samples = param4;
}
function _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis17PowerQualityEventE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP38404_2d3212griddiagnose8analysis18PowerQualityReport(param0, param1) {
  this.events = param0;
  this.warnings = param1;
}
function _M0TP38404_2d3212griddiagnose8analysis17PowerQualityEvent(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
  this.node_id = param0;
  this.source_id = param1;
  this.phase = param2;
  this.kind = param3;
  this.severity = param4;
  this.start_time = param5;
  this.end_time = param6;
  this.duration_sec = param7;
  this.extreme_voltage = param8;
  this.deviation_percent = param9;
  this.minimum_voltage = param10;
  this.maximum_voltage = param11;
  this.variation_percent = param12;
  this.scope = param13;
}
function _M0TP38404_2d3212griddiagnose8analysis12PhaseReading(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this.node_id = param0;
  this.source_id = param1;
  this.asset_id = param2;
  this.timestamp = param3;
  this.a_voltage = param4;
  this.b_voltage = param5;
  this.c_voltage = param6;
  this.a_current = param7;
  this.b_current = param8;
  this.c_current = param9;
}
function _M0TPB9ArrayViewGUsRP38404_2d3212griddiagnose8analysis12PhaseReadingEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis12PhaseFindingE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP38404_2d3212griddiagnose8analysis11PhaseReport(param0, param1) {
  this.findings = param0;
  this.warnings = param1;
}
function _M0TP38404_2d3212griddiagnose8analysis12PhaseFinding(param0, param1, param2, param3, param4, param5, param6) {
  this.node_id = param0;
  this.kind = param1;
  this.severity = param2;
  this.metric = param3;
  this.affected_phases = param4;
  this.summary = param5;
  this.scope = param6;
}
function _M0TP38404_2d3212griddiagnose8analysis21CandidateRelationship(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.left_edge_id = param0;
  this.right_edge_id = param1;
  this.shared_affected_meter_ids = param2;
  this.left_only_affected_meter_ids = param3;
  this.right_only_affected_meter_ids = param4;
  this.shared_topology_assumption_ids = param5;
  this.left_only_topology_assumption_ids = param6;
  this.right_only_topology_assumption_ids = param7;
}
function _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis21CandidateRelationshipE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsRP38404_2d3212griddiagnose5model11ObservationEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP38404_2d3212griddiagnose8analysis13CandidatePlan(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.edge_id = param0;
  this.fault_node_id = param1;
  this.section = param2;
  this.asset_id = param3;
  this.cable_id = param4;
  this.cabinet_id = param5;
  this.mask = param6;
  this.affected_meters = param7;
  this.topology_assumption_ids = param8;
}
function _M0TP38404_2d3212griddiagnose5model9Candidate(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this.edge_id = param0;
  this.fault_node_id = param1;
  this.section = param2;
  this.asset_id = param3;
  this.cable_id = param4;
  this.cabinet_id = param5;
  this.raw_score = param6;
  this.confidence = param7;
  this.affected_meter_ids = param8;
  this.supporting_node_ids = param9;
  this.contradicting_node_ids = param10;
  this.blind_node_ids = param11;
  this.topology_assumption_ids = param12;
}
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model15InferenceResultRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model15InferenceResultRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model15InferenceResultRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model15InferenceResultRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGUdisEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP38404_2d3212griddiagnose5model15InferenceResult(param0, param1, param2, param3) {
  this.analysis_time = param0;
  this.candidates = param1;
  this.used_observation_count = param2;
  this.warnings = param3;
}
function _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis15FaultHypothesisE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP38404_2d3212griddiagnose8analysis15FaultHypothesis(param0, param1, param2) {
  this.rank = param0;
  this.candidate = param1;
  this.newly_explained_meter_ids = param2;
}
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis16MultiFaultReportRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis16MultiFaultReportRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis16MultiFaultReportRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis16MultiFaultReportRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0TP38404_2d3212griddiagnose8analysis16MultiFaultReport(param0, param1, param2, param3, param4) {
  this.faults = param0;
  this.residual_outage_meter_ids = param1;
  this.iterations = param2;
  this.warnings = param3;
  this.candidate_relationships = param4;
}
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis15DiagnosticInputRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis15DiagnosticInputRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis15DiagnosticInputRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis15DiagnosticInputRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0TP38404_2d3212griddiagnose8analysis15DiagnosticInput(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.analysis_time = param0;
  this.network = param1;
  this.outage_observations = param2;
  this.phase_readings = param3;
  this.voltage_series = param4;
  this.telemetry_series = param5;
  this.topology_links = param6;
  this.unknown_topology_edge_ids = param7;
}
function _M0TP38404_2d3212griddiagnose8analysis20EvidenceContribution(param0, param1, param2, param3) {
  this.cause_class = param0;
  this.feature = param1;
  this.weight = param2;
  this.detail = param3;
}
function _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis20EvidenceContributionE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis13VoltageSeriesE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis15CauseHypothesisE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP38404_2d3212griddiagnose8analysis15CauseHypothesis(param0, param1, param2, param3, param4, param5, param6) {
  this.class = param0;
  this.raw_score = param1;
  this.confidence = param2;
  this.subject_ids = param3;
  this.supporting_models = param4;
  this.evidence = param5;
  this.recommended_action = param6;
}
function _M0TP38404_2d3212griddiagnose8analysis17CausalArbitration(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.primary_class = param0;
  this.overall_confidence = param1;
  this.decision_margin = param2;
  this.causes = param3;
  this.contributions = param4;
  this.conflicts = param5;
  this.independent_evidence_sources = param6;
  this.undetermined_reasons = param7;
}
function _M0TP38404_2d3212griddiagnose8analysis16InspectionAction(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this.rank = param0;
  this.priority = param1;
  this.kind = param2;
  this.target_ids = param3;
  this.target_channel_ids = param4;
  this.rationale = param5;
  this.expected_information_gain = param6;
  this.estimated_minutes = param7;
  this.affected_customer_count = param8;
  this.decision_value = param9;
}
function $compare_float(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPB9ArrayViewGRP38404_2d3212griddiagnose8analysis16InspectionActionE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP38404_2d3212griddiagnose8analysis20DiagnosticActionPlan(param0, param1) {
  this.actions = param0;
  this.summary = param1;
}
function _M0TP38404_2d3212griddiagnose8analysis18DiagnosticProgress(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
  this.phase = param0;
  this.current_model = param1;
  this.current_object_id = param2;
  this.completed_steps = param3;
  this.total_steps = param4;
  this.processed_nodes = param5;
  this.total_nodes = param6;
  this.processed_observations = param7;
  this.total_observations = param8;
  this.processed_samples = param9;
  this.total_samples = param10;
  this.remaining_steps = param11;
}
function _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16DiagnosticReportRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16DiagnosticReportRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16DiagnosticReportRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16DiagnosticReportRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16MultiFaultReportRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16MultiFaultReportRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16MultiFaultReportRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16MultiFaultReportRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0TP38404_2d3212griddiagnose8analysis20DiagnosticProvenance(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this.contract_version = param0;
  this.input_schema = param1;
  this.engine_version = param2;
  this.multi_fault_strategy = param3;
  this.input_limit_bytes = param4;
  this.input_sha256 = param5;
  this.config_sha256 = param6;
  this.profile_version = param7;
  this.profile_sha256 = param8;
  this.weights_sha256 = param9;
  this.trace_id = param10;
}
function _M0TP38404_2d3212griddiagnose8analysis16DiagnosticReport(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this.version = param0;
  this.analysis_time = param1;
  this.topology = param2;
  this.outage = param3;
  this.phase = param4;
  this.power_quality = param5;
  this.telemetry = param6;
  this.arbitration = param7;
  this.warnings = param8;
  this.critical_count = param9;
  this.warning_count = param10;
  this.provenance = param11;
  this.action_plan = param12;
}
function _M0DTPC16result6ResultGRPB3MapGsRPC14json4JsonERP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB3MapGsRPC14json4JsonERP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB3MapGsRPC14json4JsonERP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB3MapGsRPC14json4JsonERP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPC14json4JsonRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC14json4JsonRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGOsRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOsRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOsRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOsRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGOdRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOdRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOdRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOdRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model8NodeKindRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model8NodeKindRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model8NodeKindRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model8NodeKindRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model4NodeRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model4NodeRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model4NodeRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model4NodeRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model4EdgeRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model4EdgeRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model4EdgeRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model4EdgeRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model10PowerStateRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model10PowerStateRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model10PowerStateRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model10PowerStateRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model11ObservationRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model11ObservationRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model11ObservationRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model11ObservationRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP38404_2d3212griddiagnose5model4NodeE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP38404_2d3212griddiagnose5model4EdgeE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model7NetworkRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model7NetworkRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model7NetworkRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model7NetworkRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis12VoltagePointRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis12VoltagePointRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis12VoltagePointRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis12VoltagePointRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis12VoltagePointE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis13VoltageSeriesRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis13VoltageSeriesRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis13VoltageSeriesRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis13VoltageSeriesRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis14TelemetryPointRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis14TelemetryPointRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis14TelemetryPointRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis14TelemetryPointRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis14TelemetryPointE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis15TelemetrySeriesRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis15TelemetrySeriesRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis15TelemetrySeriesRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis15TelemetrySeriesRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis12PhaseReadingRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis12PhaseReadingRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis12PhaseReadingRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis12PhaseReadingRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis23TopologyLinkObservationRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis23TopologyLinkObservationRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis23TopologyLinkObservationRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis23TopologyLinkObservationRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis15TelemetrySeriesE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis23TopologyLinkObservationE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGsE, method_1: _M0IPC16string6StringPB4Show10to__string };
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGiE, method_1: _M0IPC13int3IntPB4Show10to__string };
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPB4Iter4nextN6constrS916GUsRP38404_2d3212griddiagnose8analysis12PhaseReadingEE = 0;
var _M0MPB4Iter4nextN6constrS917GUsRP38404_2d3212griddiagnose8analysis12PhaseReadingEE = 0;
var _M0MPB4Iter4nextN6constrS932GjE = 0;
var _M0MPB4Iter4nextN6constrS933GjE = 0;
var _M0MPB4Iter4nextN6constrS940GcE = 0;
var _M0MPB4Iter4nextN6constrS941GcE = 0;
var _M0MPB4Iter4IterN6constrS966GUsRP38404_2d3212griddiagnose8analysis12PhaseReadingEE = 0;
var _M0MPB4Iter4IterN6constrS978GjE = 0;
var _M0MPB4Iter4IterN6constrS984GcE = 0;
var _M0FPC16double14not__a__number = $i64_reinterpret_f64(9221120237041090561n);
var _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
var _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
var _M0FPC28internal7strconv15range__err__str = "value out of range";
var _M0FPC28internal7strconv16syntax__err__str = "invalid syntax";
var _M0FPC28internal7strconv17min__19digit__int = 1000000000000000000n;
var _M0FPC28internal7strconv27eisel__lemire__pow10__table = [18054884314459144840n, 1671618768450675795n, 11284302696536965525n, 1044761730281672372n, 14105378370671206906n, 5917638181279478369n, 17631722963339008632n, 16620419763454123769n, 11019826852086880395n, 10387762352158827356n, 13774783565108600494n, 8373016921771146291n, 17218479456385750618n, 1242899115359157055n, 10761549660241094136n, 5388497965526861063n, 13451937075301367670n, 6735622456908576329n, 16814921344126709587n, 17642900107990496220n, 10509325840079193492n, 8720969558280366185n, 13136657300098991865n, 10901211947850457732n, 16420821625123739831n, 18238200953240460069n, 10263013515702337394n, 18316404623416369399n, 12828766894627921743n, 13672133742415685941n, 16035958618284902179n, 12478481159592219522n, 10022474136428063862n, 5493207715531443249n, 12528092670535079827n, 16089881681269079869n, 15660115838168849784n, 15500666083158961933n, 9787572398855531115n, 9687916301974351208n, 12234465498569413894n, 7498209359040551106n, 15293081873211767368n, 149389661945913074n, 9558176170757354605n, 93368538716195671n, 11947720213446693256n, 4728396691822632493n, 14934650266808366570n, 5910495864778290617n, 9334156416755229106n, 8305745933913819539n, 11667695520944036383n, 1158810380537498616n, 14584619401180045478n, 15283571030954036982n, 18230774251475056848n, 9881091751837770420n, 11394233907171910530n, 6175682344898606512n, 14242792383964888162n, 16942974967978033949n, 17803490479956110203n, 11955346673117766628n, 11127181549972568877n, 5166248661484910190n, 13908976937465711096n, 11069496845283525642n, 17386221171832138870n, 13836871056604407053n, 10866388232395086794n, 4036358391950366504n, 13582985290493858492n, 14268820026792733938n, 16978731613117323115n, 17836025033490917422n, 10611707258198326947n, 8841672636718129437n, 13264634072747908684n, 6440404777470273892n, 16580792590934885855n, 8050505971837842365n, 10362995369334303659n, 11949095260039733334n, 12953744211667879574n, 10324683056622278764n, 16192180264584849468n, 3682481783923072647n, 10120112665365530917n, 11524923151806696212n, 12650140831706913647n, 571095884476206553n, 15812676039633642058n, 14548927910877421904n, 9882922524771026286n, 13704765962725776594n, 12353653155963782858n, 7907585416552444934n, 15442066444954728573n, 661109733835780360n, 9651291528096705358n, 2719036592861056677n, 12064114410120881697n, 12622167777931096654n, 15080143012651102122n, 1942651667131707105n, 9425089382906938826n, 5825843310384704845n, 11781361728633673532n, 16505676174835656864n, 14726702160792091916n, 2185351144835019464n, 18408377700990114895n, 2731688931043774330n, 11505236063118821809n, 8624834609543440812n, 14381545078898527261n, 15392729280356688919n, 17976931348623159077n, 5405853545163697437n, 11235582092889474423n, 5684501474941004850n, 14044477616111843029n, 2493940825248868159n, 17555597020139803786n, 7729112049988473103n, 10972248137587377366n, 9442381049670183593n, 13715310171984221708n, 2579604275232953683n, 17144137714980277135n, 3224505344041192104n, 10715086071862673209n, 8932844867666826921n, 13393857589828341511n, 15777742103010921555n, 16742321987285426889n, 15110491610336264040n, 10463951242053391806n, 2526528228819083169n, 13079939052566739757n, 12381532322878629770n, 16349923815708424697n, 1641857348316123500n, 10218702384817765435n, 12555375888766046947n, 12773377981022206794n, 11082533842530170780n, 15966722476277758493n, 4629795266307937667n, 9979201547673599058n, 5199465050656154994n, 12474001934591998822n, 15722703350174969551n, 15592502418239998528n, 10430007150863936130n, 9745314011399999080n, 6518754469289960081n, 12181642514249998850n, 8148443086612450102n, 15227053142812498563n, 962181821410786819n, 9516908214257811601n, 16742264702877599426n, 11896135267822264502n, 7092772823314835570n, 14870169084777830627n, 18089338065998320271n, 9293855677986144142n, 8999993282035256217n, 11617319597482680178n, 2026619565689294464n, 14521649496853350222n, 11756646493966393888n, 18152061871066687778n, 5472436080603216552n, 11345038669416679861n, 8031958568804398249n, 14181298336770849826n, 14651634229432885715n, 17726622920963562283n, 9091170749936331336n, 11079139325602226427n, 3376138709496513133n, 13848924157002783033n, 18055231442152805128n, 17311155196253478792n, 8733981247408842698n, 10819471997658424245n, 5458738279630526686n, 13524339997073030306n, 11435108867965546262n, 16905424996341287883n, 5070514048102157020n, 10565890622713304927n, 863228270850154185n, 13207363278391631158n, 14914093393844856443n, 16509204097989538948n, 9419244705451294746n, 10318252561243461842n, 15110399977761835024n, 12897815701554327303n, 9664627935347517973n, 16122269626942909129n, 7469098900757009562n, 10076418516839318205n, 16197401859041600736n, 12595523146049147757n, 6411694268519837208n, 15744403932561434696n, 12626303854077184414n, 9840252457850896685n, 7891439908798240259n, 12300315572313620856n, 14475985904425188227n, 15375394465392026070n, 18094982380531485284n, 9609621540870016294n, 6697677969404790399n, 12012026926087520367n, 17595469498610763806n, 15015033657609400459n, 17382650854836066854n, 9384396036005875287n, 8558313775058847832n, 11730495045007344109n, 6086206200396171886n, 14663118806259180136n, 12219443768922602761n, 18328898507823975170n, 15274304711153253452n, 11455561567389984481n, 14158126462898171311n, 14319451959237480602n, 3862600023340550427n, 17899314949046850752n, 14051622066030463842n, 11187071843154281720n, 8782263791269039901n, 13983839803942852150n, 10977829739086299876n, 17479799754928565188n, 4498915137003099037n, 10924874846830353242n, 12035193997481712706n, 13656093558537941553n, 5820620459997365075n, 17070116948172426941n, 11887461593424094248n, 10668823092607766838n, 9735506505103752857n, 13336028865759708548n, 2946011094524915263n, 16670036082199635685n, 3682513868156144079n, 10418772551374772303n, 4607414176811284001n, 13023465689218465379n, 1147581702586717097n, 16279332111523081723n, 15269535183515560084n, 10174582569701926077n, 7237616480483531100n, 12718228212127407596n, 13658706619031801779n, 15897785265159259495n, 17073383273789752224n, 9936115790724537184n, 17588393573759676996n, 12420144738405671481n, 3538747893490044629n, 15525180923007089351n, 9035120885289943691n, 9703238076879430844n, 12564479580947296663n, 12129047596099288555n, 15705599476184120828n, 15161309495124110694n, 15020313326802763131n, 9475818434452569184n, 4776009810824339053n, 11844773043065711480n, 5970012263530423816n, 14805966303832139350n, 7462515329413029771n, 9253728939895087094n, 52386062455755702n, 11567161174868858867n, 9288854614924470436n, 14458951468586073584n, 6999382250228200141n, 18073689335732591980n, 8749227812785250177n, 11296055834832869987n, 14691639419845557168n, 14120069793541087484n, 13752863256379558556n, 17650087241926359355n, 17191079070474448196n, 11031304526203974597n, 8438581409832836170n, 13789130657754968246n, 15159912780718433117n, 17236413322193710308n, 9726518939043265588n, 10772758326371068942n, 15302446373756816800n, 13465947907963836178n, 9904685930341245193n, 16832434884954795223n, 3157485376071780683n, 10520271803096747014n, 8890957387685944783n, 13150339753870933768n, 1890324697752655170n, 16437924692338667210n, 2362905872190818963n, 10273702932711667006n, 6088502188546649756n, 12842128665889583757n, 16833999772538088003n, 16052660832361979697n, 7207441660390446292n, 10032913020226237310n, 16033866083812498692n, 12541141275282796638n, 10818960567910847557n, 15676426594103495798n, 4300328673033783639n, 9797766621314684873n, 16522763475928278486n, 12247208276643356092n, 6818396289628184396n, 15309010345804195115n, 8522995362035230495n, 9568131466127621947n, 3021029092058325107n, 11960164332659527433n, 17611344420355070096n, 14950205415824409292n, 8179122470161673908n, 9343878384890255807n, 14335323580705822000n, 11679847981112819759n, 13307468457454889596n, 14599809976391024699n, 12022649553391224092n, 18249762470488780874n, 10416625923311642211n, 11406101544055488046n, 11122077220497164286n, 14257626930069360058n, 4679224488766679549n, 17822033662586700072n, 15072402647813125244n, 11138771039116687545n, 9420251654883203278n, 13923463798895859431n, 16387000587031392001n, 17404329748619824289n, 15872064715361852097n, 10877706092887390181n, 3002511419460075705n, 13597132616109237726n, 8364825292752482535n, 16996415770136547158n, 1232659579085827361n, 10622759856335341973n, 14605470292210805812n, 13278449820419177467n, 4421779809981343554n, 16598062275523971834n, 915538744049291538n, 10373788922202482396n, 5183897733458195115n, 12967236152753102995n, 6479872166822743894n, 16209045190941378744n, 3488154190101041964n, 10130653244338361715n, 2180096368813151227n, 12663316555422952143n, 16560178516298602746n, 15829145694278690179n, 16088537126945865529n, 9893216058924181362n, 7749492695127472003n, 12366520073655226703n, 463493832054564196n, 15458150092069033378n, 14414425345350368957n, 9661343807543145861n, 13620701859271368502n, 12076679759428932327n, 3190819268807046916n, 15095849699286165408n, 17823582141290972357n, 9434906062053853380n, 11139738838306857723n, 11793632577567316725n, 13924673547883572154n, 14742040721959145907n, 3570783879572301480n, 18427550902448932383n, 18298537904747540562n, 11517219314030582739n, 18354115218108294707n, 14396524142538228424n, 18330958004207980480n, 17995655178172785531n, 4466953431550423984n, 11247284486357990957n, 486002885505321038n, 14059105607947488696n, 5219189625309039202n, 17573882009934360870n, 6523987031636299002n, 10983676256208975543n, 17912549950054850588n, 13729595320261219429n, 17779001419141175331n, 17161994150326524287n, 8388693718644305452n, 10726246343954077679n, 12160462601793772764n, 13407807929942597099n, 10588892233814828051n, 16759759912428246374n, 8624429273841147159n, 10474849945267653984n, 778582277723329070n, 13093562431584567480n, 973227847154161338n, 16366953039480709350n, 1216534808942701673n, 10229345649675443343n, 14595392310871352257n, 12786682062094304179n, 13632554370161802418n, 15983352577617880224n, 12429006944274865118n, 9989595361011175140n, 7768129340171790699n, 12486994201263968925n, 9710161675214738374n, 15608742751579961156n, 16749388112445810871n, 9755464219737475723n, 1244995533423855986n, 12194330274671844653n, 15391302472061983695n, 15242912843339805817n, 5404070034795315907n, 9526820527087378635n, 14906758817815542202n, 11908525658859223294n, 14021762503842039848n, 14885657073574029118n, 8303831092947774002n, 9303535670983768199n, 578208414664970847n, 11629419588729710248n, 14557818573613377271n, 14536774485912137810n, 18197273217016721589n, 18170968107390172263n, 13523219484416126178n, 11356855067118857664n, 15369541205401160717n, 14196068833898572081n, 765182433041899281n, 17745086042373215101n, 5568164059729762005n, 11090678776483259438n, 5785945546544795205n, 13863348470604074297n, 16455803970035769814n, 17329185588255092872n, 6734696907262548556n, 10830740992659433045n, 4209185567039092847n, 13538426240824291306n, 9873167977226253963n, 16923032801030364133n, 3118087934678041646n, 10576895500643977583n, 4254647968387469981n, 13221119375804971979n, 706623942056949572n, 16526399219756214973n, 14718337982853350677n, 10328999512347634358n, 11504804248497038125n, 12911249390434542948n, 5157633273766521849n, 16139061738043178685n, 6447041592208152311n, 10086913586276986678n, 6335244004343789146n, 12608641982846233347n, 17142427042284512241n, 15760802478557791684n, 16816347784428252397n, 9850501549098619803n, 1286845328412881940n, 12313126936373274753n, 15443614715798266137n, 15391408670466593442n, 5469460339465668959n, 9619630419041620901n, 8030098730593431003n, 12024538023802026126n, 14649309431669176658n, 15030672529752532658n, 9088264752731695015n, 9394170331095332911n, 10291851488884697288n, 11742712913869166139n, 8253128342678483706n, 14678391142336457674n, 5704724409920716729n, 18347988927920572092n, 16354277549255671720n, 11467493079950357558n, 998051431430019017n, 14334366349937946947n, 10470936326142299579n, 17917957937422433684n, 8476984389250486570n, 11198723710889021052n, 14521487280136329914n, 13998404638611276315n, 18151859100170412392n, 17498005798264095394n, 18078137856785627587n, 10936253623915059621n, 15910522178918405146n, 13670317029893824527n, 6053094668365842720n, 17087896287367280659n, 2954682317029915496n, 10679935179604550411n, 17987577512639554849n, 13349918974505688014n, 17872785872372055657n, 16687398718132110018n, 13117610303610293764n, 10429624198832568761n, 12810192458183821506n, 13037030248540710952n, 2177682517447613171n, 16296287810675888690n, 2722103146809516464n, 10185179881672430431n, 6313000485183335694n, 12731474852090538039n, 3279564588051781713n, 15914343565113172548n, 17934513790346890853n, 9946464728195732843n, 1985699082112030975n, 12433080910244666053n, 16317181907922202431n, 15541351137805832567n, 6561419329620589327n, 9713344461128645354n, 11018416108653950185n, 12141680576410806693n, 4549648098962661924n, 15177100720513508366n, 10298746142130715309n, 9485687950320942729n, 1825030320404309164n, 11857109937901178411n, 6892973918932774359n, 14821387422376473014n, 4004531380238580045n, 9263367138985295633n, 16337890167931276240n, 11579208923731619542n, 6587304654631931588n, 14474011154664524427n, 17457502855144690293n, 18092513943330655534n, 17210192550503474962n, 11307821214581659709n, 6144684325637283947n, 14134776518227074636n, 12292541425473992838n, 17668470647783843295n, 15365676781842491048n, 11042794154864902059n, 16521077016292638761n, 13803492693581127574n, 16039660251938410547n, 17254365866976409468n, 10826203278068237376n, 10783978666860255917n, 15989749085647424168n, 13479973333575319897n, 6152128301777116498n, 16849966666969149871n, 12301846395648783526n, 10531229166855718669n, 14606183024921571560n, 13164036458569648337n, 4422670725869800738n, 16455045573212060421n, 10140024425764638826n, 10284403483257537763n, 8643358275316593218n, 12855504354071922204n, 6192511825718353619n, 16069380442589902755n, 7740639782147942024n, 10043362776618689222n, 2532056854628769813n, 12554203470773361527n, 12388443105140738074n, 15692754338466701909n, 10873867862998534689n, 9807971461541688693n, 9102010423587778132n, 12259964326927110866n, 15989199047912110569n, 15324955408658888583n, 10763126773035362404n, 9578097130411805364n, 13644483260788183358n, 11972621413014756705n, 17055604075985229198n, 14965776766268445882n, 7484447039699372786n, 9353610478917778676n, 9289465418239495895n, 11692013098647223345n, 11611831772799369869n, 14615016373309029182n, 679731660717048624n, 18268770466636286477n, 10073036612751086588n, 11417981541647679048n, 8601490892183123069n, 14272476927059598810n, 10751863615228903837n, 17840596158824498513n, 4216457482181353988n, 11150372599265311570n, 14164500972431816002n, 13937965749081639463n, 8482254178684994195n, 17422457186352049329n, 5991131704928854840n, 10889035741470030830n, 15273672361649004035n, 13611294676837538538n, 9868718415206479236n, 17014118346046923173n, 3112525982153323237n, 10633823966279326983n, 4251171748059520975n, 13292279957849158729n, 702278666647013314n, 16615349947311448411n, 5489534351736154547n, 10384593717069655257n, 1125115960621402640n, 12980742146337069071n, 6018080969204141204n, 16225927682921336339n, 2910915193077788601n, 10141204801825835211n, 17960223060169475539n, 12676506002282294014n, 17838592806784456520n, 15845632502852867518n, 13074868971625794843n, 9903520314283042199n, 3560107088838733872n, 12379400392853802748n, 18285191916330581053n, 15474250491067253436n, 4409745821703674700n, 9671406556917033397n, 11979463175419572495n, 12089258196146291747n, 1139270913992301907n, 15111572745182864683n, 15259146697772541096n, 9444732965739290427n, 7231123676894144233n, 11805916207174113034n, 4427218577690292387n, 14757395258967641292n, 14757395258967641292n, 9223372036854775808n, 0n, 11529215046068469760n, 0n, 14411518807585587200n, 0n, 18014398509481984000n, 0n, 11258999068426240000n, 0n, 14073748835532800000n, 0n, 17592186044416000000n, 0n, 10995116277760000000n, 0n, 13743895347200000000n, 0n, 17179869184000000000n, 0n, 10737418240000000000n, 0n, 13421772800000000000n, 0n, 16777216000000000000n, 0n, 10485760000000000000n, 0n, 13107200000000000000n, 0n, 16384000000000000000n, 0n, 10240000000000000000n, 0n, 12800000000000000000n, 0n, 16000000000000000000n, 0n, 10000000000000000000n, 0n, 12500000000000000000n, 0n, 15625000000000000000n, 0n, 9765625000000000000n, 0n, 12207031250000000000n, 0n, 15258789062500000000n, 0n, 9536743164062500000n, 0n, 11920928955078125000n, 0n, 14901161193847656250n, 0n, 9313225746154785156n, 4611686018427387904n, 11641532182693481445n, 5764607523034234880n, 14551915228366851806n, 11817445422220181504n, 18189894035458564758n, 5548434740920451072n, 11368683772161602973n, 17302829768357445632n, 14210854715202003717n, 7793479155164643328n, 17763568394002504646n, 14353534962383192064n, 11102230246251565404n, 4359273333062107136n, 13877787807814456755n, 5449091666327633920n, 17347234759768070944n, 2199678564482154496n, 10842021724855044340n, 1374799102801346560n, 13552527156068805425n, 1718498878501683200n, 16940658945086006781n, 6759809616554491904n, 10587911840678754238n, 6530724019560251392n, 13234889800848442797n, 17386777061305090048n, 16543612251060553497n, 7898413271349198848n, 10339757656912845935n, 16465723340661719040n, 12924697071141057419n, 15970468157399760896n, 16155871338926321774n, 15351399178322313216n, 10097419586828951109n, 4982938468024057856n, 12621774483536188886n, 10840359103457460224n, 15777218104420236108n, 4327076842467049472n, 9860761315262647567n, 11927795063396681728n, 12325951644078309459n, 10298057810818464256n, 15407439555097886824n, 8260886245095692416n, 9629649721936179265n, 5163053903184807760n, 12037062152420224081n, 11065503397408397604n, 15046327690525280101n, 18443565265187884909n, 9403954806578300063n, 13833071299956122020n, 11754943508222875079n, 12679653106517764621n, 14693679385278593849n, 11237880364719817872n, 18367099231598242312n, 212292400617608628n, 11479437019748901445n, 132682750386005392n, 14349296274686126806n, 4777539456409894645n, 17936620343357658507n, 15195296357367144114n, 11210387714598536567n, 7191217214140771119n, 14012984643248170709n, 4377335499248575995n, 17516230804060213386n, 10083355392488107898n, 10947644252537633366n, 10913783138732455340n, 13684555315672041708n, 4418856886560793367n, 17105694144590052135n, 5523571108200991709n, 10691058840368782584n, 10369760970266701674n, 13363823550460978230n, 12962201212833377092n, 16704779438076222788n, 6979379479186945558n, 10440487148797639242n, 13585484211346616781n, 13050608935997049053n, 7758483227328495169n, 16313261169996311316n, 14309790052588006865n, 10195788231247694572n, 18166990819722280098n, 12744735289059618216n, 4261994450943298507n, 15930919111324522770n, 5327493063679123134n, 9956824444577826731n, 7941369183226839863n, 12446030555722283414n, 5315025460606161924n, 15557538194652854267n, 15867153862612478214n, 9723461371658033917n, 7611128154919104931n, 12154326714572542396n, 14125596212076269068n, 15192908393215677995n, 17656995265095336336n, 9495567745759798747n, 8729779031470891258n, 11869459682199748434n, 6300537770911226168n, 14836824602749685542n, 17099044250493808518n, 9273015376718553464n, 6075216638131242420n, 11591269220898191830n, 7594020797664053025n, 14489086526122739788n, 269153960225290473n, 18111358157653424735n, 336442450281613091n, 11319598848533390459n, 7127805559067090038n, 14149498560666738074n, 4298070930406474644n, 17686873200833422592n, 14595960699862869113n, 11054295750520889120n, 9122475437414293195n, 13817869688151111400n, 11403094296767866494n, 17272337110188889250n, 14253867870959833118n, 10795210693868055781n, 13520353437777283602n, 13494013367335069727n, 3065383741939440791n, 16867516709168837158n, 17666787732706464701n, 10542197943230523224n, 6430056314514152534n, 13177747429038154030n, 8037570393142690668n, 16472184286297692538n, 823590954573587527n, 10295115178936057836n, 5126430365035880108n, 12868893973670072295n, 6408037956294850135n, 16086117467087590369n, 3398361426941174765n, 10053823416929743980n, 13653190937906703988n, 12567279271162179975n, 17066488672383379985n, 15709099088952724969n, 16721424822051837077n, 9818186930595453106n, 3533361486141316317n, 12272733663244316382n, 13640073894531421205n, 15340917079055395478n, 7826720331309500698n, 9588073174409622174n, 280014188641050032n, 11985091468012027717n, 9573389772656088348n, 14981364335015034646n, 16578423234247498339n, 9363352709384396654n, 5749828502977298558n, 11704190886730495817n, 16410657665576399005n, 14630238608413119772n, 6678264026688335045n, 18287798260516399715n, 8347830033360418806n, 11429873912822749822n, 2911550761636567802n, 14287342391028437277n, 12862810488900485560n, 17859177988785546597n, 2243455055843443238n, 11161986242990966623n, 3708002419115845976n, 13952482803738708279n, 23317005467419566n, 17440603504673385348n, 13864204312116438170n, 10900377190420865842n, 17888499731927549664n, 13625471488026082303n, 13137252628054661272n, 17031839360032602879n, 11809879766640938686n, 10644899600020376799n, 14298703881791668535n, 13306124500025470999n, 13261693833812197764n, 16632655625031838749n, 11965431273837859301n, 10395409765644899218n, 9784237555362356015n, 12994262207056124023n, 3006924907348169211n, 16242827758820155028n, 17593714189467375226n, 10151767349262596893n, 1772699331562333708n, 12689709186578246116n, 6827560182880305039n, 15862136483222807645n, 8534450228600381299n, 9913835302014254778n, 7639874402088932264n, 12392294127517818473n, 326470965756389522n, 15490367659397273091n, 5019774725622874806n, 9681479787123295682n, 831516194300602802n, 12101849733904119602n, 10262767279730529310n, 15127312167380149503n, 3605087062808385830n, 9454570104612593439n, 9170708441896323000n, 11818212630765741799n, 6851699533943015846n, 14772765788457177249n, 3952938399001381903n, 9232978617785735780n, 13999801545444333449n, 11541223272232169725n, 17499751931805416812n, 14426529090290212157n, 8039631859474607303n, 18033161362862765196n, 14661225842770647033n, 11270725851789228247n, 18386638188586430203n, 14088407314736535309n, 18371611717305649850n, 17610509143420669137n, 9129456591349898601n, 11006568214637918210n, 17235125415662156385n, 13758210268297397763n, 12320534732722919674n, 17197762835371747204n, 10788982397476261688n, 10748601772107342002n, 15966486035277439363n, 13435752215134177503n, 10734735507242023396n, 16794690268917721879n, 8806733365625141341n, 10496681418073576174n, 12421737381156795194n, 13120851772591970218n, 6303799689591218185n, 16401064715739962772n, 17103121648843798539n, 10250665447337476733n, 1466078993672598279n, 12813331809171845916n, 6444284760518135752n, 16016664761464807395n, 8055355950647669691n, 10010415475915504622n, 2728754459941099604n, 12513019344894380777n, 12634315111781150314n, 15641274181117975972n, 1957835834444274180n, 9775796363198734982n, 10447019433382447170n, 12219745453998418728n, 3835402254873283155n, 15274681817498023410n, 4794252818591603944n, 9546676135936264631n, 7608094030047140369n, 11933345169920330789n, 4898431519131537557n, 14916681462400413486n, 10734725417341809851n, 9322925914000258429n, 2097517367411243253n, 11653657392500323036n, 7233582727691441970n, 14567071740625403795n, 9041978409614302462n, 18208839675781754744n, 6690786993590490174n, 11380524797363596715n, 4181741870994056359n, 14225655996704495894n, 615491320315182544n, 17782069995880619867n, 9992736187248753989n, 11113793747425387417n, 3939617107816777291n, 13892242184281734271n, 9536207403198359517n, 17365302730352167839n, 7308573235570561493n, 10853314206470104899n, 11485387299872682789n, 13566642758087631124n, 9745048106413465582n, 16958303447609538905n, 12181310133016831978n, 10598939654755961816n, 695789805494438130n, 13248674568444952270n, 869737256868047663n, 16560843210556190337n, 10310543607939835386n, 10350527006597618960n, 17973304801030866876n, 12938158758247023701n, 4019886927579031980n, 16172698447808779626n, 9636544677901177879n, 10107936529880487266n, 10634526442115624078n, 12634920662350609083n, 4069786015789754290n, 15793650827938261354n, 475546501309804958n, 9871031767461413346n, 4908902581746016003n, 12338789709326766682n, 15359500264037295811n, 15423487136658458353n, 9976003293191843956n, 9639679460411536470n, 17764217104313372233n, 12049599325514420588n, 12981899343536939483n, 15061999156893025735n, 16227374179421174354n, 9413749473058141084n, 17059637889779315827n, 11767186841322676356n, 2877803288514593168n, 14708983551653345445n, 3597254110643241460n, 18386229439566681806n, 9108253656731439729n, 11491393399729176129n, 1080972517029761926n, 14364241749661470161n, 5962901664714590312n, 17955302187076837701n, 12065313099320625794n, 11222063866923023563n, 9846663696289085073n, 14027579833653779454n, 7696643601933968437n, 17534474792067224318n, 397432465562684739n, 10959046745042015198n, 14083453346258841674n, 13698808431302518998n, 8380944645968776284n, 17123510539128148748n, 1252808770606194547n, 10702194086955092967n, 10006377518483647400n, 13377742608693866209n, 7896285879677171346n, 16722178260867332761n, 14482043368023852087n, 10451361413042082976n, 2133748077373825698n, 13064201766302603720n, 2667185096717282123n, 16330252207878254650n, 3333981370896602653n, 10206407629923909156n, 6695424375237764562n, 12758009537404886445n, 8369280469047205703n, 15947511921756108056n, 15073286604736395033n, 9967194951097567535n, 9420804127960246895n, 12458993688871959419n, 7164319141522920715n, 15573742111089949274n, 4343712908476262990n, 9733588819431218296n, 7326506586225052273n, 12166986024289022870n, 9158133232781315341n, 15208732530361278588n, 2224294504121868368n, 9505457831475799117n, 10613556101930943538n, 11881822289344748896n, 17878631145841067327n, 14852277861680936121n, 3901544858591782542n, 9282673663550585075n, 13967680582688333849n, 11603342079438231344n, 12847914709933029407n, 14504177599297789180n, 16059893387416286759n, 18130221999122236476n, 1628122660560806833n, 11331388749451397797n, 10240948699705280078n, 14164235936814247246n, 17412871893058988002n, 17705294921017809058n, 12542717829468959195n, 11065809325636130661n, 12450884661845487401n, 13832261657045163327n, 1728547772024695539n, 17290327071306454158n, 15995742770313033136n, 10806454419566533849n, 5385653213018257806n, 13508068024458167311n, 11343752534700210161n, 16885085030572709139n, 9568004649947874797n, 10553178144107943212n, 3674159897003727796n, 13191472680134929015n, 4592699871254659745n, 16489340850168661269n, 1129188820640936778n, 10305838031355413293n, 3011586022114279438n, 12882297539194266616n, 8376168546070237202n, 16102871923992833270n, 10470210682587796502n, 10064294952495520794n, 1932195658189984910n, 12580368690619400992n, 11638616609592256945n, 15725460863274251240n, 14548270761990321182n, 9828413039546407025n, 9092669226243950738n, 12285516299433008781n, 15977522551232326327n, 15356895374291260977n, 6136845133758244197n, 9598059608932038110n, 15364743254667372383n, 11997574511165047638n, 9982557031479439671n, 14996968138956309548n, 3254824252494523781n, 9373105086847693467n, 11257637194663853171n, 11716381358559616834n, 9460360474902428559n, 14645476698199521043n, 2602078556773259891n, 18306845872749401303n, 17087656251248738576n, 11441778670468375814n, 17597314184671543466n, 14302223338085469768n, 12773270693984653525n, 17877779172606837210n, 15966588367480816906n, 11173611982879273256n, 14590803748102898470n, 13967014978599091570n, 18238504685128623088n, 17458768723248864463n, 13574758819556003052n, 10911730452030540289n, 15401753289863583763n, 13639663065038175362n, 5417133557047315992n, 17049578831297719202n, 15994788983163920798n, 10655986769561074501n, 14608429132904838403n, 13319983461951343127n, 4425478360848884291n, 16649979327439178909n, 920161932633717460n, 10406237079649486818n, 2880944217109767365n, 13007796349561858522n, 12824552308241985014n, 16259745436952323153n, 6807318348447705459n, 10162340898095201970n, 15783789013848285672n, 12702926122619002463n, 10506364230455581282n, 15878657653273753079n, 8521269269642088699n, 9924161033296095674n, 12243322321167387293n, 12405201291620119593n, 6080780864604458308n, 15506501614525149491n, 12212662099182960789n, 9691563509078218432n, 5327070802775656541n, 12114454386347773040n, 6658838503469570676n, 15143067982934716300n, 8323548129336963345n, 9464417489334197687n, 14425589617690377899n, 11830521861667747109n, 13420301003685584469n, 14788152327084683887n, 2940318199324816875n, 9242595204427927429n, 8755227902219092403n, 11553244005534909286n, 15555720896201253407n, 14441555006918636608n, 10221279083396790951n, 18051943758648295760n, 12776598854245988689n, 11282464849155184850n, 7985374283903742931n, 14103081061443981063n, 758345818024902856n, 17628851326804976328n, 14782990327813292282n, 11018032079253110205n, 9239368954883307676n, 13772540099066387756n, 16160897212031522499n, 17215675123832984696n, 1754377441329851508n, 10759796952395615435n, 1096485900831157192n, 13449746190494519293n, 15205665431321110202n, 16812182738118149117n, 5172023733869224041n, 10507614211323843198n, 5538357842881958977n, 13134517764154803997n, 16146319340457224530n, 16418147205193504997n, 6347841120289366950n, 10261342003245940623n, 6273243709394548296n, 12826677504057425779n, 3229868618315797466n, 16033346880071782223n, 17872393828176910545n, 10020841800044863889n, 18087775170251650946n, 12526052250056079862n, 8774660907532399971n, 15657565312570099828n, 1744954097560724156n, 9785978320356312392n, 10313968347830228405n, 12232472900445390490n, 12892460434787785506n, 15290591125556738113n, 6892203506629956075n, 9556619453472961320n, 15836842237712192307n, 11945774316841201651n, 1349308723430688768n, 14932217896051502063n, 15521693959570524672n, 9332636185032188789n, 16618587752372659776n, 11665795231290235987n, 6938176635183661008n, 14582244039112794984n, 4061034775552188356n, 18227805048890993730n, 5076293469440235445n, 11392378155556871081n, 7784369436827535057n, 14240472694446088851n, 14342147814461806725n, 17800590868057611064n, 13315998749649870503n, 11125369292536006915n, 8322499218531169064n, 13906711615670008644n, 5791438004736573426n, 17383389519587510805n, 7239297505920716783n, 10864618449742194253n, 6830403950414141941n, 13580773062177742816n, 13149690956445065330n, 16975966327722178520n, 16437113695556331663n, 10609978954826361575n, 10273196059722707289n, 13262473693532951969n, 8229809056225996208n, 16578092116916189961n, 14898947338709883164n, 10361307573072618726n, 2394313059052595121n, 12951634466340773407n, 12216263360670519709n, 16189543082925966759n, 10658643182410761733n, 10118464426828729224n, 13579181016647807939n, 12648080533535911530n, 16973976270809759924n, 15810100666919889413n, 11994098301657424097n, 9881312916824930883n, 9802154447749584012n, 12351641146031163604n, 7641007041259592112n, 15439551432538954505n, 9551258801574490140n, 9649719645336846565n, 17498751797052526097n, 12062149556671058207n, 8038381691033493909n, 15077686945838822759n, 5436291095364479483n];
var _M0FPC28internal7strconv12double__info = new _M0TPC28internal7strconv9FloatInfo(52, 11, -1023);
var _M0FPC28internal7strconv25min__exponent__fast__path = 18446744073709551594n;
var _M0FPC28internal7strconv25max__exponent__fast__path = 22n;
var _M0FPC28internal7strconv36max__exponent__disguised__fast__path = 37n;
var _M0FPC28internal7strconv25max__mantissa__fast__path = 9007199254740992n;
var _M0FPC28internal7strconv6powtab = [1, 3, 6, 9, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 46, 49, 53, 56, 59];
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3564 = { _0: 0, _1: "" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3565 = { _0: 1, _1: "5" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3566 = { _0: 1, _1: "25" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3567 = { _0: 1, _1: "125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3568 = { _0: 2, _1: "625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3569 = { _0: 2, _1: "3125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3570 = { _0: 2, _1: "15625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3571 = { _0: 3, _1: "78125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3572 = { _0: 3, _1: "390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3573 = { _0: 3, _1: "1953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3574 = { _0: 4, _1: "9765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3575 = { _0: 4, _1: "48828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3576 = { _0: 4, _1: "244140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3577 = { _0: 4, _1: "1220703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3578 = { _0: 5, _1: "6103515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3579 = { _0: 5, _1: "30517578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3580 = { _0: 5, _1: "152587890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3581 = { _0: 6, _1: "762939453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3582 = { _0: 6, _1: "3814697265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3583 = { _0: 6, _1: "19073486328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3584 = { _0: 7, _1: "95367431640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3585 = { _0: 7, _1: "476837158203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3586 = { _0: 7, _1: "2384185791015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3587 = { _0: 7, _1: "11920928955078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3588 = { _0: 8, _1: "59604644775390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3589 = { _0: 8, _1: "298023223876953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3590 = { _0: 8, _1: "1490116119384765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3591 = { _0: 9, _1: "7450580596923828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3592 = { _0: 9, _1: "37252902984619140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3593 = { _0: 9, _1: "186264514923095703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3594 = { _0: 10, _1: "931322574615478515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3595 = { _0: 10, _1: "4656612873077392578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3596 = { _0: 10, _1: "23283064365386962890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3597 = { _0: 10, _1: "116415321826934814453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3598 = { _0: 11, _1: "582076609134674072265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3599 = { _0: 11, _1: "2910383045673370361328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3600 = { _0: 11, _1: "14551915228366851806640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3601 = { _0: 12, _1: "72759576141834259033203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3602 = { _0: 12, _1: "363797880709171295166015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3603 = { _0: 12, _1: "1818989403545856475830078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3604 = { _0: 13, _1: "9094947017729282379150390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3605 = { _0: 13, _1: "45474735088646411895751953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3606 = { _0: 13, _1: "227373675443232059478759765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3607 = { _0: 13, _1: "1136868377216160297393798828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3608 = { _0: 14, _1: "5684341886080801486968994140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3609 = { _0: 14, _1: "28421709430404007434844970703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3610 = { _0: 14, _1: "142108547152020037174224853515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3611 = { _0: 15, _1: "710542735760100185871124267578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3612 = { _0: 15, _1: "3552713678800500929355621337890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3613 = { _0: 15, _1: "17763568394002504646778106689453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3614 = { _0: 16, _1: "88817841970012523233890533447265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3615 = { _0: 16, _1: "444089209850062616169452667236328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3616 = { _0: 16, _1: "2220446049250313080847263336181640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3617 = { _0: 16, _1: "11102230246251565404236316680908203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3618 = { _0: 17, _1: "55511151231257827021181583404541015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3619 = { _0: 17, _1: "277555756156289135105907917022705078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3620 = { _0: 17, _1: "1387778780781445675529539585113525390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3621 = { _0: 18, _1: "6938893903907228377647697925567626953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3622 = { _0: 18, _1: "34694469519536141888238489627838134765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3623 = { _0: 18, _1: "173472347597680709441192448139190673828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3624 = { _0: 19, _1: "867361737988403547205962240695953369140625" };
var _M0FPC28internal7strconv19left__shift__cheats = [_M0FPC28internal7strconv19left__shift__cheatsN5tupleS3564, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3565, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3566, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3567, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3568, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3569, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3570, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3571, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3572, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3573, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3574, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3575, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3576, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3577, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3578, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3579, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3580, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3581, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3582, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3583, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3584, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3585, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3586, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3587, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3588, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3589, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3590, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3591, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3592, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3593, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3594, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3595, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3596, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3597, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3598, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3599, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3600, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3601, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3602, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3603, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3604, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3605, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3606, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3607, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3608, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3609, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3610, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3611, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3612, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3613, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3614, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3615, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3616, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3617, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3618, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3619, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3620, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3621, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3622, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3623, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3624];
var _M0FPC28internal7strconv10int__pow10 = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC28internal7strconv5table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+12, 1e+13, 1e+14, 1e+15, 1e+16, 1e+17, 1e+18, 1e+19, 1e+20, 1e+21, 1e+22, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC28internal7strconv12checked__mulN6constrS3790 = 0n;
var _M0FPC14json4null = _M0DTPC14json4Json4Null__;
var _M0FPC14json17int__pow10__table = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC14json12pow10__table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+12, 1e+13, 1e+14, 1e+15, 1e+16, 1e+17, 1e+18, 1e+19, 1e+20, 1e+21, 1e+22, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC14json12checked__mulN6constrS4092 = 0n;
var _M0MP38404_2d3212griddiagnose5model17DiagnosticProfile7defaultN6recordS4592 = new _M0TP38404_2d3212griddiagnose5model17DiagnosticProfile("default-2026.11", 0.15, 5, 10, 0.9, 1.1, 0.9, 1.1, 0.02, 300, 60);
var _M0MP38404_2d3212griddiagnose5model15InferencePolicy7defaultN6recordS4645 = new _M0TP38404_2d3212griddiagnose5model15InferencePolicy(120, 0.18, 2.2, 2.8);
var _M0FP311moonbitlang1x6crypto11hex__digits = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"];
var _M0FP311moonbitlang1x6crypto9sha256__t = [1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998];
var _M0FP38404_2d3212griddiagnose8analysis15engine__version = "0.15.0";
var _M0FP38404_2d3212griddiagnose8analysis19input__limit__bytes = 2097152;
var _M0MP38404_2d3212griddiagnose8analysis18ArbitrationWeights7defaultN6recordS5749 = new _M0TP38404_2d3212griddiagnose8analysis18ArbitrationWeights(1, 1, 1, 1);
var _M0FP38404_2d3212griddiagnose2io17diagnosis__schema = "griddiagnose.diagnosis.v2";
var _M0FP38404_2d3212griddiagnose2io13input__schema = "griddiagnose.input.v1";
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FPC28internal7strconv17parse__scientificN8exp__numS3662 = 0n;
var _M0MPB4Iter4takeN6constrS2225GjE = 0;
var _M0MPB4Iter4takeN6constrS2226GjE = 0;
var _M0FP38404_2d3212griddiagnose8analysis28voltage__series__fingerprintN6recordS4759 = new _M0TPC16string10StringView("|", 0, 1);
var _M0FP38404_2d3212griddiagnose8analysis20network__fingerprintN6recordS4742 = new _M0TPC16string10StringView("|", 0, 1);
var _M0FP38404_2d3212griddiagnose8analysis30telemetry__series__fingerprintN6recordS4768 = new _M0TPC16string10StringView("|", 0, 1);
var _M0FP38404_2d3212griddiagnose8analysis36diagnostic__input__fingerprint__textN6recordS4778 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP38404_2d3212griddiagnose8analysis35infer__multiple__faults__set__coverN6constrS5569 = 50;
var _M0FP38404_2d3212griddiagnose8analysis25plan__inspection__actionsN6recordS5957 = new _M0TPC16string10StringView(", ", 0, 2);
var _M0FP38404_2d3212griddiagnose8analysis23infer__multiple__faultsN6constrS5457 = 50;
var _M0FP38404_2d3212griddiagnose8analysis24diagnose__power__qualityN6constrS5098 = 4;
var _M0FP38404_2d3212griddiagnose8analysis24diagnose__power__qualityN6constrS5099 = 5;
var _M0FP38404_2d3212griddiagnose8analysis31run__diagnostic__with__progressN6constrS6096 = 10;
var _M0FP38404_2d3212griddiagnose8analysis31run__diagnostic__with__progressN6constrS6097 = 10;
var _M0FP38404_2d3212griddiagnose8analysis31run__diagnostic__with__progressN6constrS6098 = 16;
var _M0FP38404_2d3212griddiagnose8analysis31run__diagnostic__with__progressN6constrS6099 = 16;
var _M0MPC16string10StringView4findN6constrS1186 = 0;
var _M0FP38404_2d3212griddiagnose2io11csv__escapeN6recordS6620 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP38404_2d3212griddiagnose2io11csv__escapeN6recordS6621 = new _M0TPC16string10StringView("\"", 0, 1);
var _M0FP38404_2d3212griddiagnose2io11csv__escapeN6recordS6622 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP38404_2d3212griddiagnose2io11csv__escapeN6recordS6623 = new _M0TPC16string10StringView("\"", 0, 1);
var _M0FP38404_2d3212griddiagnose2io11csv__escapeN6recordS6624 = new _M0TPC16string10StringView("\"\"", 0, 2);
var _M0FP38404_2d3212griddiagnose2io18csv__scope__fieldsN6recordS6630 = new _M0TPC16string10StringView("|", 0, 1);
var _M0FP38404_2d3212griddiagnose2io18csv__scope__fieldsN6recordS6631 = new _M0TPC16string10StringView("|", 0, 1);
var _M0FP38404_2d3212griddiagnose2io18csv__scope__fieldsN6recordS6632 = new _M0TPC16string10StringView("|", 0, 1);
var _M0FP38404_2d3212griddiagnose2io23diagnostic__report__csvN6recordS6649 = new _M0TPC16string10StringView("|", 0, 1);
var _M0FP38404_2d3212griddiagnose2io23diagnostic__report__csvN6recordS6650 = new _M0TPC16string10StringView("|", 0, 1);
var _M0FP38404_2d3212griddiagnose2io23diagnostic__report__csvN6recordS6651 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP38404_2d3212griddiagnose2io12html__escapeN6recordS6611 = new _M0TPC16string10StringView("&", 0, 1);
var _M0FP38404_2d3212griddiagnose2io12html__escapeN6recordS6612 = new _M0TPC16string10StringView("&amp;", 0, 5);
var _M0FP38404_2d3212griddiagnose2io12html__escapeN6recordS6613 = new _M0TPC16string10StringView("<", 0, 1);
var _M0FP38404_2d3212griddiagnose2io12html__escapeN6recordS6614 = new _M0TPC16string10StringView("&lt;", 0, 4);
var _M0FP38404_2d3212griddiagnose2io12html__escapeN6recordS6615 = new _M0TPC16string10StringView(">", 0, 1);
var _M0FP38404_2d3212griddiagnose2io12html__escapeN6recordS6616 = new _M0TPC16string10StringView("&gt;", 0, 4);
var _M0FP38404_2d3212griddiagnose2io12html__escapeN6recordS6617 = new _M0TPC16string10StringView("\"", 0, 1);
var _M0FP38404_2d3212griddiagnose2io12html__escapeN6recordS6618 = new _M0TPC16string10StringView("&quot;", 0, 6);
var _M0FP38404_2d3212griddiagnose2io11html__scopeN6recordS6626 = new _M0TPC16string10StringView(", ", 0, 2);
var _M0FP38404_2d3212griddiagnose2io11html__scopeN6recordS6627 = new _M0TPC16string10StringView(", ", 0, 2);
var _M0FP38404_2d3212griddiagnose2io11html__scopeN6recordS6628 = new _M0TPC16string10StringView(", ", 0, 2);
var _M0FP38404_2d3212griddiagnose2io24diagnostic__report__htmlN6recordS6634 = new _M0TPC16string10StringView(", ", 0, 2);
var _M0FP38404_2d3212griddiagnose2io24diagnostic__report__htmlN6recordS6635 = new _M0TPC16string10StringView(", ", 0, 2);
var _M0FP38404_2d3212griddiagnose2io24diagnostic__report__htmlN6recordS6636 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP38404_2d3212griddiagnose2io24diagnostic__report__htmlN6recordS6637 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP38404_2d3212griddiagnose2io24diagnostic__report__htmlN6recordS6638 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP38404_2d3212griddiagnose2io24diagnostic__report__htmlN6recordS6639 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP38404_2d3212griddiagnose2io23diagnostic__report__svgN6recordS6678 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP38404_2d3212griddiagnose2io23diagnostic__report__svgN6recordS6679 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP38404_2d3212griddiagnose8analysis24apply__candidate__repairN6constrS5629 = 10;
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP38404_2d3212griddiagnose8analysis20EvidenceContributionEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGjE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGUiiEE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP38404_2d3212griddiagnose8analysis20EvidenceContributionEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGUiiEE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGUiiEE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGUiiEE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGUiiEE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC14byte4Byte7to__hexN14to__hex__digitS842(i) {
  if (i < 10) {
    const _p = (i + 48 | 0) & 255;
    return _p;
  } else {
    const _p = (i + 97 | 0) & 255;
    const _p$2 = (_p - 10 | 0) & 255;
    return _p$2;
  }
}
function _M0MPC14byte4Byte7to__hex(b) {
  const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS842((b / 16 | 0) & 255));
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS842((b % 16 | 0) & 255));
  const _p = _self;
  return _p.val;
}
function _M0MPC16string10StringView21clamped__view_2einner(self, start, end) {
  const len = self.end - self.start | 0;
  const str = self.str;
  const base = self.start;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = str.charCodeAt(base + start | 0);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = str.charCodeAt((base + start | 0) - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p = str.charCodeAt(base + _e | 0);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = str.charCodeAt((base + _e | 0) - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(str, base + lo | 0, base + lo | 0) : new _M0TPC16string10StringView(str, base + lo | 0, base + hi | 0);
}
function _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS856(_env, seg, i) {
  const logger = _env._1;
  const self = _env._0;
  if (i > seg) {
    logger.method_table.method_2(logger.self, _M0MPC16string10StringView21clamped__view_2einner(self, seg, i));
    return;
  } else {
    return;
  }
}
function _M0MPC16string10StringView18escape__to_2einner(self, logger, quote) {
  if (quote) {
    logger.method_table.method_3(logger.self, 34);
  }
  const len = self.end - self.start | 0;
  const _env = { _0: self, _1: logger };
  let _tmp = 0;
  let _tmp$2 = 0;
  _L: while (true) {
    const i = _tmp;
    const seg = _tmp$2;
    if (i >= len) {
      _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS856(_env, seg, i);
      break;
    }
    const code = self.str.charCodeAt(self.start + i | 0);
    let c;
    _L$2: {
      switch (code) {
        case 34: {
          c = code;
          break _L$2;
        }
        case 92: {
          c = code;
          break _L$2;
        }
        case 10: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS856(_env, seg, i);
          logger.method_table.method_0(logger.self, "\\n");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        case 13: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS856(_env, seg, i);
          logger.method_table.method_0(logger.self, "\\r");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        case 8: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS856(_env, seg, i);
          logger.method_table.method_0(logger.self, "\\b");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        case 9: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS856(_env, seg, i);
          logger.method_table.method_0(logger.self, "\\t");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        default: {
          if (code < 32) {
            _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS856(_env, seg, i);
            logger.method_table.method_0(logger.self, "\\u{");
            logger.method_table.method_4(logger.self, { self: _M0MPC14byte4Byte7to__hex(code & 255), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
            logger.method_table.method_0(logger.self, "}");
            _tmp = i + 1 | 0;
            _tmp$2 = i + 1 | 0;
            continue _L;
          } else {
            _tmp = i + 1 | 0;
            continue _L;
          }
        }
      }
    }
    _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS856(_env, seg, i);
    logger.method_table.method_3(logger.self, 92);
    logger.method_table.method_3(logger.self, c);
    _tmp = i + 1 | 0;
    _tmp$2 = i + 1 | 0;
    continue;
  }
  if (quote) {
    logger.method_table.method_3(logger.self, 34);
    return;
  } else {
    return;
  }
}
function _M0MPC16string6String14escape_2einner(self, quote) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPC16string10StringView18escape__to_2einner(new _M0TPC16string10StringView(self, 0, self.length), { self: buf, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger }, quote);
  return buf.val;
}
function _M0IP016_24default__implPB7Compare2ltGsE(x, y) {
  return _M0IPC16string6StringPB7Compare7compare(x, y) < 0;
}
function _M0IP016_24default__implPB7Compare2gtGsE(x, y) {
  return _M0IPC16string6StringPB7Compare7compare(x, y) > 0;
}
function _M0IP016_24default__implPB7Compare2geGsE(x, y) {
  return _M0IPC16string6StringPB7Compare7compare(x, y) >= 0;
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPC14json10ParseErrorPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0MPB4Iter4nextGUsRP38404_2d3212griddiagnose8analysis12PhaseReadingEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS917GUsRP38404_2d3212griddiagnose8analysis12PhaseReadingEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS916GUsRP38404_2d3212griddiagnose8analysis12PhaseReadingEE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGjE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS933GjE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS932GjE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS941GcE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS940GcE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGUsRP38404_2d3212griddiagnose8analysis12PhaseReadingEE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS966GUsRP38404_2d3212griddiagnose8analysis12PhaseReadingEE;
  }
  return new _M0TPB4IterGUsRP38404_2d3212griddiagnose8analysis12PhaseReadingEE(f, size_hint$2);
}
function _M0MPB4Iter4IterGjE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS978GjE;
  }
  return new _M0TPB4IterGjE(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS984GcE;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function _M0MPC16string10StringView11code__units(self) {
  const _p = self.str.length;
  let _bind;
  if (_p <= 0) {
    _bind = [];
  } else {
    const _p$2 = $make_array_len_and_init(_p, self.str.charCodeAt(0));
    let _tmp = 1;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < _p) {
        if (_p$3 >>> 0 < _p$2.length) {
          _p$2[_p$3] = self.str.charCodeAt(_p$3);
        } else {
          $oob();
        }
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _bind = _p$2;
  }
  const _bind$2 = self.start;
  const _bind$3 = self.end;
  const _bind$4 = _bind.length;
  const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$4 ? _bind$4 : _bind$2;
  const _bind$6 = _bind$3 < 0 ? 0 : _bind$3 > _bind$4 ? _bind$4 : _bind$3;
  return new _M0TPB9ArrayViewGkE(_bind, _bind$5, _bind$6 > _bind$5 ? _bind$6 : _bind$5);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string10StringView4iter(self) {
  const start = self.start;
  const end = self.end;
  const index = new _M0TPB8MutLocalGiE(start);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < end) {
      const c1 = self.str.charCodeAt(index.val);
      if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < self.end) {
        const c2 = self.str.charCodeAt(index.val + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          index.val = index.val + 2 | 0;
          return _M0FPB32code__point__of__surrogate__pair(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MPC16string6String19exact__view_2einner(self, start, end) {
  const len = self.length;
  let end$2;
  if (end === undefined) {
    end$2 = len;
  } else {
    const _Some = end;
    const _end = _Some;
    end$2 = _end;
  }
  if (start >= 0 && (start <= end$2 && end$2 <= len)) {
    if (start < len) {
      const _p = self.charCodeAt(start);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    if (end$2 < len) {
      const _p = self.charCodeAt(end$2);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return new _M0TPC16string10StringView(self, start, end$2);
  } else {
    return $panic();
  }
}
function _M0MPC16string6String24char__length__ge_2einner(self, len, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  let _tmp = start;
  let _tmp$2 = 0;
  while (true) {
    const index = _tmp;
    const count = _tmp$2;
    if (index < end$2 && count < len) {
      const c1 = self.charCodeAt(index);
      if (c1 >= 55296 && c1 <= 56319 && (index + 1 | 0) < end$2) {
        const c2 = self.charCodeAt(index + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          _tmp = index + 2 | 0;
          _tmp$2 = count + 1 | 0;
          continue;
        } else {
          $panic("invalid surrogate pair");
        }
      }
      _tmp = index + 1 | 0;
      _tmp$2 = count + 1 | 0;
      continue;
    } else {
      return count >= len;
    }
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0MPB13StringBuilder11write__iter(self, iter) {
  while (true) {
    const _bind = _M0MPB4Iter4nextGcE(iter);
    if (_bind === -1) {
      return;
    } else {
      const _Some = _bind;
      const _ch = _Some;
      _M0IPB13StringBuilderPB6Logger11write__char(self, _ch);
      continue;
    }
  }
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS1186;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string6String4find(self, str) {
  return _M0MPC16string10StringView4find(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0IPC16string6StringPB4Show10to__string(self) {
  return self;
}
function _M0MPC16string6String6repeat(self, n) {
  if (n < 0) {
    return $panic("negative repeat count");
  } else {
    if (n === 0) {
      return "";
    } else {
      if (n === 1) {
        return self;
      } else {
        const len = self.length;
        const total = Math.imul(len, n) | 0;
        if (len === 0 || (total / n | 0) === len) {
          const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
          const str = self;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < n) {
              buf.val = `${buf.val}${str}`;
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return buf.val;
        } else {
          return $panic("repeat result too large");
        }
      }
    }
  }
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string6String11has__prefix(self, str) {
  return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC15array5Array13Array_2einnerGRP38404_2d3212griddiagnose5model11ObservationE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGRP38404_2d3212griddiagnose5model11ObservationE([], 0) : new _M0TPB5ArrayGRP38404_2d3212griddiagnose5model11ObservationE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGUiiEE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGdE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGUiiEE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGUiiEE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGdE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGUiiEE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGUiiEE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGUiiEE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array7reallocGdE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGdE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGdE(self, new_cap);
}
function _M0MPC15array5Array4pushGUiiEE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGUiiEE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGdE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGdE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView8contains(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = _M0MPC16string10StringView4find(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function _M0MPC16string6String8contains(self, str) {
  return _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPB4Iter9to__arrayGRP38404_2d3212griddiagnose5model11ObservationE(self) {
  const _bind = self.size_hint;
  let result;
  if (_bind === undefined) {
    result = new _M0TPB5ArrayGRP38404_2d3212griddiagnose5model11ObservationE([], 0);
  } else {
    const _Some = _bind;
    const _n = _Some;
    result = _M0MPC15array5Array13Array_2einnerGRP38404_2d3212griddiagnose5model11ObservationE(_n);
  }
  while (true) {
    const _bind$2 = _M0MPB4Iter4nextGUsRP38404_2d3212griddiagnose8analysis12PhaseReadingEE(self);
    if (_bind$2 === undefined) {
      break;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      _M0MPC15array5Array4pushGUiiEE(result, _x);
      continue;
    }
  }
  return result;
}
function _M0MPC16string6String7replace(self, old, new$$) {
  const _bind = _M0MPC16string6String4find(self, old);
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _end = _Some;
    const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder11write__iter(_self, _M0MPC16string10StringView4iter(new _M0TPC16string10StringView(self, 0, _end)));
    _M0MPB13StringBuilder11write__iter(_self, _M0MPC16string10StringView4iter(new$$));
    _M0MPB13StringBuilder11write__iter(_self, _M0MPC16string10StringView4iter(new _M0TPC16string10StringView(self, _end + (old.end - old.start | 0) | 0, self.length)));
    const _p = _self;
    return _p.val;
  }
}
function _M0MPC16string10StringView3get(self, idx) {
  return idx >= 0 && idx < (self.end - self.start | 0) ? self.str.charCodeAt(self.start + idx | 0) : -1;
}
function _M0MPC16string10StringView9get__char(self, idx) {
  if (idx >= 0 && idx < (self.end - self.start | 0)) {
    const c = self.str.charCodeAt(self.start + idx | 0);
    if (c >= 55296 && c <= 56319) {
      if ((idx + 1 | 0) < (self.end - self.start | 0)) {
        const next = self.str.charCodeAt(self.start + (idx + 1 | 0) | 0);
        return next >= 56320 && next <= 57343 ? _M0FPB32code__point__of__surrogate__pair(c, next) : -1;
      } else {
        return -1;
      }
    } else {
      return c >= 56320 && c <= 57343 ? -1 : c;
    }
  } else {
    return -1;
  }
}
function _M0IPC16string6StringPB12ToStringView16to__string__view(self) {
  return new _M0TPC16string10StringView(self, 0, self.length);
}
function _M0FPB19join__string__viewsGsE(parts, separator) {
  if ((parts.end - parts.start | 0) === 0) {
    return "";
  } else {
    if ((parts.end - parts.start | 0) === 1) {
      const _one = parts.buf[parts.start];
      return _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_one));
    } else {
      const _first = parts.buf[parts.start];
      const _x_buf = parts.buf;
      const _x_start = 1 + parts.start | 0;
      const _x_end = parts.end;
      const separator$2 = _M0MPC16string10StringView9to__owned(separator);
      let result = _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_first));
      const _bind = _x_end - _x_start | 0;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const part = _x_buf[_x_start + _ | 0];
          result = `${result}${separator$2}`;
          result = `${result}${_M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(part))}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return result;
    }
  }
}
function _M0IPC16string6StringPB7Compare7compare(self, other) {
  const len = self.length;
  const _bind = $compare_int(len, other.length);
  if (_bind === 0) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const x = self.charCodeAt(i);
        const y = other.charCodeAt(i);
        if (x !== y) {
          return x < y ? -1 : 1;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return 0;
  } else {
    return _bind;
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array9ArrayView4iterGjE(self) {
  const i = new _M0TPB8MutLocalGiE(0);
  const len = self.end - self.start | 0;
  return _M0MPB4Iter4IterGjE(() => {
    if (i.val < len) {
      const elem = self.buf[self.start + i.val | 0];
      i.val = i.val + 1 | 0;
      return elem;
    } else {
      return undefined;
    }
  }, len);
}
function _M0MPC15array10FixedArray4iterGjE(self) {
  return _M0MPC15array9ArrayView4iterGjE(new _M0TPB9ArrayViewGjE(self, 0, self.length));
}
function _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(len) {
  return new _M0TPB5ArrayGRP38404_2d3212griddiagnose5model9CandidateE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGiE(len) {
  return new _M0TPB5ArrayGiE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGdE(len) {
  return new _M0TPB5ArrayGdE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGbE(len) {
  return new _M0TPB5ArrayGbE(new Array(len), len);
}
function _M0MPC15array9ArrayView4joinGsE(self, separator) {
  return _M0FPB19join__string__viewsGsE(self, separator);
}
function _M0MPC16option6Option10unwrap__orGcE(self, default$$) {
  if (self === -1) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option3mapGRPC16string10StringViewsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC15array5Array31unsafe__make__and__blit_2einnerGRP38404_2d3212griddiagnose8analysis16InspectionActionE(src, allocate_len, len, src_offset, dst_offset) {
  return new _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis16InspectionActionE(_M0MPB18UninitializedArray23make__and__blit_2einnerGUiiEE(src, allocate_len, len, src_offset, dst_offset), allocate_len);
}
function _M0MPC15array9ArrayView9to__ownedGRP38404_2d3212griddiagnose8analysis16InspectionActionE(self) {
  const len = self.end - self.start | 0;
  return len === 0 ? new _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis16InspectionActionE([], 0) : _M0MPC15array5Array31unsafe__make__and__blit_2einnerGRP38404_2d3212griddiagnose8analysis16InspectionActionE(self.buf, len, len, self.start, 0);
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsRPC14json4JsonE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRPC14json4JsonE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsbE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsbE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsbE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsRPC14json4JsonE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsbE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP38404_2d3212griddiagnose5model11ObservationE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP38404_2d3212griddiagnose5model11ObservationE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP38404_2d3212griddiagnose5model11ObservationE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP38404_2d3212griddiagnose8analysis12PhaseReadingE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP38404_2d3212griddiagnose8analysis12PhaseReadingE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP38404_2d3212griddiagnose8analysis12PhaseReadingE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsiE(self, key, value) {
  _M0MPB3Map15set__with__hashGsiE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsbE(self, key, value) {
  _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP38404_2d3212griddiagnose5model11ObservationE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP38404_2d3212griddiagnose5model11ObservationE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP38404_2d3212griddiagnose8analysis12PhaseReadingE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP38404_2d3212griddiagnose8analysis12PhaseReadingE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPC14json4JsonE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPC14json4JsonE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP38404_2d3212griddiagnose5model11ObservationE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP38404_2d3212griddiagnose5model11ObservationE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP38404_2d3212griddiagnose8analysis12PhaseReadingE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPC14json4JsonE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsbE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return -1;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return -1;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRP38404_2d3212griddiagnose5model11ObservationE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRP38404_2d3212griddiagnose8analysis12PhaseReadingE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsRPC14json4JsonE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsbE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPC15array10FixedArray12fill_2einnerGyE(self, value, start, end) {
  const array_length = self.length;
  if (array_length > 0) {
    if (start >= 0 && start < array_length) {
      let length;
      if (end === undefined) {
        length = array_length - start | 0;
      } else {
        const _Some = end;
        const _e = _Some;
        length = _e >= start && _e <= array_length ? _e - start | 0 : $panic();
      }
      self.fill(value, start, start + length);
      return;
    } else {
      $panic();
      return;
    }
  } else {
    return;
  }
}
function _M0MPB3Map4iterGsRPC14json4JsonE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRP38404_2d3212griddiagnose8analysis12PhaseReadingEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map5iter2GsRP38404_2d3212griddiagnose8analysis12PhaseReadingE(self) {
  return _M0MPB3Map4iterGsRPC14json4JsonE(self);
}
function _M0MPB3Map4keysGsRPC14json4JsonE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRP38404_2d3212griddiagnose8analysis12PhaseReadingEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return _key;
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map6valuesGsRP38404_2d3212griddiagnose5model11ObservationE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRP38404_2d3212griddiagnose5model11ObservationEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRP38404_2d3212griddiagnose8analysis12PhaseReadingEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return _value;
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB4Iter4takeGjE(self, n) {
  const remaining = new _M0TPB8MutLocalGiE(n);
  const _bind = self.size_hint;
  let size_hint;
  if (_bind === undefined) {
    size_hint = n <= 0 ? _M0MPB4Iter4takeN6constrS2226GjE : undefined;
  } else {
    const _Some = _bind;
    if (n <= 0) {
      size_hint = _M0MPB4Iter4takeN6constrS2225GjE;
    } else {
      const _len = _Some;
      size_hint = n < _len ? n : _len;
    }
  }
  return new _M0TPB4IterGjE(() => {
    if (remaining.val > 0) {
      const result = _M0MPB4Iter4nextGjE(self);
      if (result === undefined) {
      } else {
        remaining.val = remaining.val - 1 | 0;
      }
      return result;
    } else {
      return undefined;
    }
  }, size_hint);
}
function _M0MPB5Iter24nextGsRP38404_2d3212griddiagnose8analysis12PhaseReadingE(self) {
  return _M0MPB4Iter4nextGUsRP38404_2d3212griddiagnose8analysis12PhaseReadingEE(self);
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      const v = self.charCodeAt(i);
      acc = _M0FPB13consume4__acc(acc, v);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0MPC15array10FixedArray23unsafe__make__and__blitGjE(src, allocate_len, init, src_offset, dst_offset, blit_len) {
  const dst = $make_array_len_and_init(allocate_len, init);
  _M0MPC15array10FixedArray12unsafe__blitGjE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPC15array10FixedArray23make__and__blit_2einnerGjE(src, allocate_len, init, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPC15array10FixedArray23unsafe__make__and__blitGjE(src, allocate_len, init, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPC15array10FixedArray16blit__to_2einnerGyE(self, dst, len, src_offset, dst_offset) {
  let _tmp;
  if (len >= 0) {
    let _tmp$2;
    const _p = self.length;
    if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
      const _p$2 = dst.length;
      _tmp$2 = dst_offset >= 0 && dst_offset <= (_p$2 - len | 0);
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    _M0MPC15array10FixedArray12unsafe__blitGyE(dst, dst_offset, self, src_offset, len);
    return;
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$4 = ", dst.length = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst.length);
    const _p$5 = ", self.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.length);
    $panic(_string_builder.val);
    return;
  }
}
function _M0MPC15array10FixedArray4copyGjE(self) {
  const len = self.length;
  return len === 0 ? [] : _M0MPC15array10FixedArray23make__and__blit_2einnerGjE(self, len, 0 >>> 0 < self.length ? self[0] : $oob(), len, 0, 0);
}
function _M0MPC16double6Double5clamp(self, min, max) {
  return min <= max ? (self < min ? min : self > max ? max : self) : $panic();
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0MPC14char4Char7to__hex(char) {
  const code = char;
  return code >= 0 && code <= 255 ? _M0MPC14byte4Byte7to__hex(code & 255) : code <= 65535 ? `${_M0MPC14byte4Byte7to__hex(code >> 8 & 255)}${_M0MPC14byte4Byte7to__hex(code & 255)}` : `${_M0MPC14byte4Byte7to__hex(code >> 16 & 255)}${_M0MPC14byte4Byte7to__hex(code >> 8 & 255)}${_M0MPC14byte4Byte7to__hex(code & 255)}`;
}
function _M0MPC14char4Char11is__control(self) {
  return self >= 0 && self <= 31 ? true : self >= 127 && self <= 159;
}
function _M0MPC14char4Char13is__printable(self) {
  if (_M0MPC14char4Char11is__control(self)) {
    return false;
  }
  const self$2 = self;
  _L: {
    _L$2: {
      if (self$2 >= 57344 && self$2 <= 63743) {
        break _L$2;
      } else {
        if (self$2 >= 983040 && self$2 <= 1048573) {
          break _L$2;
        } else {
          if (self$2 >= 1048576 && self$2 <= 1114109) {
            break _L$2;
          }
        }
      }
      break _L;
    }
    return false;
  }
  _L$2: {
    _L$3: {
      if (self$2 === 173) {
        break _L$3;
      } else {
        if (self$2 >= 1536 && self$2 <= 1541) {
          break _L$3;
        } else {
          if (self$2 === 1564) {
            break _L$3;
          } else {
            if (self$2 === 1757) {
              break _L$3;
            } else {
              if (self$2 === 1807) {
                break _L$3;
              } else {
                if (self$2 >= 2192 && self$2 <= 2193) {
                  break _L$3;
                } else {
                  if (self$2 === 2274) {
                    break _L$3;
                  } else {
                    if (self$2 === 6158) {
                      break _L$3;
                    } else {
                      if (self$2 >= 8203 && self$2 <= 8207) {
                        break _L$3;
                      } else {
                        if (self$2 >= 8234 && self$2 <= 8238) {
                          break _L$3;
                        } else {
                          if (self$2 >= 8288 && self$2 <= 8292) {
                            break _L$3;
                          } else {
                            if (self$2 >= 8294 && self$2 <= 8303) {
                              break _L$3;
                            } else {
                              if (self$2 === 65279) {
                                break _L$3;
                              } else {
                                if (self$2 >= 65529 && self$2 <= 65531) {
                                  break _L$3;
                                } else {
                                  if (self$2 === 69821) {
                                    break _L$3;
                                  } else {
                                    if (self$2 === 69837) {
                                      break _L$3;
                                    } else {
                                      if (self$2 >= 78896 && self$2 <= 78911) {
                                        break _L$3;
                                      } else {
                                        if (self$2 >= 113824 && self$2 <= 113827) {
                                          break _L$3;
                                        } else {
                                          if (self$2 >= 119155 && self$2 <= 119162) {
                                            break _L$3;
                                          } else {
                                            if (self$2 === 917505) {
                                              break _L$3;
                                            } else {
                                              if (self$2 >= 917536 && self$2 <= 917631) {
                                                break _L$3;
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L$2;
    }
    return false;
  }
  if (55296 <= self$2 && self$2 <= 57343) {
    return false;
  }
  if (self$2 === 8232 || self$2 === 8233) {
    return false;
  }
  _L$3: {
    _L$4: {
      if (self$2 >= 64976 && self$2 <= 65007) {
        break _L$4;
      } else {
        if (self$2 >= 65534 && self$2 <= 65535) {
          break _L$4;
        } else {
          if (self$2 >= 131070 && self$2 <= 131071) {
            break _L$4;
          } else {
            if (self$2 >= 196606 && self$2 <= 196607) {
              break _L$4;
            } else {
              if (self$2 >= 262142 && self$2 <= 262143) {
                break _L$4;
              } else {
                if (self$2 >= 327678 && self$2 <= 327679) {
                  break _L$4;
                } else {
                  if (self$2 >= 393214 && self$2 <= 393215) {
                    break _L$4;
                  } else {
                    if (self$2 >= 458750 && self$2 <= 458751) {
                      break _L$4;
                    } else {
                      if (self$2 >= 524286 && self$2 <= 524287) {
                        break _L$4;
                      } else {
                        if (self$2 >= 589822 && self$2 <= 589823) {
                          break _L$4;
                        } else {
                          if (self$2 >= 655358 && self$2 <= 655359) {
                            break _L$4;
                          } else {
                            if (self$2 >= 720894 && self$2 <= 720895) {
                              break _L$4;
                            } else {
                              if (self$2 >= 786430 && self$2 <= 786431) {
                                break _L$4;
                              } else {
                                if (self$2 >= 851966 && self$2 <= 851967) {
                                  break _L$4;
                                } else {
                                  if (self$2 >= 917502 && self$2 <= 917503) {
                                    break _L$4;
                                  } else {
                                    if (self$2 >= 983038 && self$2 <= 983039) {
                                      break _L$4;
                                    } else {
                                      if (self$2 >= 1048574 && self$2 <= 1048575) {
                                        break _L$4;
                                      } else {
                                        if (self$2 >= 1114110 && self$2 <= 1114111) {
                                          break _L$4;
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L$3;
    }
    return false;
  }
  return true;
}
function _M0MPC14char4Char18escape__to_2einner(self, logger, quote) {
  if (quote) {
    logger.method_table.method_3(logger.self, 39);
  }
  _L: {
    _L$2: {
      if (self === 39) {
        break _L$2;
      } else {
        if (self === 92) {
          break _L$2;
        } else {
          if (self === 10) {
            logger.method_table.method_0(logger.self, "\\n");
          } else {
            if (self === 13) {
              logger.method_table.method_0(logger.self, "\\r");
            } else {
              if (self === 8) {
                logger.method_table.method_0(logger.self, "\\b");
              } else {
                if (self === 9) {
                  logger.method_table.method_0(logger.self, "\\t");
                } else {
                  if (self >= 32 && self <= 126) {
                    logger.method_table.method_3(logger.self, self);
                  } else {
                    if (!_M0MPC14char4Char13is__printable(self)) {
                      logger.method_table.method_0(logger.self, "\\u{");
                      logger.method_table.method_4(logger.self, { self: _M0MPC14char4Char7to__hex(self), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
                      logger.method_table.method_0(logger.self, "}");
                    } else {
                      logger.method_table.method_3(logger.self, self);
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L;
    }
    logger.method_table.method_3(logger.self, 92);
    logger.method_table.method_3(logger.self, self);
  }
  if (quote) {
    logger.method_table.method_3(logger.self, 39);
    return;
  } else {
    return;
  }
}
function _M0MPC14char4Char14escape_2einner(self, quote) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPC14char4Char18escape__to_2einner(self, { self: buf, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger }, quote);
  return buf.val;
}
function _M0MPC15array10FixedArray17blit__from__bytes(self, bytes_offset, src, src_offset, length) {
  const len1 = self.length;
  const len2 = src.length;
  if (length >= 0 && (bytes_offset >= 0 && (bytes_offset <= len1 && (length <= (len1 - bytes_offset | 0) && (src_offset >= 0 && (src_offset <= len2 && length <= (len2 - src_offset | 0))))))) {
    _M0MPC15array10FixedArray12unsafe__blitGyE(self, bytes_offset, src, src_offset, length);
    return;
  } else {
    $panic();
    return;
  }
}
function _M0MPC15array12MutArrayView4swapGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView4swapGdE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView5sliceGdE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGdE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView14rev__in__placeGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MPC15array12MutArrayView14rev__in__placeGdE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__get__limit(len) {
  let _tmp = len;
  let _tmp$2 = 0;
  while (true) {
    const len$2 = _tmp;
    const limit = _tmp$2;
    if (len$2 > 0) {
      _tmp = len$2 / 2 | 0;
      _tmp$2 = limit + 1 | 0;
      continue;
    } else {
      return limit;
    }
  }
}
function _M0FPB19fixed__bubble__sortGsE(arr) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && _M0IP016_24default__implPB7Compare2gtGsE(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0])) {
          _M0MPC15array12MutArrayView4swapGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB19fixed__bubble__sortGdE(arr) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && arr.buf[arr.start + (j - 1 | 0) | 0] > arr.buf[arr.start + j | 0]) {
          _M0MPC15array12MutArrayView4swapGdE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__choose__pivotN7sort__2S2433GsE(_env, a, b) {
  const arr = _env._1;
  const swaps = _env._0;
  if (_M0IP016_24default__implPB7Compare2gtGsE(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0])) {
    _M0MPC15array12MutArrayView4swapGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB20fixed__choose__pivotN7sort__3S2434GsE(_env, a, b, c) {
  _M0FPB20fixed__choose__pivotN7sort__2S2433GsE(_env, a, b);
  _M0FPB20fixed__choose__pivotN7sort__2S2433GsE(_env, b, c);
  _M0FPB20fixed__choose__pivotN7sort__2S2433GsE(_env, a, b);
}
function _M0FPB20fixed__choose__pivotN7sort__2S2451GdE(_env, a, b) {
  const arr = _env._1;
  const swaps = _env._0;
  if (arr.buf[arr.start + a | 0] > arr.buf[arr.start + b | 0]) {
    _M0MPC15array12MutArrayView4swapGdE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB20fixed__choose__pivotN7sort__3S2452GdE(_env, a, b, c) {
  _M0FPB20fixed__choose__pivotN7sort__2S2451GdE(_env, a, b);
  _M0FPB20fixed__choose__pivotN7sort__2S2451GdE(_env, b, c);
  _M0FPB20fixed__choose__pivotN7sort__2S2451GdE(_env, a, b);
}
function _M0FPB20fixed__choose__pivotGsE(arr) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    const _env = { _0: swaps, _1: arr };
    if (len > 50) {
      _M0FPB20fixed__choose__pivotN7sort__3S2434GsE(_env, a - 1 | 0, a, a + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S2434GsE(_env, b - 1 | 0, b, b + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S2434GsE(_env, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB20fixed__choose__pivotN7sort__3S2434GsE(_env, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB20fixed__choose__pivotGdE(arr) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    const _env = { _0: swaps, _1: arr };
    if (len > 50) {
      _M0FPB20fixed__choose__pivotN7sort__3S2452GdE(_env, a - 1 | 0, a, a + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S2452GdE(_env, b - 1 | 0, b, b + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S2452GdE(_env, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB20fixed__choose__pivotN7sort__3S2452GdE(_env, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGdE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB17fixed__sift__downGsE(arr, index) {
  const len = arr.end - arr.start | 0;
  let _tmp = index;
  let _tmp$2 = (Math.imul(index, 2) | 0) + 1 | 0;
  while (true) {
    const index$2 = _tmp;
    const child = _tmp$2;
    if (child < len) {
      const child$2 = (child + 1 | 0) < len && _M0IP016_24default__implPB7Compare2ltGsE(arr.buf[arr.start + child | 0], arr.buf[arr.start + (child + 1 | 0) | 0]) ? child + 1 | 0 : child;
      if (_M0IP016_24default__implPB7Compare2geGsE(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child$2 | 0])) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, index$2, child$2);
      _tmp = child$2;
      _tmp$2 = (Math.imul(child$2, 2) | 0) + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__sift__downGdE(arr, index) {
  const len = arr.end - arr.start | 0;
  let _tmp = index;
  let _tmp$2 = (Math.imul(index, 2) | 0) + 1 | 0;
  while (true) {
    const index$2 = _tmp;
    const child = _tmp$2;
    if (child < len) {
      const child$2 = (child + 1 | 0) < len && arr.buf[arr.start + child | 0] < arr.buf[arr.start + (child + 1 | 0) | 0] ? child + 1 | 0 : child;
      if (arr.buf[arr.start + index$2 | 0] >= arr.buf[arr.start + child$2 | 0]) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGdE(arr, index$2, child$2);
      _tmp = child$2;
      _tmp$2 = (Math.imul(child$2, 2) | 0) + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__heap__sortGsE(arr) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB17fixed__sift__downGsE(arr, i);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, 0, i);
      _M0FPB17fixed__sift__downGsE(_M0MPC15array12MutArrayView5sliceGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, 0, i), 0);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__heap__sortGdE(arr) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB17fixed__sift__downGdE(arr, i);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGdE(arr, 0, i);
      _M0FPB17fixed__sift__downGdE(_M0MPC15array12MutArrayView5sliceGdE(arr, 0, i), 0);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB16fixed__partitionGsE(arr, pivot_index) {
  _M0MPC15array12MutArrayView4swapGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (_M0IP016_24default__implPB7Compare2ltGsE(arr.buf[arr.start + j | 0], pivot)) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB16fixed__partitionGdE(arr, pivot_index) {
  _M0MPC15array12MutArrayView4swapGdE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (arr.buf[arr.start + j | 0] < pivot) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGdE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGdE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB24fixed__try__bubble__sortGsE(arr) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && _M0IP016_24default__implPB7Compare2gtGsE(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0])) {
          _M0MPC15array12MutArrayView4swapGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB24fixed__try__bubble__sortGdE(arr) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && arr.buf[arr.start + (j - 1 | 0) | 0] > arr.buf[arr.start + j | 0]) {
          _M0MPC15array12MutArrayView4swapGdE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB18fixed__quick__sortGsE(arr, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB19fixed__bubble__sortGsE(arr$2);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB17fixed__heap__sortGsE(arr$2);
      return undefined;
    }
    const _bind = _M0FPB20fixed__choose__pivotGsE(arr$2);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB24fixed__try__bubble__sortGsE(arr$2)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB16fixed__partitionGsE(arr$2, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p$2 = _Some;
      if (_p$2 === arr$2.buf[arr$2.start + _pivot | 0]) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && _p$2 === arr$2.buf[arr$2.start + i$2 | 0]) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB18fixed__quick__sortGsE(left, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB18fixed__quick__sortGsE(right, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0FPB18fixed__quick__sortGdE(arr, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB19fixed__bubble__sortGdE(arr$2);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB17fixed__heap__sortGdE(arr$2);
      return undefined;
    }
    const _bind = _M0FPB20fixed__choose__pivotGdE(arr$2);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB24fixed__try__bubble__sortGdE(arr$2)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB16fixed__partitionGdE(arr$2, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2.$tag === 1) {
      const _Some = pred$2;
      const _p$2 = _Some._0;
      if (_p$2 === arr$2.buf[arr$2.start + _pivot | 0]) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && _p$2 === arr$2.buf[arr$2.start + i$2 | 0]) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGdE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGdE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGdE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB18fixed__quick__sortGdE(left, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = new _M0DTPC16option6OptionGdE4Some(arr$2.buf[arr$2.start + _pivot | 0]);
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB18fixed__quick__sortGdE(right, new _M0DTPC16option6OptionGdE4Some(arr$2.buf[arr$2.start + _pivot | 0]), limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView4sortGsE(self) {
  _M0FPB18fixed__quick__sortGsE(self, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array12MutArrayView4sortGdE(self) {
  _M0FPB18fixed__quick__sortGdE(self, _M0DTPC16option6OptionGdE4None__, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0FPB23fixed__bubble__sort__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__2S2649GRP38404_2d3212griddiagnose8analysis12PhaseReadingE(_env, a, b) {
  const swaps = _env._2;
  const cmp = _env._1;
  const arr = _env._0;
  if (cmp(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0]) > 0) {
    _M0MPC15array12MutArrayView4swapGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__3S2650GRP38404_2d3212griddiagnose8analysis12PhaseReadingE(_env, a, b, c) {
  _M0FPB24fixed__choose__pivot__byN7sort__2S2649GRP38404_2d3212griddiagnose8analysis12PhaseReadingE(_env, a, b);
  _M0FPB24fixed__choose__pivot__byN7sort__2S2649GRP38404_2d3212griddiagnose8analysis12PhaseReadingE(_env, b, c);
  _M0FPB24fixed__choose__pivot__byN7sort__2S2649GRP38404_2d3212griddiagnose8analysis12PhaseReadingE(_env, a, b);
}
function _M0FPB24fixed__choose__pivot__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    const _env = { _0: arr, _1: cmp, _2: swaps };
    if (len > 50) {
      _M0FPB24fixed__choose__pivot__byN7sort__3S2650GRP38404_2d3212griddiagnose8analysis12PhaseReadingE(_env, a - 1 | 0, a, a + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S2650GRP38404_2d3212griddiagnose8analysis12PhaseReadingE(_env, b - 1 | 0, b, b + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S2650GRP38404_2d3212griddiagnose8analysis12PhaseReadingE(_env, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB24fixed__choose__pivot__byN7sort__3S2650GRP38404_2d3212griddiagnose8analysis12PhaseReadingE(_env, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB21fixed__sift__down__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, index, cmp) {
  const len = arr.end - arr.start | 0;
  let _tmp = index;
  let _tmp$2 = (Math.imul(index, 2) | 0) + 1 | 0;
  while (true) {
    const index$2 = _tmp;
    const child = _tmp$2;
    if (child < len) {
      const child$2 = (child + 1 | 0) < len && cmp(arr.buf[arr.start + child | 0], arr.buf[arr.start + (child + 1 | 0) | 0]) < 0 ? child + 1 | 0 : child;
      if (cmp(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child$2 | 0]) >= 0) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, index$2, child$2);
      _tmp = child$2;
      _tmp$2 = (Math.imul(child$2, 2) | 0) + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__heap__sort__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB21fixed__sift__down__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, i, cmp);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, 0, i);
      _M0FPB21fixed__sift__down__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(_M0MPC15array12MutArrayView5sliceGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, 0, i), 0, cmp);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__partition__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, cmp, pivot_index) {
  _M0MPC15array12MutArrayView4swapGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (cmp(arr.buf[arr.start + j | 0], pivot) < 0) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB28fixed__try__bubble__sort__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB22fixed__quick__sort__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr, cmp, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB23fixed__bubble__sort__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr$2, cmp);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB21fixed__heap__sort__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr$2, cmp);
      return undefined;
    }
    const _bind = _M0FPB24fixed__choose__pivot__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr$2, cmp);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB28fixed__try__bubble__sort__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr$2, cmp)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB20fixed__partition__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr$2, cmp, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p$2 = _Some;
      if (cmp(_p$2, arr$2.buf[arr$2.start + _pivot | 0]) === 0) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && cmp(_p$2, arr$2.buf[arr$2.start + i$2 | 0]) === 0) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB22fixed__quick__sort__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(left, cmp, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB22fixed__quick__sort__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(right, cmp, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView8sort__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(self, cmp) {
  _M0FPB22fixed__quick__sort__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(self, cmp, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array4sortGsE(self) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView4sortGsE(new _M0TPB12MutArrayViewGsE(self.buf, 0, _bind));
}
function _M0MPC15array5Array4sortGdE(self) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView4sortGdE(new _M0TPB12MutArrayViewGdE(self.buf, 0, _bind));
}
function _M0MPC15array5Array8sort__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(self, cmp) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView8sort__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(new _M0TPB12MutArrayViewGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(self.buf, 0, _bind), cmp);
}
function _M0MPC15array5Array12unsafe__blitGRP38404_2d3212griddiagnose5model9CandidateE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP38404_2d3212griddiagnose8analysis20EvidenceContributionEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array4makeGiE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGiE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array4makeGdE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGdE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array4makeGbE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGbE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array3popGiE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0MPC15array5Array3popGRPC14json10WriteFrameE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0MPC15array5Array4copyGRP38404_2d3212griddiagnose5model9CandidateE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGRP38404_2d3212griddiagnose5model9CandidateE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(len);
  _M0MPC15array5Array12unsafe__blitGRP38404_2d3212griddiagnose5model9CandidateE(arr, 0, self, 0, len);
  return arr;
}
function _M0MPC15array5Array3getGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(self, index) {
  const len = self.len;
  return index >= 0 && index < len ? self.buf[index] : undefined;
}
function _M0MPC15array5Array3getGdE(self, index) {
  const len = self.len;
  return index >= 0 && index < len ? new _M0DTPC16option6OptionGdE4Some(self.buf[index]) : _M0DTPC16option6OptionGdE4None__;
}
function _M0MPC15array5Array8containsGsE(self, value) {
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (v === value) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return false;
    }
  }
}
function _M0MPC15array5Array4joinGsE(self, separator) {
  return _M0MPC15array9ArrayView4joinGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), separator);
}
function _M0FPC28internal7strconv10range__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv15range__err__str));
}
function _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE() {
  return new _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE() {
  return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGdE() {
  return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(self, init, f) {
  let _tmp = self;
  let _tmp$2 = init;
  let _tmp$3 = 0;
  while (true) {
    const str = _tmp;
    const ret = _tmp$2;
    const len = _tmp$3;
    _L: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          _tmp = _x$2;
          _tmp$2 = f(_x - 48 | 0, ret);
          _tmp$3 = len + 1 | 0;
          continue;
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            _tmp = _x$2;
            continue;
          } else {
            break _L;
          }
        }
      } else {
        break _L;
      }
    }
    return { _0: str, _1: ret, _2: len };
  }
}
function _M0FPC28internal7strconv13parse__digits(s, x) {
  return _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s, x, (digit, acc) => BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0))));
}
function _M0FPC28internal7strconv20try__parse__19digits(s, x) {
  let x$2 = x;
  let len = 0;
  let _tmp = s;
  while (true) {
    const s$2 = _tmp;
    let s$3;
    _L: {
      if ((s$2.end - s$2.start | 0) >= 1) {
        const _x = s$2.str.charCodeAt(s$2.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
          if (BigInt.asUintN(64, x$2) < BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
            len = len + 1 | 0;
            x$2 = BigInt.asUintN(64, BigInt.asUintN(64, x$2 * 10n) + BigInt.asUintN(64, BigInt((_x - 48 | 0) >>> 0)));
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        }
      } else {
        s$3 = s$2;
        break _L;
      }
    }
    return { _0: s$3, _1: x$2, _2: len };
  }
}
function _M0FPC28internal7strconv17parse__scientific(s) {
  let s$2 = s;
  let neg_exp = false;
  let rest;
  let ch;
  _L: {
    _L$2: {
      const _bind = s$2;
      if ((_bind.end - _bind.start | 0) >= 1) {
        const _x = _bind.str.charCodeAt(_bind.start);
        switch (_x) {
          case 43: {
            const _x$2 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$2;
            ch = _x;
            break _L$2;
          }
          case 45: {
            const _x$3 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$3;
            ch = _x;
            break _L$2;
          }
        }
      }
      break _L;
    }
    neg_exp = ch === 45;
    s$2 = rest;
  }
  _L$2: {
    const _bind = s$2;
    if ((_bind.end - _bind.start | 0) >= 1) {
      const _x = _bind.str.charCodeAt(_bind.start);
      if (_x >= 48 && _x <= 57) {
        const _bind$2 = _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s$2, _M0FPC28internal7strconv17parse__scientificN8exp__numS3662, (digit, exp_num) => BigInt.asIntN(64, exp_num) < BigInt.asIntN(64, 65536n) ? BigInt.asUintN(64, BigInt.asUintN(64, 10n * exp_num) + BigInt.asUintN(64, BigInt(digit))) : exp_num);
        const _s = _bind$2._0;
        const _exp_num = _bind$2._1;
        return neg_exp ? { _0: _s, _1: BigInt.asUintN(64, -_exp_num) } : { _0: _s, _1: _exp_num };
      } else {
        break _L$2;
      }
    } else {
      break _L$2;
    }
  }
  return undefined;
}
function _M0FPC28internal7strconv13parse__number(s) {
  let s$2;
  let negative;
  _L: {
    let rest;
    _L$2: {
      if ((s.end - s.start | 0) >= 1) {
        const _x = s.str.charCodeAt(s.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            s$2 = _x$2;
            negative = true;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            rest = _x$3;
            break _L$2;
          }
          default: {
            rest = s;
            break _L$2;
          }
        }
      } else {
        rest = s;
        break _L$2;
      }
    }
    s$2 = rest;
    negative = false;
    break _L;
  }
  if ((s$2.end - s$2.start | 0) === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  const _bind = _M0FPC28internal7strconv13parse__digits(s$2, 0n);
  const _s = _bind._0;
  const _mantissa = _bind._1;
  const _consumed = _bind._2;
  let mantissa = _mantissa;
  let s$3 = _s;
  let n_digits = _consumed;
  let n_after_dot = 0;
  let exponent = 0n;
  const _bind$2 = s$3;
  if ((_bind$2.end - _bind$2.start | 0) >= 1) {
    const _x = _bind$2.str.charCodeAt(_bind$2.start);
    if (_x === 46) {
      const _x$2 = new _M0TPC16string10StringView(_bind$2.str, _bind$2.start + 1 | 0, _bind$2.end);
      s$3 = _x$2;
      const _bind$3 = _M0FPC28internal7strconv13parse__digits(s$3, mantissa);
      const _new_s = _bind$3._0;
      const _new_mantissa = _bind$3._1;
      const _consumed_digit = _bind$3._2;
      s$3 = _new_s;
      mantissa = _new_mantissa;
      n_after_dot = _consumed_digit;
      exponent = BigInt.asUintN(64, -BigInt.asUintN(64, BigInt(n_after_dot)));
    }
  }
  n_digits = n_digits + n_after_dot | 0;
  if (n_digits === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  let exp_number = 0n;
  let rest;
  _L$2: {
    _L$3: {
      const _bind$3 = s$3;
      if ((_bind$3.end - _bind$3.start | 0) >= 1) {
        const _x = _bind$3.str.charCodeAt(_bind$3.start);
        switch (_x) {
          case 101: {
            const _x$2 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$2;
            break _L$3;
          }
          case 69: {
            const _x$3 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$3;
            break _L$3;
          }
        }
      }
      break _L$2;
    }
    const _bind$3 = _M0FPC28internal7strconv17parse__scientific(rest);
    let _bind$4;
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$3;
      _bind$4 = _Some;
    }
    const _new_s = _bind$4._0;
    const _exp_number_val = _bind$4._1;
    s$3 = _new_s;
    exp_number = _exp_number_val;
    exponent = BigInt.asUintN(64, exponent + exp_number);
  }
  const _bind$3 = s$3;
  if ((_bind$3.end - _bind$3.start | 0) === 0) {
    if (n_digits <= 19) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, false));
    }
    n_digits = n_digits - 19 | 0;
    let many_digits = false;
    let _tmp = s.str;
    let _tmp$2 = s.start;
    let _tmp$3 = s.end;
    _L$3: while (true) {
      const s_str = _tmp;
      const s_start = _tmp$2;
      const s_end = _tmp$3;
      _L$4: {
        let rest$2;
        let ch;
        _L$5: {
          if ((s_end - s_start | 0) >= 1) {
            const _x = s_str.charCodeAt(s_start);
            switch (_x) {
              case 48: {
                const _x$2 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$2;
                ch = _x;
                break _L$5;
              }
              case 46: {
                const _x$3 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$3;
                ch = _x;
                break _L$5;
              }
              default: {
                break _L$4;
              }
            }
          } else {
            break _L$4;
          }
        }
        n_digits = n_digits - ((ch - 46 | 0) / 2 | 0) | 0;
        _tmp = rest$2.str;
        _tmp$2 = rest$2.start;
        _tmp$3 = rest$2.end;
        continue;
      }
      break;
    }
    if (n_digits > 0) {
      many_digits = true;
      mantissa = 0n;
      const _bind$4 = _M0FPC28internal7strconv20try__parse__19digits(s, mantissa);
      const _s$2 = _bind$4._0;
      const _new_mantissa = _bind$4._1;
      const _consumed_digit = _bind$4._2;
      mantissa = _new_mantissa;
      let _tmp$4;
      if (BigInt.asUintN(64, mantissa) >= BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
        _tmp$4 = _consumed_digit;
      } else {
        if (_M0MPC16string6String24char__length__ge_2einner(_s$2.str, 1, _s$2.start, _s$2.end)) {
          const _tmp$5 = _s$2.str;
          const _bind$5 = _M0MPC16string6String29offset__of__nth__char_2einner(_s$2.str, 1, _s$2.start, _s$2.end);
          let _tmp$6;
          if (_bind$5 === undefined) {
            _tmp$6 = _s$2.end;
          } else {
            const _Some = _bind$5;
            _tmp$6 = _Some;
          }
          const _x = new _M0TPC16string10StringView(_tmp$5, _tmp$6, _s$2.end);
          const _bind$6 = _M0FPC28internal7strconv20try__parse__19digits(_x, mantissa);
          const _new_mantissa$2 = _bind$6._1;
          const _consumed_digit$2 = _bind$6._2;
          mantissa = _new_mantissa$2;
          _tmp$4 = _consumed_digit$2;
        } else {
          return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
        }
      }
      exponent = BigInt.asUintN(64, BigInt(_tmp$4));
      exponent = BigInt.asUintN(64, exponent + exp_number);
    }
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, many_digits));
  } else {
    return _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE();
  }
}
function _M0FPC28internal7strconv15parse__inf__nan(rest) {
  let pos;
  let rest$2;
  _L: {
    let rest$3;
    _L$2: {
      if ((rest.end - rest.start | 0) >= 1) {
        const _x = rest.str.charCodeAt(rest.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            pos = false;
            rest$2 = _x$2;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            rest$3 = _x$3;
            break _L$2;
          }
          default: {
            rest$3 = rest;
            break _L$2;
          }
        }
      } else {
        rest$3 = rest;
        break _L$2;
      }
    }
    pos = true;
    rest$2 = rest$3;
    break _L;
  }
  let _cursor_305 = 0;
  const _input_end_307 = rest$2.end - rest$2.start | 0;
  let _accept_state_308 = -1;
  let _match_end_309 = -1;
  let _labelled_block_result;
  _L$2: {
    let _labelled_block_result$2;
    _L$3: {
      if ((_cursor_305 + 2 | 0) < _input_end_307) {
        let _labelled_block_result$3;
        _L$4: {
          let _labelled_block_result$4;
          _L$5: {
            const _next_char_330 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_330 < 79) {
              if (_next_char_330 < 74) {
                if (_next_char_330 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$4;
                }
              } else {
                if (_next_char_330 > 77) {
                  _labelled_block_result$4 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              if (_next_char_330 > 104) {
                if (_next_char_330 < 110) {
                  if (_next_char_330 < 106) {
                    _labelled_block_result$3 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_330 > 110) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$5;
          _L$6: {
            const _next_char_328 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_328 < 66) {
              if (_next_char_328 < 65) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$5 = undefined;
                break _L$6;
              }
            } else {
              if (_next_char_328 > 96) {
                if (_next_char_328 < 98) {
                  _labelled_block_result$5 = undefined;
                  break _L$6;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_326 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_326 < 79) {
              if (_next_char_326 < 78) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_326 > 109) {
                if (_next_char_326 < 111) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if (_cursor_305 < _input_end_307) {
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _accept_state_308 = 0;
            _match_end_309 = _cursor_305;
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        let _labelled_block_result$4;
        _L$5: {
          const _next_char_324 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
          _cursor_305 = _cursor_305 + 1 | 0;
          if (_next_char_324 < 79) {
            if (_next_char_324 < 78) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$4 = undefined;
              break _L$5;
            }
          } else {
            if (_next_char_324 > 109) {
              if (_next_char_324 < 111) {
                _labelled_block_result$4 = undefined;
                break _L$5;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        let _labelled_block_result$5;
        _L$6: {
          const _next_char_322 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
          _cursor_305 = _cursor_305 + 1 | 0;
          if (_next_char_322 < 71) {
            if (_next_char_322 < 70) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$5 = undefined;
              break _L$6;
            }
          } else {
            if (_next_char_322 > 101) {
              if (_next_char_322 < 103) {
                _labelled_block_result$5 = undefined;
                break _L$6;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        if (_cursor_305 < _input_end_307) {
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_320 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_320 < 74) {
              if (_next_char_320 < 73) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_320 > 104) {
                if (_next_char_320 < 106) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if ((_cursor_305 + 3 | 0) < _input_end_307) {
            let _labelled_block_result$7;
            _L$8: {
              const _next_char_318 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_318 < 79) {
                if (_next_char_318 < 78) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$7 = undefined;
                  break _L$8;
                }
              } else {
                if (_next_char_318 > 109) {
                  if (_next_char_318 < 111) {
                    _labelled_block_result$7 = undefined;
                    break _L$8;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$8;
            _L$9: {
              const _next_char_316 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_316 < 74) {
                if (_next_char_316 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$8 = undefined;
                  break _L$9;
                }
              } else {
                if (_next_char_316 > 104) {
                  if (_next_char_316 < 106) {
                    _labelled_block_result$8 = undefined;
                    break _L$9;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$9;
            _L$10: {
              const _next_char_314 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_314 < 85) {
                if (_next_char_314 < 84) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$9 = undefined;
                  break _L$10;
                }
              } else {
                if (_next_char_314 > 115) {
                  if (_next_char_314 < 117) {
                    _labelled_block_result$9 = undefined;
                    break _L$10;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$10;
            _L$11: {
              const _next_char_312 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_312 < 90) {
                if (_next_char_312 < 89) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$10 = undefined;
                  break _L$11;
                }
              } else {
                if (_next_char_312 > 120) {
                  if (_next_char_312 < 122) {
                    _labelled_block_result$10 = undefined;
                    break _L$11;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            if (_cursor_305 < _input_end_307) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$3;
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result$2 = undefined;
          break _L$3;
        }
      } else {
        _labelled_block_result = undefined;
        break _L$2;
      }
    }
    _accept_state_308 = 1;
    _match_end_309 = _cursor_305;
    _labelled_block_result = undefined;
    break _L$2;
  }
  const _bind = _accept_state_308;
  switch (_bind) {
    case 0: {
      return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double14not__a__number);
    }
    case 1: {
      return pos ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double8infinity) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double13neg__infinity);
    }
    default: {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  }
}
function _M0FPC28internal7strconv12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC28internal7strconv12checked__mulN6constrS3790;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  if (BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient)) {
    return undefined;
  }
  return BigInt.asUintN(64, a * b);
}
function _M0FPC28internal7strconv17check__underscore(str) {
  if (_M0MPC16string10StringView20contains__code__unit(str, 95)) {
    let rest;
    if ((str.end - str.start | 0) >= 1) {
      const _x = str.str.charCodeAt(str.start);
      switch (_x) {
        case 43: {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$2;
          break;
        }
        case 45: {
          const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$3;
          break;
        }
        default: {
          rest = str;
        }
      }
    } else {
      rest = str;
    }
    let rest$2;
    let allow_underscore;
    let hex;
    _L: {
      let _cursor_223 = 0;
      const _input_end_225 = rest.end - rest.start | 0;
      let _accept_state_226 = -1;
      let _match_end_227 = -1;
      let _labelled_block_result;
      _L$2: {
        if ((_cursor_223 + 1 | 0) < _input_end_225) {
          if (rest.str.charCodeAt(rest.start + _cursor_223 | 0) === 48) {
            _cursor_223 = _cursor_223 + 1 | 0;
            let _labelled_block_result$2;
            _L$3: {
              let _labelled_block_result$3;
              _L$4: {
                let _labelled_block_result$4;
                _L$5: {
                  const _next_char_229 = rest.str.charCodeAt(rest.start + _cursor_223 | 0);
                  _cursor_223 = _cursor_223 + 1 | 0;
                  if (_next_char_229 < 89) {
                    if (_next_char_229 < 79) {
                      if (_next_char_229 === 66) {
                        _labelled_block_result$2 = undefined;
                        break _L$3;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      if (_next_char_229 > 79) {
                        if (_next_char_229 < 88) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$5;
                        }
                      } else {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      }
                    }
                  } else {
                    if (_next_char_229 > 97) {
                      if (_next_char_229 < 112) {
                        if (_next_char_229 < 99) {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        } else {
                          if (_next_char_229 > 110) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        if (_next_char_229 > 119) {
                          if (_next_char_229 < 121) {
                            _labelled_block_result$4 = undefined;
                            break _L$5;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                }
                _accept_state_226 = 2;
                _match_end_227 = _cursor_223;
                _labelled_block_result = undefined;
                break _L$2;
              }
              _accept_state_226 = 1;
              _match_end_227 = _cursor_223;
              _labelled_block_result = undefined;
              break _L$2;
            }
            _accept_state_226 = 0;
            _match_end_227 = _cursor_223;
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result = undefined;
          break _L$2;
        }
      }
      const _bind = _accept_state_226;
      switch (_bind) {
        case 2: {
          const rest$3 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_227, _input_end_225);
          rest$2 = rest$3;
          allow_underscore = true;
          hex = true;
          break _L;
        }
        case 1: {
          const rest$4 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_227, _input_end_225);
          rest$2 = rest$4;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        case 0: {
          const rest$5 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_227, _input_end_225);
          rest$2 = rest$5;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        default: {
          rest$2 = rest;
          allow_underscore = false;
          hex = false;
          break _L;
        }
      }
    }
    let _tmp = rest$2.str;
    let _tmp$2 = rest$2.start;
    let _tmp$3 = rest$2.end;
    let _tmp$4 = allow_underscore;
    let _tmp$5 = false;
    while (true) {
      const rest_str = _tmp;
      const rest_start = _tmp$2;
      const rest_end = _tmp$3;
      const allow_underscore$2 = _tmp$4;
      const follow_underscore = _tmp$5;
      let rest$3;
      _L$2: {
        _L$3: {
          let rest$4;
          _L$4: {
            _L$5: {
              let rest$5;
              _L$6: {
                let rest$6;
                _L$7: {
                  if ((rest_end - rest_start | 0) === 0) {
                    return true;
                  } else {
                    if ((rest_end - rest_start | 0) === 1) {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        return false;
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    } else {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        if (allow_underscore$2 === false) {
                          return false;
                        } else {
                          const _bind = rest_start + 1 | 0;
                          _tmp$2 = _bind;
                          _tmp$4 = false;
                          _tmp$5 = true;
                          continue;
                        }
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
                _tmp = rest$6.str;
                _tmp$2 = rest$6.start;
                _tmp$3 = rest$6.end;
                _tmp$4 = true;
                _tmp$5 = false;
                continue;
              }
              _tmp = rest$5.str;
              _tmp$2 = rest$5.start;
              _tmp$3 = rest$5.end;
              _tmp$4 = true;
              _tmp$5 = false;
              continue;
            }
            return false;
          }
          _tmp = rest$4.str;
          _tmp$2 = rest$4.start;
          _tmp$3 = rest$4.end;
          _tmp$4 = false;
          _tmp$5 = false;
          continue;
        }
        return false;
      }
      _tmp = rest$3.str;
      _tmp$2 = rest$3.start;
      _tmp$3 = rest$3.end;
      _tmp$4 = false;
      _tmp$5 = false;
      continue;
    }
  } else {
    return true;
  }
}
function _M0FPC28internal7strconv14eisel__umul128(a, b) {
  const a_lo = BigInt.asUintN(64, a & 4294967295n);
  const a_hi = BigInt.asUintN(64, BigInt.asUintN(64, a) >> BigInt(32 & 63));
  const b_lo = BigInt.asUintN(64, b & 4294967295n);
  const b_hi = BigInt.asUintN(64, BigInt.asUintN(64, b) >> BigInt(32 & 63));
  const x = BigInt.asUintN(64, a_lo * b_lo);
  const y = BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_lo) + BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(32 & 63)));
  const z = BigInt.asUintN(64, BigInt.asUintN(64, a_lo * b_hi) + BigInt.asUintN(64, y & 4294967295n));
  const hi = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_hi) + BigInt.asUintN(64, BigInt.asUintN(64, y) >> BigInt(32 & 63))) + BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(32 & 63)));
  return new _M0TPC28internal7strconv12EiselProduct(BigInt.asUintN(64, a * b), hi);
}
function _M0FPC28internal7strconv20try__eisel__lemire64(mantissa, exponent, negative) {
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, 0n)) {
    return negative ? $i64_reinterpret_f64(9223372036854775808n) : 0;
  }
  if (BigInt.asIntN(64, exponent) < BigInt.asIntN(64, 18446744073709551268n) || BigInt.asIntN(64, exponent) > BigInt.asIntN(64, 347n)) {
    return _M0FPC16double14not__a__number;
  }
  const exponent$2 = Number(BigInt.asIntN(32, exponent)) | 0;
  const table_index = Math.imul(exponent$2 - -348 | 0, 2) | 0;
  const pow_hi = table_index >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[table_index] : $oob();
  const _p = table_index + 1 | 0;
  const pow_lo = _p >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[_p] : $oob();
  const pow_exp2 = 1 + (Math.imul(exponent$2, 108853) >> 15) | 0;
  const leading_zeros = $i64_clz(mantissa);
  const normalized = BigInt.asUintN(64, mantissa << BigInt(leading_zeros & 63));
  let result_exp2 = ((pow_exp2 + 63 | 0) + 1023 | 0) - leading_zeros | 0;
  const product = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_hi);
  let product_hi = product.hi;
  let product_lo = product.lo;
  if (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 511n) && BigInt.asUintN(64, BigInt.asUintN(64, product_lo + normalized)) < BigInt.asUintN(64, normalized)) {
    const wider = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_lo);
    let merged_hi = product_hi;
    const merged_lo = BigInt.asUintN(64, product_lo + wider.hi);
    if (BigInt.asUintN(64, merged_lo) < BigInt.asUintN(64, product_lo)) {
      merged_hi = BigInt.asUintN(64, merged_hi + 1n);
    }
    if (BigInt.asUintN(64, BigInt.asUintN(64, merged_hi & 511n)) === BigInt.asUintN(64, 511n) && (BigInt.asUintN(64, BigInt.asUintN(64, merged_lo + 1n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, wider.lo + normalized)) < BigInt.asUintN(64, normalized))) {
      return _M0FPC16double14not__a__number;
    }
    product_hi = merged_hi;
    product_lo = merged_lo;
  }
  const top_bit = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(63 & 63)))) | 0;
  let result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(top_bit + 9 & 63));
  result_exp2 = result_exp2 - (1 - top_bit | 0) | 0;
  if (BigInt.asUintN(64, product_lo) === BigInt.asUintN(64, 0n) && (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa & 3n)) === BigInt.asUintN(64, 1n))) {
    return _M0FPC16double14not__a__number;
  }
  result_mantissa = BigInt.asUintN(64, result_mantissa + BigInt.asUintN(64, result_mantissa & 1n));
  result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
  if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(53 & 63))) > BigInt.asUintN(64, 0n)) {
    result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
    result_exp2 = result_exp2 + 1 | 0;
  }
  if (result_exp2 <= 0 || result_exp2 >= 2047) {
    return _M0FPC16double14not__a__number;
  }
  const exponent_bits = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(result_exp2 >>> 0)) << BigInt(52 & 63));
  let result_bits = BigInt.asUintN(64, exponent_bits | BigInt.asUintN(64, result_mantissa & 4503599627370495n));
  if (negative) {
    result_bits = BigInt.asUintN(64, result_bits | 9223372036854775808n);
  }
  return $i64_reinterpret_f64(result_bits);
}
function _M0MPC28internal7strconv7Decimal9new__priv() {
  return new _M0TPC28internal7strconv7Decimal($makebytes(800, 0), 0, 0, false, false, 0);
}
function _M0MPC28internal7strconv7Decimal4trim(self) {
  while (true) {
    let _tmp;
    if (self.digits_num > 0) {
      const _tmp$2 = self.digits;
      const _tmp$3 = self.digits_num - 1 | 0;
      _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob()) === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      self.digits_num = self.digits_num - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (self.digits_num === 0) {
    self.decimal_point = 0;
    return;
  } else {
    return;
  }
}
function _M0FPC28internal7strconv26parse__decimal__from__view(str) {
  const d = _M0MPC28internal7strconv7Decimal9new__priv();
  let has_dp = false;
  let has_digits = false;
  let rest;
  _L: {
    _L$2: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            d.negative = true;
            rest = _x$2;
            break;
          }
          case 43: {
            rest = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            break;
          }
          default: {
            break _L$2;
          }
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    rest = str;
  }
  let rest$2;
  let _tmp = rest;
  while (true) {
    const rest$3 = _tmp;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$3.end - rest$3.start | 0) >= 1) {
          const _x = rest$3.str.charCodeAt(rest$3.start);
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
            _tmp = _x$2;
            continue;
          } else {
            if (_x === 46) {
              const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
              if (!has_dp) {
                has_dp = true;
                d.decimal_point = d.digits_num;
                _tmp = _x$2;
                continue;
              } else {
                const _bind = _M0FPC28internal7strconv11syntax__errGuE();
                if (_bind.$tag === 1) {
                  const _ok = _bind;
                  _ok._0;
                } else {
                  return _bind;
                }
              }
            } else {
              if (_x >= 48 && _x <= 57) {
                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                has_digits = true;
                if (_x === 48 && d.digits_num === 0) {
                  d.decimal_point = d.decimal_point - 1 | 0;
                  _tmp = _x$2;
                  continue;
                }
                if (d.digits_num < d.digits.length) {
                  const _tmp$2 = d.digits;
                  const _tmp$3 = d.digits_num;
                  if (_tmp$3 >>> 0 < _tmp$2.length) {
                    _tmp$2[_tmp$3] = (_x - 48 | 0) & 255;
                  } else {
                    $oob();
                  }
                  d.digits_num = d.digits_num + 1 | 0;
                } else {
                  if (!has_dp) {
                    d.overflowed = d.overflowed + 1 | 0;
                  }
                  if (_x !== 48) {
                    d.truncated = true;
                  }
                }
                _tmp = _x$2;
                continue;
              } else {
                rest$4 = rest$3;
                break _L$3;
              }
            }
          }
        } else {
          rest$4 = rest$3;
          break _L$3;
        }
        break _L$2;
      }
      rest$2 = rest$4;
      break;
    }
    continue;
  }
  if (has_digits) {
    if (!has_dp) {
      d.decimal_point = d.digits_num;
    }
    let rest$3;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$2.end - rest$2.start | 0) >= 1) {
          const _x = rest$2.str.charCodeAt(rest$2.start);
          switch (_x) {
            case 101: {
              const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$2;
              break _L$3;
            }
            case 69: {
              const _x$3 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$3;
              break _L$3;
            }
            default: {
              rest$3 = rest$2;
            }
          }
        } else {
          rest$3 = rest$2;
        }
        break _L$2;
      }
      let exp_sign = 1;
      let rest$5;
      if ((rest$4.end - rest$4.start | 0) >= 1) {
        const _x = rest$4.str.charCodeAt(rest$4.start);
        switch (_x) {
          case 43: {
            rest$5 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            break;
          }
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            exp_sign = -1;
            rest$5 = _x$2;
            break;
          }
          default: {
            rest$5 = rest$4;
          }
        }
      } else {
        rest$5 = rest$4;
      }
      _L$4: {
        _L$5: {
          if ((rest$5.end - rest$5.start | 0) >= 1) {
            const _x = rest$5.str.charCodeAt(rest$5.start);
            if (_x >= 48 && _x <= 57) {
              const effective_dp = d.decimal_point + d.overflowed | 0;
              const exp_limit = exp_sign > 0 ? (effective_dp < 311 ? 311 - effective_dp | 0 : 0) : effective_dp > -331 ? effective_dp + 331 | 0 : 0;
              let exp = 0;
              let rest$6;
              let _tmp$2 = rest$5;
              while (true) {
                const rest$7 = _tmp$2;
                let rest$8;
                _L$6: {
                  if ((rest$7.end - rest$7.start | 0) >= 1) {
                    const _x$2 = rest$7.str.charCodeAt(rest$7.start);
                    if (_x$2 === 95) {
                      const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                      _tmp$2 = _x$3;
                      continue;
                    } else {
                      if (_x$2 >= 48 && _x$2 <= 57) {
                        const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                        if (exp < exp_limit) {
                          exp = (Math.imul(exp, 10) | 0) + (_x$2 - 48 | 0) | 0;
                          if (exp > exp_limit) {
                            exp = exp_limit;
                          }
                        }
                        _tmp$2 = _x$3;
                        continue;
                      } else {
                        rest$8 = rest$7;
                        break _L$6;
                      }
                    }
                  } else {
                    rest$8 = rest$7;
                    break _L$6;
                  }
                }
                rest$6 = rest$8;
                break;
              }
              d.decimal_point = d.decimal_point + (Math.imul(exp_sign, exp) | 0) | 0;
              rest$3 = rest$6;
            } else {
              break _L$5;
            }
          } else {
            break _L$5;
          }
          break _L$4;
        }
        const _bind = _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
        if (_bind.$tag === 1) {
          const _ok = _bind;
          rest$3 = _ok._0;
        } else {
          return _bind;
        }
      }
    }
    if ((rest$3.end - rest$3.start | 0) === 0) {
      _M0MPC28internal7strconv7Decimal4trim(d);
      return new _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(d);
    } else {
      return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
  }
}
function _M0FPC28internal7strconv20parse__decimal__priv(str) {
  return _M0FPC28internal7strconv26parse__decimal__from__view(str);
}
function _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, negative) {
  const biased_exp = exponent - _M0FPC28internal7strconv12double__info.bias | 0;
  let bits = BigInt.asUintN(64, mantissa & BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) - 1n));
  const exp_bits = BigInt.asUintN(64, BigInt(biased_exp & ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)));
  bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, exp_bits << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)));
  if (negative) {
    bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) << BigInt(_M0FPC28internal7strconv12double__info.exponent_bits & 63)));
  }
  return bits;
}
function _M0MPC28internal7strconv7Decimal17should__round__up(self, d) {
  if (d < 0 || d >= self.digits_num) {
    return false;
  }
  let _tmp;
  const _tmp$2 = self.digits;
  if ((d >>> 0 < _tmp$2.length ? _tmp$2[d] : $oob()) === 5) {
    _tmp = (d + 1 | 0) === self.digits_num;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    if (self.truncated) {
      return true;
    }
    let _tmp$3;
    if (d > 0) {
      const _tmp$4 = self.digits;
      const _tmp$5 = d - 1 | 0;
      _tmp$3 = ((_tmp$5 >>> 0 < _tmp$4.length ? _tmp$4[_tmp$5] : $oob()) % 2 | 0) !== 0;
    } else {
      _tmp$3 = false;
    }
    return _tmp$3;
  }
  const _tmp$3 = self.digits;
  return (d >>> 0 < _tmp$3.length ? _tmp$3[d] : $oob()) >= 5;
}
function _M0MPC28internal7strconv7Decimal16rounded__integer(self) {
  if (self.decimal_point > 20) {
    return 18446744073709551615n;
  }
  let _tmp = 0n;
  let _tmp$2 = 0;
  while (true) {
    const n = _tmp;
    const i = _tmp$2;
    if (i < self.decimal_point && i < self.digits_num) {
      const _tmp$3 = BigInt.asUintN(64, n * 10n);
      const _tmp$4 = self.digits;
      const _p = i >>> 0 < _tmp$4.length ? _tmp$4[i] : $oob();
      _tmp = BigInt.asUintN(64, _tmp$3 + BigInt.asUintN(64, BigInt(_p)));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      let n$2;
      let _tmp$3 = n;
      let _tmp$4 = i;
      while (true) {
        const n$3 = _tmp$3;
        const i$2 = _tmp$4;
        if (i$2 < self.decimal_point) {
          _tmp$3 = BigInt.asUintN(64, n$3 * 10n);
          _tmp$4 = i$2 + 1 | 0;
          continue;
        } else {
          n$2 = n$3;
          break;
        }
      }
      return _M0MPC28internal7strconv7Decimal17should__round__up(self, self.decimal_point) ? BigInt.asUintN(64, n$2 + 1n) : n$2;
    }
  }
}
function _M0MPC28internal7strconv7Decimal11new__digits(self, s) {
  const new_digits = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._0;
  const cheat_num = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._1;
  const _bind = cheat_num.length;
  let less;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code_unit = cheat_num.charCodeAt(i);
      if (i >= self.digits_num) {
        less = true;
        break;
      }
      const d = code_unit - 48 | 0;
      const _tmp$2 = self.digits;
      if ((i >>> 0 < _tmp$2.length ? _tmp$2[i] : $oob()) !== d) {
        const _tmp$3 = self.digits;
        less = (i >>> 0 < _tmp$3.length ? _tmp$3[i] : $oob()) < d;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      less = false;
      break;
    }
  }
  return less ? new_digits - 1 | 0 : new_digits;
}
function _M0MPC28internal7strconv7Decimal11left__shift(self, s) {
  const new_digits = _M0MPC28internal7strconv7Decimal11new__digits(self, s);
  let read_index = self.digits_num - 1 | 0;
  let write_index = self.digits_num + new_digits | 0;
  let acc = 0n;
  while (true) {
    if (read_index >= 0) {
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const _p = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      const d = BigInt.asUintN(64, BigInt(_p));
      acc = BigInt.asUintN(64, acc + BigInt.asUintN(64, d << BigInt(s & 63)));
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, acc) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, quo * 10n)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$3 = self.digits;
        const _tmp$4 = write_index;
        if (_tmp$4 >>> 0 < _tmp$3.length) {
          _tmp$3[_tmp$4] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      read_index = read_index - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 0n)) {
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, acc) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, 10n * quo)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      continue;
    } else {
      break;
    }
  }
  self.digits_num = self.digits_num + new_digits | 0;
  if (self.digits_num > self.digits.length) {
    self.digits_num = self.digits.length;
  }
  self.decimal_point = self.decimal_point + new_digits | 0;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal12right__shift(self, s) {
  let read_index = 0;
  let write_index = 0;
  let acc = 0n;
  while (true) {
    if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
      if (read_index >= self.digits_num) {
        while (true) {
          if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
            acc = BigInt.asUintN(64, acc * 10n);
            read_index = read_index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break;
      }
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const d = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.decimal_point = self.decimal_point - (read_index - 1 | 0) | 0;
  const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(s & 63)) - 1n);
  while (true) {
    if (read_index < self.digits_num) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      const _tmp = self.digits;
      const _tmp$2 = write_index;
      if (_tmp$2 >>> 0 < _tmp.length) {
        _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
      } else {
        $oob();
      }
      write_index = write_index + 1 | 0;
      acc = BigInt.asUintN(64, acc & mask);
      const _tmp$3 = self.digits;
      const _tmp$4 = read_index;
      const d = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asUintN(64, acc) > BigInt.asUintN(64, 0n)) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
        } else {
          $oob();
        }
        write_index = write_index + 1 | 0;
      } else {
        if (BigInt.asUintN(64, out) > BigInt.asUintN(64, 0n)) {
          self.truncated = true;
        }
      }
      acc = BigInt.asUintN(64, acc & mask);
      acc = BigInt.asUintN(64, acc * 10n);
      continue;
    } else {
      break;
    }
  }
  self.digits_num = write_index;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal11shift__priv(self, s) {
  if (self.digits_num === 0) {
    return undefined;
  }
  let s$2 = s;
  if (s$2 > 0) {
    while (true) {
      if (s$2 > 59) {
        _M0MPC28internal7strconv7Decimal11left__shift(self, 59);
        s$2 = s$2 - 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal11left__shift(self, s$2);
  }
  if (s$2 < 0) {
    while (true) {
      if (s$2 < -59) {
        _M0MPC28internal7strconv7Decimal12right__shift(self, 59);
        s$2 = s$2 + 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal12right__shift(self, -s$2 | 0);
    return;
  } else {
    return;
  }
}
function _M0MPC28internal7strconv7Decimal16to__double__priv(self) {
  let exponent = 0;
  let mantissa = 0n;
  const effective_dp = self.decimal_point + self.overflowed | 0;
  if (self.digits_num === 0 || effective_dp < -330) {
    mantissa = 0n;
    exponent = _M0FPC28internal7strconv12double__info.bias;
    const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
    return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
  }
  if (self.decimal_point > 310) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  self.decimal_point = self.decimal_point + self.overflowed | 0;
  while (true) {
    if (self.decimal_point > 0) {
      let n;
      if (self.decimal_point >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = self.decimal_point;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
      exponent = exponent + n | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (self.decimal_point < 0) {
      _tmp = true;
    } else {
      let _tmp$2;
      if (self.decimal_point === 0) {
        const _tmp$3 = self.digits;
        _tmp$2 = (0 >>> 0 < _tmp$3.length ? _tmp$3[0] : $oob()) < 5;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      let n;
      if ((-self.decimal_point | 0) >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = -self.decimal_point | 0;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, n);
      exponent = exponent - n | 0;
      continue;
    } else {
      break;
    }
  }
  exponent = exponent - 1 | 0;
  if (exponent < (_M0FPC28internal7strconv12double__info.bias + 1 | 0)) {
    const n = (_M0FPC28internal7strconv12double__info.bias + 1 | 0) - exponent | 0;
    _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
    exponent = exponent + n | 0;
  }
  if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  _M0MPC28internal7strconv7Decimal11shift__priv(self, _M0FPC28internal7strconv12double__info.mantissa_bits + 1 | 0);
  mantissa = _M0MPC28internal7strconv7Decimal16rounded__integer(self);
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, BigInt.asUintN(64, 2n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) {
    mantissa = BigInt.asUintN(64, BigInt.asIntN(64, mantissa) >> BigInt(1 & 63));
    exponent = exponent + 1 | 0;
    if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
      const _bind = _M0FPC28internal7strconv10range__errGuE();
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
  }
  if (BigInt.asUintN(64, BigInt.asUintN(64, mantissa & BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) === BigInt.asUintN(64, 0n)) {
    exponent = _M0FPC28internal7strconv12double__info.bias;
  }
  const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
  return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
}
function _M0FPC28internal7strconv17pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC28internal7strconv5table.length ? _M0FPC28internal7strconv5table[_p] : $oob();
}
function _M0MPC28internal7strconv6Number14is__fast__path(self) {
  return BigInt.asIntN(64, _M0FPC28internal7strconv25min__exponent__fast__path) <= BigInt.asIntN(64, self.exponent) && (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv36max__exponent__disguised__fast__path) && (BigInt.asUintN(64, self.mantissa) <= BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path) && !self.many_digits));
}
function _M0MPC28internal7strconv6Number15try__fast__path(self) {
  if (_M0MPC28internal7strconv6Number14is__fast__path(self)) {
    let value;
    if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv25max__exponent__fast__path)) {
      const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
      value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC28internal7strconv17pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
    } else {
      const shift = BigInt.asUintN(64, self.exponent - _M0FPC28internal7strconv25max__exponent__fast__path);
      const _tmp = self.mantissa;
      const _p = Number(BigInt.asIntN(32, shift)) | 0;
      const _bind = _M0FPC28internal7strconv12checked__mul(_tmp, _p >>> 0 < _M0FPC28internal7strconv10int__pow10.length ? _M0FPC28internal7strconv10int__pow10[_p] : $oob());
      if (_bind === undefined) {
        return _M0DTPC16option6OptionGdE4None__;
      } else {
        const _Some = _bind;
        const _mantissa = _Some;
        if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path)) {
          return _M0DTPC16option6OptionGdE4None__;
        }
        value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, _M0FPC28internal7strconv25max__exponent__fast__path)) | 0);
      }
    }
    return new _M0DTPC16option6OptionGdE4Some(self.negative ? -value : value);
  } else {
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FPC28internal7strconv13parse__double(str) {
  if (!((str.end - str.start | 0) === 0)) {
    if (_M0FPC28internal7strconv17check__underscore(str)) {
      const _bind = _M0FPC28internal7strconv13parse__number(str);
      let _bind$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _bind$2 = _ok._0;
      } else {
        return _bind;
      }
      if (_bind$2 === undefined) {
        return _M0FPC28internal7strconv15parse__inf__nan(str);
      } else {
        const _Some = _bind$2;
        const _num = _Some;
        const _bind$3 = _M0MPC28internal7strconv6Number15try__fast__path(_num);
        if (_bind$3.$tag === 1) {
          const _Some$2 = _bind$3;
          const _value = _Some$2._0;
          return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_value);
        } else {
          const fast = _num.many_digits ? _M0FPC16double14not__a__number : _M0FPC28internal7strconv20try__eisel__lemire64(_num.mantissa, _num.exponent, _num.negative);
          if (fast !== fast) {
            const _bind$4 = _M0FPC28internal7strconv20parse__decimal__priv(str);
            let _tmp;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp = _ok._0;
            } else {
              return _bind$4;
            }
            return _M0MPC28internal7strconv7Decimal16to__double__priv(_tmp);
          } else {
            return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(fast);
          }
        }
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGdE();
  }
}
function _M0MPC14json4Json4JsonGdE(value) {
  return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
}
function _M0FPC14json20offset__to__position(input, offset) {
  const _bind = _M0MPC16string10StringView11code__units(input);
  const _bind$2 = _bind.end - _bind.start | 0;
  const _bind$3 = offset < 0 ? 0 : offset > _bind$2 ? _bind$2 : offset;
  const _bind_buf = _bind.buf;
  const _bind_start = _bind.start;
  const _bind_end = _bind$3 + _bind.start | 0;
  const _bind$4 = _bind_end - _bind_start | 0;
  let _tmp = 0;
  let _tmp$2 = 1;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp;
    const line = _tmp$2;
    const column = _tmp$3;
    if (_ < _bind$4) {
      const code_unit = _bind_buf[_bind_start + _ | 0];
      if (code_unit === 10) {
        _tmp = _ + 1 | 0;
        _tmp$2 = line + 1 | 0;
        _tmp$3 = 0;
        continue;
      } else {
        _tmp = _ + 1 | 0;
        _tmp$3 = column + 1 | 0;
        continue;
      }
    } else {
      return new _M0TPC14json8Position(line, column);
    }
  }
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0IPC14json10ParseErrorPB4Show6output(self, logger) {
  switch (self.$tag) {
    case 5: {
      const _InvalidChar = self;
      const _x = _InvalidChar._0;
      const _line = _x.line;
      const _column = _x.column;
      const _c = _InvalidChar._1;
      logger.method_table.method_0(logger.self, "Invalid character ");
      logger.method_table.method_4(logger.self, { self: _M0MPC14char4Char14escape_2einner(_c, true), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, " at line ");
      logger.method_table.method_4(logger.self, { self: _line, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, ", column ");
      logger.method_table.method_4(logger.self, { self: _column, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      return;
    }
    case 4: {
      logger.method_table.method_0(logger.self, "Unexpected end of file");
      return;
    }
    case 1: {
      const _DuplicateKey = self;
      const _x$2 = _DuplicateKey._0;
      const _line$2 = _x$2.line;
      const _column$2 = _x$2.column;
      const _key = _DuplicateKey._1;
      logger.method_table.method_0(logger.self, "Duplicate key ");
      logger.method_table.method_4(logger.self, { self: _M0MPC16string6String14escape_2einner(_key, true), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, " at line ");
      logger.method_table.method_4(logger.self, { self: _line$2, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, ", column ");
      logger.method_table.method_4(logger.self, { self: _column$2, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      return;
    }
    case 3: {
      const _InvalidNumber = self;
      const _x$3 = _InvalidNumber._0;
      const _line$3 = _x$3.line;
      const _column$3 = _x$3.column;
      const _s = _InvalidNumber._1;
      logger.method_table.method_0(logger.self, "Invalid number ");
      logger.method_table.method_4(logger.self, { self: _s, method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, " at line ");
      logger.method_table.method_4(logger.self, { self: _line$3, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, ", column ");
      logger.method_table.method_4(logger.self, { self: _column$3, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      return;
    }
    case 2: {
      const _InvalidIdentEscape = self;
      const _x$4 = _InvalidIdentEscape._0;
      const _line$4 = _x$4.line;
      const _column$4 = _x$4.column;
      logger.method_table.method_0(logger.self, "Invalid escape sequence in identifier at line ");
      logger.method_table.method_4(logger.self, { self: _line$4, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, ", column ");
      logger.method_table.method_4(logger.self, { self: _column$4, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      return;
    }
    default: {
      logger.method_table.method_0(logger.self, "Depth limit exceeded, please increase the max_nesting_depth parameter");
      return;
    }
  }
}
function _M0IPC16double6DoublePC14json6ToJson8to__json(self) {
  if (self !== self) {
    const _p = "NaN";
    return new _M0DTPC14json4Json6String(_p);
  } else {
    if (self > $i64_reinterpret_f64(9218868437227405311n)) {
      const _p = "Infinity";
      return new _M0DTPC14json4Json6String(_p);
    } else {
      if (self < $i64_reinterpret_f64(18442240474082181119n)) {
        const _p = "-Infinity";
        return new _M0DTPC14json4Json6String(_p);
      } else {
        const _p = undefined;
        return new _M0DTPC14json4Json6Number(self, _p);
      }
    }
  }
}
function _M0MPC14json12ParseContext21lex__skip__whitespace(ctx) {
  const end = ctx.end_offset;
  let _tmp;
  let _tmp$2 = ctx.offset;
  _L: while (true) {
    const offset = _tmp$2;
    if (offset >= end) {
      _tmp = offset;
      break;
    }
    _L$2: {
      const _bind = ctx.input;
      const _bind$2 = _bind.str.charCodeAt(_bind.start + offset | 0);
      switch (_bind$2) {
        case 32: {
          break _L$2;
        }
        case 9: {
          break _L$2;
        }
        case 13: {
          break _L$2;
        }
        case 10: {
          break _L$2;
        }
        default: {
          _tmp = offset;
          break _L;
        }
      }
    }
    _tmp$2 = offset + 1 | 0;
    continue;
  }
  ctx.offset = _tmp;
}
function _M0FPC14json12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC14json12checked__mulN6constrS4092;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  return BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient) ? undefined : BigInt.asUintN(64, a * b);
}
function _M0FPC14json23json__pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC14json12pow10__table.length ? _M0FPC14json12pow10__table[_p] : $oob();
}
function _M0MPC14json14JsonNumberScan17try__fast__double(self) {
  if (BigInt.asUintN(64, self.mantissa) === BigInt.asUintN(64, 0n)) {
    return self.negative ? -0 : 0;
  }
  if (self.many_digits || (BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 18446744073709551594n) || (BigInt.asIntN(64, self.exponent) > BigInt.asIntN(64, 37n) || BigInt.asUintN(64, self.mantissa) > BigInt.asUintN(64, 9007199254740992n)))) {
    return _M0FPC16double14not__a__number;
  }
  let value;
  if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, 22n)) {
    const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
    value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC14json23json__pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC14json23json__pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
  } else {
    const shift = BigInt.asUintN(64, self.exponent - 22n);
    const _tmp = self.mantissa;
    const _p = Number(BigInt.asIntN(32, shift)) | 0;
    const _bind = _M0FPC14json12checked__mul(_tmp, _p >>> 0 < _M0FPC14json17int__pow10__table.length ? _M0FPC14json17int__pow10__table[_p] : $oob());
    if (_bind === undefined) {
      return _M0FPC16double14not__a__number;
    } else {
      const _Some = _bind;
      const _mantissa = _Some;
      if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, 9007199254740992n)) {
        return _M0FPC16double14not__a__number;
      }
      value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC14json23json__pow10__fast__path(22);
    }
  }
  return self.negative ? -value : value;
}
function _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  const number_start = negative ? start + 1 | 0 : start;
  let _tmp = number_start;
  let _tmp$2 = 0n;
  while (true) {
    const i = _tmp;
    const acc = _tmp$2;
    if (i >= end) {
      const value = negative ? BigInt.asUintN(64, -acc) : acc;
      const _bind$2 = $f64_convert_i64(BigInt.asIntN(64, value));
      const _bind$3 = undefined;
      return new _M0TPC14json11LexedNumber(_bind$3, _bind$2);
    }
    const _bind$2 = ctx.input;
    const digit = BigInt.asUintN(64, BigInt(_bind$2.str.charCodeAt(_bind$2.start + i | 0) - 48 | 0));
    if (10n === 0n) {
      $panic();
    }
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asIntN(64, BigInt.asUintN(64, 9007199254740991n - digit)) / BigInt.asIntN(64, 10n)))) {
      const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
      let _try_err;
      _L: {
        const _bind$3 = _M0FPC28internal7strconv13parse__double(s);
        let value;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          value = _ok._0;
        } else {
          const _err = _bind$3;
          _try_err = _err._0;
          break _L;
        }
        const _bind$4 = s;
        return new _M0TPC14json11LexedNumber(_bind$4, value);
      }
      let _tmp$3;
      if (negative) {
        const _bind$3 = s;
        _tmp$3 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double13neg__infinity);
      } else {
        const _bind$3 = s;
        _tmp$3 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double8infinity);
      }
      return _tmp$3;
    }
    _tmp = i + 1 | 0;
    _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + digit);
    continue;
  }
}
function _M0MPC14json12ParseContext18scan__json__number(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  let has_decimal = false;
  let has_exponent = false;
  let exponent_negative = false;
  let exponent_part = 0n;
  let fractional_digits = 0;
  let mantissa = 0n;
  let significant_digits = 0;
  let seen_nonzero = false;
  const _bind$2 = negative ? start + 1 | 0 : start;
  let _tmp = _bind$2;
  while (true) {
    const i = _tmp;
    if (i < end) {
      _L: {
        _L$2: {
          const _bind$3 = ctx.input;
          const _bind$4 = _bind$3.str.charCodeAt(_bind$3.start + i | 0);
          if (_bind$4 >= 48 && _bind$4 <= 57) {
            const digit = _bind$4 - 48 | 0;
            if (has_exponent) {
              if (BigInt.asIntN(64, exponent_part) < BigInt.asIntN(64, 100000n)) {
                const next_exponent = BigInt.asUintN(64, BigInt.asUintN(64, exponent_part * 10n) + BigInt.asUintN(64, BigInt(digit)));
                exponent_part = BigInt.asIntN(64, next_exponent) > BigInt.asIntN(64, 100000n) ? 100000n : next_exponent;
              }
            } else {
              if (has_decimal) {
                fractional_digits = fractional_digits + 1 | 0;
              }
              if (digit !== 0 || seen_nonzero) {
                seen_nonzero = true;
                significant_digits = significant_digits + 1 | 0;
                if (significant_digits <= 19) {
                  mantissa = BigInt.asUintN(64, BigInt.asUintN(64, mantissa * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0)));
                }
              }
            }
          } else {
            if (_bind$4 === 46) {
              has_decimal = true;
            } else {
              if (_bind$4 === 101) {
                break _L$2;
              } else {
                if (_bind$4 === 69) {
                  break _L$2;
                }
              }
            }
          }
          break _L;
        }
        has_exponent = true;
        if ((i + 1 | 0) < end) {
          const _bind$3 = ctx.input;
          const next = _bind$3.str.charCodeAt(_bind$3.start + (i + 1 | 0) | 0);
          if (next === 45) {
            exponent_negative = true;
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const exponent_part$2 = exponent_negative ? BigInt.asUintN(64, -exponent_part) : exponent_part;
  return new _M0TPC14json14JsonNumberScan(negative, !has_decimal && !has_exponent, mantissa, BigInt.asUintN(64, exponent_part$2 - BigInt.asUintN(64, BigInt(fractional_digits))), significant_digits > 19);
}
function _M0MPC14json12ParseContext18lex__number__value(ctx, start, end) {
  const scan = _M0MPC14json12ParseContext18scan__json__number(ctx, start, end);
  if (scan.is_integer) {
    if (!scan.many_digits && (BigInt.asUintN(64, scan.exponent) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, scan.mantissa) <= BigInt.asUintN(64, 9007199254740991n))) {
      const v = $f64_convert_i64(BigInt.asIntN(64, scan.mantissa));
      const value = scan.negative ? -v : v;
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, value);
    }
    return _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end);
  }
  const fast = _M0MPC14json14JsonNumberScan17try__fast__double(scan);
  if (!(fast !== fast)) {
    const _bind = undefined;
    return new _M0TPC14json11LexedNumber(_bind, fast);
  }
  if (!scan.many_digits) {
    const fast$2 = _M0FPC28internal7strconv20try__eisel__lemire64(scan.mantissa, scan.exponent, scan.negative);
    if (!(fast$2 !== fast$2)) {
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, fast$2);
    }
  }
  const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
  let _try_err;
  _L: {
    const _bind = _M0FPC28internal7strconv13parse__double(s);
    let d;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      d = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const _bind$2 = undefined;
    return new _M0TPC14json11LexedNumber(_bind$2, d);
  }
  if (scan.negative) {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double13neg__infinity);
  } else {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double8infinity);
  }
}
function _M0MPC14json12ParseContext16lex__number__end(ctx, start, end) {
  const number = _M0MPC14json12ParseContext18lex__number__value(ctx, start, end);
  if (ctx.preserve_number_repr) {
    const _bind = number.value;
    const _bind$2 = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
    return new _M0TPC14json11LexedNumber(_bind$2, _bind);
  } else {
    return number;
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext12reject__charGcE(ctx, blame$46$opt) {
  let blame;
  if (blame$46$opt === undefined) {
    blame = ctx.offset;
  } else {
    const _Some = blame$46$opt;
    blame = _Some;
  }
  return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame);
}
function _M0MPC14json12ParseContext12reject__charGiE(ctx, blame$46$opt) {
  let blame;
  if (blame$46$opt === undefined) {
    blame = ctx.offset;
  } else {
    const _Some = blame$46$opt;
    blame = _Some;
  }
  return _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame);
}
function _M0MPC14json12ParseContext16lex__hex__digits(ctx, n) {
  let _tmp;
  let _tmp$2 = 0;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$2;
    const r = _tmp$3;
    if (_ < n) {
      if (ctx.offset < ctx.end_offset) {
        const _bind = ctx.input;
        const unit = _bind.str.charCodeAt(_bind.start + ctx.offset | 0);
        let d;
        if (unit >= 48 && unit <= 57) {
          d = unit - 48 | 0;
        } else {
          if (unit >= 65 && unit <= 70) {
            d = (unit - 65 | 0) + 10 | 0;
          } else {
            if (unit >= 97 && unit <= 102) {
              d = (unit - 97 | 0) + 10 | 0;
            } else {
              const _bind$2 = _M0MPC14json12ParseContext12reject__charGiE(ctx, undefined);
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                d = _ok._0;
              } else {
                return _bind$2;
              }
            }
          }
        }
        ctx.offset = ctx.offset + 1 | 0;
        _tmp$2 = _ + 1 | 0;
        _tmp$3 = r << 4 | d;
        continue;
      } else {
        return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
      }
    } else {
      _tmp = r;
      break;
    }
  }
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) {
  return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, escape_start - ctx.offset | 0);
}
function _M0MPC14json12ParseContext20lex__unicode__escape(ctx) {
  const escape_start = ctx.offset - 2 | 0;
  const _bind = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
  let first;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    first = _ok._0;
  } else {
    return _bind;
  }
  if (first >= 55296 && first <= 56319) {
    _L: {
      const _bind$2 = _M0MPC16string10StringView3get(ctx.input, ctx.offset);
      if (_bind$2 === -1) {
        break _L;
      } else {
        const _Some = _bind$2;
        const _x = _Some;
        if (_x === 92) {
          const _scanner_data_461 = ctx.input;
          const _scanner_data_start_462 = _scanner_data_461.start;
          const _scan_cursor_467 = ctx.offset;
          if (_scan_cursor_467 >>> 0 > (_scanner_data_461.end - _scanner_data_461.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_458 = _scanner_data_start_462 + _scan_cursor_467 | 0;
          const _input_end_460 = _scanner_data_start_462 + (_scanner_data_461.end - _scanner_data_461.start | 0) | 0;
          const _start_459 = _cursor_458;
          let _accept_state_463 = -1;
          let _match_end_464 = -1;
          let _labelled_block_result;
          _L$2: {
            if (_cursor_458 < _input_end_460) {
              const _next_char_466 = _scanner_data_461.str.charCodeAt(_cursor_458);
              _cursor_458 = _cursor_458 + 1 | 0;
              if (_next_char_466 < 93) {
                if (_next_char_466 < 92) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  if (_cursor_458 < _input_end_460) {
                    if (_scanner_data_461.str.charCodeAt(_cursor_458) === 117) {
                      _cursor_458 = _cursor_458 + 1 | 0;
                      _accept_state_463 = 1;
                      _match_end_464 = _cursor_458;
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_466 > 56319) {
                  if (_next_char_466 < 57344) {
                    _accept_state_463 = 0;
                    _match_end_464 = _cursor_458;
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
          const _bind$3 = _accept_state_463;
          switch (_bind$3) {
            case 1: {
              const _p = _match_end_464 - _scanner_data_start_462 | 0;
              ctx.offset = _p;
              break;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$2 = _start_459 - _scanner_data_start_462 | 0;
              ctx.offset = _p$2;
              ctx.offset = ctx.offset + 1 | 0;
              const _bind$4 = _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, escape_start);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
          const _bind$5 = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
          let second;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            second = _ok._0;
          } else {
            return _bind$5;
          }
          return second >= 56320 && second <= 57343 ? new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(((first << 10) + second | 0) - 56613888 | 0) : _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start);
        } else {
          break _L;
        }
      }
    }
    return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, escape_start);
  } else {
    return first >= 56320 && first <= 57343 ? _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) : new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(first);
  }
}
function _M0MPC14json12ParseContext11lex__escape(ctx) {
  const i = ctx.offset;
  if (i < ctx.end_offset) {
    const _bind = ctx.input;
    const escape = _bind.str.charCodeAt(_bind.start + i | 0);
    ctx.offset = i + 1 | 0;
    _L: {
      switch (escape) {
        case 98: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(8);
        }
        case 102: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(12);
        }
        case 110: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(10);
        }
        case 114: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(13);
        }
        case 116: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(9);
        }
        case 34: {
          break _L;
        }
        case 92: {
          break _L;
        }
        case 47: {
          break _L;
        }
        case 117: {
          return _M0MPC14json12ParseContext20lex__unicode__escape(ctx);
        }
        default: {
          ctx.offset = i;
          return _M0MPC14json12ParseContext12reject__charGcE(ctx, undefined);
        }
      }
    }
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(escape);
  } else {
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17lex__string__slow(ctx, run_start) {
  const end = ctx.end_offset;
  const _p = end - run_start | 0;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(_p < 32 ? _p : 32);
  const _p$2 = ctx.input;
  const base = _p$2.start;
  const _p$3 = ctx.input;
  const input = _p$3.str;
  let _tmp = ctx.offset;
  let _tmp$2 = run_start;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp;
    const start = _tmp$2;
    if (i < end) {
      const unit = input.charCodeAt(base + i | 0);
      if (unit <= 92) {
        if (unit < 32) {
          ctx.offset = i + 1 | 0;
          const _bind = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _ok._0;
          } else {
            return _bind;
          }
        }
        if (unit === 34 || unit === 92) {
          if (start < i) {
            _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(input, base + start | 0, base + i | 0));
          }
          if (unit === 34) {
            ctx.offset = i + 1 | 0;
            break;
          }
          ctx.offset = i + 1 | 0;
          const _bind = _M0MPC14json12ParseContext11lex__escape(ctx);
          let _tmp$4;
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _tmp$4 = _ok._0;
          } else {
            return _bind;
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _tmp$4);
          _tmp = ctx.offset;
          _tmp$2 = ctx.offset;
          _tmp$3 = ctx.offset + 32 | 0;
          continue;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(buf.val);
}
function _M0MPC14json12ParseContext11lex__string(ctx) {
  const string_start = ctx.offset;
  const end = ctx.end_offset;
  let _tmp = string_start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _bind = ctx.input;
      const c = _bind.str.charCodeAt(_bind.start + i | 0);
      if (c === 34) {
        ctx.offset = i + 1 | 0;
        const _p = ctx.input;
        const base = _p.start;
        const _p$2 = ctx.input;
        return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_p$2.str.substring(base + string_start | 0, base + i | 0));
      } else {
        if (c === 92) {
          ctx.offset = i;
          const _bind$2 = _M0MPC14json12ParseContext17lex__string__slow(ctx, string_start);
          let _tmp$2;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _tmp$2 = _ok._0;
          } else {
            return _bind$2;
          }
          return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_tmp$2);
        } else {
          if (c < 32) {
            ctx.offset = i + 1 | 0;
            const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
}
function _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGsE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGuE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGsE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGuE(ctx);
}
function _M0MPC14json12ParseContext10lex__value(ctx) {
  const _scanner_data_280 = ctx.input;
  const _scanner_data_start_281 = _scanner_data_280.start;
  const _scan_cursor_315 = ctx.offset;
  if (_scan_cursor_315 >>> 0 > (_scanner_data_280.end - _scanner_data_280.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_277 = _scanner_data_start_281 + _scan_cursor_315 | 0;
  const _input_end_279 = _scanner_data_start_281 + (_scanner_data_280.end - _scanner_data_280.start | 0) | 0;
  const _start_278 = _cursor_277;
  let _accept_state_282 = -1;
  let _match_end_283 = -1;
  let _match_tag_saver_0_284 = -1;
  let _tag_0_297 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      let _labelled_block_result$3;
      _L$3: {
        let _labelled_block_result$4;
        _L$4: {
          let _labelled_block_result$5;
          _L$5: {
            let _labelled_block_result$6;
            _L$6: {
              let _labelled_block_result$7;
              _L$7: {
                let _labelled_block_result$8;
                _L$8: {
                  let _labelled_block_result$9;
                  _L$9: {
                    let _labelled_block_result$10;
                    _L$10: {
                      let _labelled_block_result$11;
                      _L$11: {
                        let _labelled_block_result$12;
                        _L$12: {
                          _tag_0_297 = _cursor_277;
                          if (_cursor_277 < _input_end_279) {
                            let _labelled_block_result$13;
                            _L$13: {
                              const _next_char_301 = _scanner_data_280.str.charCodeAt(_cursor_277);
                              _cursor_277 = _cursor_277 + 1 | 0;
                              if (_next_char_301 < 58) {
                                if (_next_char_301 < 33) {
                                  if (_next_char_301 < 13) {
                                    if (_next_char_301 >= 9 && _next_char_301 <= 10) {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    } else {
                                      _labelled_block_result = undefined;
                                      break _L;
                                    }
                                  } else {
                                    if (_next_char_301 > 13) {
                                      if (_next_char_301 < 32) {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      } else {
                                        _labelled_block_result$13 = undefined;
                                        break _L$13;
                                      }
                                    } else {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    }
                                  }
                                } else {
                                  if (_next_char_301 > 33) {
                                    if (_next_char_301 < 46) {
                                      if (_next_char_301 < 35) {
                                        _labelled_block_result$10 = undefined;
                                        break _L$10;
                                      } else {
                                        if (_next_char_301 > 44) {
                                          _labelled_block_result$12 = undefined;
                                          break _L$12;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_301 > 47) {
                                        if (_next_char_301 < 49) {
                                          _labelled_block_result$9 = undefined;
                                          break _L$9;
                                        } else {
                                          _labelled_block_result$11 = undefined;
                                          break _L$11;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    _labelled_block_result = undefined;
                                    break _L;
                                  }
                                }
                              } else {
                                if (_next_char_301 > 90) {
                                  if (_next_char_301 < 116) {
                                    if (_next_char_301 < 103) {
                                      if (_next_char_301 < 92) {
                                        _labelled_block_result$3 = undefined;
                                        break _L$3;
                                      } else {
                                        if (_next_char_301 > 101) {
                                          _labelled_block_result$2 = undefined;
                                          break _L$2;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_301 > 109) {
                                        if (_next_char_301 < 111) {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_301 > 116) {
                                      if (_next_char_301 < 124) {
                                        if (_next_char_301 < 123) {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        } else {
                                          _labelled_block_result$3 = undefined;
                                          break _L$3;
                                        }
                                      } else {
                                        if (_next_char_301 > 56319) {
                                          if (_next_char_301 < 57344) {
                                            _accept_state_282 = 0;
                                            _match_end_283 = _cursor_277;
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$7 = undefined;
                                      break _L$7;
                                    }
                                  }
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              }
                            }
                            while (true) {
                              _tag_0_297 = _cursor_277;
                              if (_cursor_277 < _input_end_279) {
                                let _labelled_block_result$14;
                                _L$14: {
                                  const _next_char_299 = _scanner_data_280.str.charCodeAt(_cursor_277);
                                  _cursor_277 = _cursor_277 + 1 | 0;
                                  if (_next_char_299 < 49) {
                                    if (_next_char_299 < 33) {
                                      if (_next_char_299 < 13) {
                                        if (_next_char_299 >= 9 && _next_char_299 <= 10) {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        if (_next_char_299 > 13) {
                                          if (_next_char_299 < 32) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$14 = undefined;
                                            break _L$14;
                                          }
                                        } else {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        }
                                      }
                                    } else {
                                      if (_next_char_299 > 33) {
                                        if (_next_char_299 < 45) {
                                          if (_next_char_299 < 35) {
                                            _labelled_block_result$10 = undefined;
                                            break _L$10;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          if (_next_char_299 > 45) {
                                            if (_next_char_299 < 48) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$9 = undefined;
                                              break _L$9;
                                            }
                                          } else {
                                            _labelled_block_result$12 = undefined;
                                            break _L$12;
                                          }
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_299 > 57) {
                                      if (_next_char_299 < 110) {
                                        if (_next_char_299 < 92) {
                                          if (_next_char_299 < 91) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$3 = undefined;
                                            break _L$3;
                                          }
                                        } else {
                                          if (_next_char_299 > 101) {
                                            if (_next_char_299 < 103) {
                                              _labelled_block_result$2 = undefined;
                                              break _L$2;
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        }
                                      } else {
                                        if (_next_char_299 > 110) {
                                          if (_next_char_299 < 117) {
                                            if (_next_char_299 < 116) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$7 = undefined;
                                              break _L$7;
                                            }
                                          } else {
                                            if (_next_char_299 > 122) {
                                              if (_next_char_299 < 124) {
                                                _labelled_block_result$3 = undefined;
                                                break _L$3;
                                              } else {
                                                _labelled_block_result = undefined;
                                                break _L;
                                              }
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          }
                                        } else {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$11 = undefined;
                                      break _L$11;
                                    }
                                  }
                                }
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        }
                        _accept_state_282 = 1;
                        _match_end_283 = _cursor_277;
                        if (_cursor_277 < _input_end_279) {
                          const _next_char_303 = _scanner_data_280.str.charCodeAt(_cursor_277);
                          _cursor_277 = _cursor_277 + 1 | 0;
                          if (_next_char_303 < 49) {
                            if (_next_char_303 < 48) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$9 = undefined;
                              break _L$9;
                            }
                          } else {
                            if (_next_char_303 > 57) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$11 = undefined;
                              break _L$11;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                      while (true) {
                        _match_tag_saver_0_284 = _tag_0_297;
                        _accept_state_282 = 2;
                        _match_end_283 = _cursor_277;
                        if (_cursor_277 < _input_end_279) {
                          const _next_char_305 = _scanner_data_280.str.charCodeAt(_cursor_277);
                          _cursor_277 = _cursor_277 + 1 | 0;
                          if (_next_char_305 < 58) {
                            if (_next_char_305 < 47) {
                              if (_next_char_305 < 46) {
                                _labelled_block_result = undefined;
                                break _L;
                              } else {
                                _labelled_block_result$8 = undefined;
                                break _L$8;
                              }
                            } else {
                              if (_next_char_305 > 47) {
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            if (_next_char_305 > 68) {
                              if (_next_char_305 < 101) {
                                if (_next_char_305 < 70) {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              } else {
                                if (_next_char_305 > 101) {
                                  _labelled_block_result = undefined;
                                  break _L;
                                } else {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                }
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                    }
                    _accept_state_282 = 3;
                    _match_end_283 = _cursor_277;
                    _labelled_block_result = undefined;
                    break _L;
                  }
                  _match_tag_saver_0_284 = _tag_0_297;
                  _accept_state_282 = 2;
                  _match_end_283 = _cursor_277;
                  if (_cursor_277 < _input_end_279) {
                    const _next_char_306 = _scanner_data_280.str.charCodeAt(_cursor_277);
                    _cursor_277 = _cursor_277 + 1 | 0;
                    if (_next_char_306 < 69) {
                      if (_next_char_306 === 46) {
                        _labelled_block_result$8 = undefined;
                        break _L$8;
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      if (_next_char_306 > 69) {
                        if (_next_char_306 === 101) {
                          _labelled_block_result$6 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result$6 = undefined;
                        break _L$6;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
                _accept_state_282 = 4;
                _match_end_283 = _cursor_277;
                if (_cursor_277 < _input_end_279) {
                  const _next_char_309 = _scanner_data_280.str.charCodeAt(_cursor_277);
                  _cursor_277 = _cursor_277 + 1 | 0;
                  if (_next_char_309 >= 48 && _next_char_309 <= 57) {
                    while (true) {
                      _match_tag_saver_0_284 = _tag_0_297;
                      _accept_state_282 = 2;
                      _match_end_283 = _cursor_277;
                      if (_cursor_277 < _input_end_279) {
                        const _next_char_308 = _scanner_data_280.str.charCodeAt(_cursor_277);
                        _cursor_277 = _cursor_277 + 1 | 0;
                        if (_next_char_308 < 69) {
                          if (_next_char_308 >= 48 && _next_char_308 <= 57) {
                            continue;
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        } else {
                          if (_next_char_308 > 69) {
                            if (_next_char_308 === 101) {
                              _labelled_block_result$6 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$6;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
              _accept_state_282 = 5;
              _match_end_283 = _cursor_277;
              if (_cursor_277 < _input_end_279) {
                if (_scanner_data_280.str.charCodeAt(_cursor_277) === 114) {
                  _cursor_277 = _cursor_277 + 1 | 0;
                  _accept_state_282 = 5;
                  _match_end_283 = _cursor_277;
                  if (_cursor_277 < _input_end_279) {
                    if (_scanner_data_280.str.charCodeAt(_cursor_277) === 117) {
                      _cursor_277 = _cursor_277 + 1 | 0;
                      _accept_state_282 = 5;
                      _match_end_283 = _cursor_277;
                      if (_cursor_277 < _input_end_279) {
                        if (_scanner_data_280.str.charCodeAt(_cursor_277) === 101) {
                          _cursor_277 = _cursor_277 + 1 | 0;
                          _accept_state_282 = 6;
                          _match_end_283 = _cursor_277;
                          _labelled_block_result = undefined;
                          break _L;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
            _accept_state_282 = 7;
            _match_end_283 = _cursor_277;
            if (_cursor_277 < _input_end_279) {
              let _labelled_block_result$7;
              _L$7: {
                const _next_char_311 = _scanner_data_280.str.charCodeAt(_cursor_277);
                _cursor_277 = _cursor_277 + 1 | 0;
                if (_next_char_311 < 45) {
                  if (_next_char_311 === 43) {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  if (_next_char_311 > 45) {
                    if (_next_char_311 >= 48 && _next_char_311 <= 57) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  }
                }
              }
              _accept_state_282 = 7;
              _match_end_283 = _cursor_277;
              if (_cursor_277 < _input_end_279) {
                const _next_char_310 = _scanner_data_280.str.charCodeAt(_cursor_277);
                _cursor_277 = _cursor_277 + 1 | 0;
                if (_next_char_310 >= 48 && _next_char_310 <= 57) {
                  _labelled_block_result$5 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
          while (true) {
            _match_tag_saver_0_284 = _tag_0_297;
            _accept_state_282 = 2;
            _match_end_283 = _cursor_277;
            if (_cursor_277 < _input_end_279) {
              const _next_char_314 = _scanner_data_280.str.charCodeAt(_cursor_277);
              _cursor_277 = _cursor_277 + 1 | 0;
              if (_next_char_314 >= 48 && _next_char_314 <= 57) {
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
        }
        _accept_state_282 = 5;
        _match_end_283 = _cursor_277;
        if (_cursor_277 < _input_end_279) {
          if (_scanner_data_280.str.charCodeAt(_cursor_277) === 117) {
            _cursor_277 = _cursor_277 + 1 | 0;
            _accept_state_282 = 5;
            _match_end_283 = _cursor_277;
            if (_cursor_277 < _input_end_279) {
              if (_scanner_data_280.str.charCodeAt(_cursor_277) === 108) {
                _cursor_277 = _cursor_277 + 1 | 0;
                _accept_state_282 = 5;
                _match_end_283 = _cursor_277;
                if (_cursor_277 < _input_end_279) {
                  if (_scanner_data_280.str.charCodeAt(_cursor_277) === 108) {
                    _cursor_277 = _cursor_277 + 1 | 0;
                    _accept_state_282 = 8;
                    _match_end_283 = _cursor_277;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      }
      _accept_state_282 = 9;
      _match_end_283 = _cursor_277;
      _labelled_block_result = undefined;
      break _L;
    }
    _accept_state_282 = 5;
    _match_end_283 = _cursor_277;
    if (_cursor_277 < _input_end_279) {
      if (_scanner_data_280.str.charCodeAt(_cursor_277) === 97) {
        _cursor_277 = _cursor_277 + 1 | 0;
        _accept_state_282 = 5;
        _match_end_283 = _cursor_277;
        if (_cursor_277 < _input_end_279) {
          if (_scanner_data_280.str.charCodeAt(_cursor_277) === 108) {
            _cursor_277 = _cursor_277 + 1 | 0;
            _accept_state_282 = 5;
            _match_end_283 = _cursor_277;
            if (_cursor_277 < _input_end_279) {
              if (_scanner_data_280.str.charCodeAt(_cursor_277) === 115) {
                _cursor_277 = _cursor_277 + 1 | 0;
                _accept_state_282 = 5;
                _match_end_283 = _cursor_277;
                if (_cursor_277 < _input_end_279) {
                  if (_scanner_data_280.str.charCodeAt(_cursor_277) === 101) {
                    _cursor_277 = _cursor_277 + 1 | 0;
                    _accept_state_282 = 10;
                    _match_end_283 = _cursor_277;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    } else {
      _labelled_block_result = undefined;
      break _L;
    }
  }
  const _bind = _accept_state_282;
  switch (_bind) {
    case 9: {
      const _p = _match_end_283 - _scanner_data_start_281 | 0;
      ctx.offset = _p;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(undefined);
    }
    case 3: {
      const _p$2 = _match_end_283 - _scanner_data_start_281 | 0;
      ctx.offset = _p$2;
      const _bind$2 = _M0MPC14json12ParseContext11lex__string(ctx);
      let _p$3;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _p$3 = _ok._0;
      } else {
        return _bind$2;
      }
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6String(_p$3));
    }
    case 2: {
      const num_start = _match_tag_saver_0_284;
      const num_end = _match_end_283;
      const _p$4 = _match_end_283 - _scanner_data_start_281 | 0;
      ctx.offset = _p$4;
      const num_end$2 = ctx.offset;
      const _bind$3 = _M0MPC14json12ParseContext16lex__number__end(ctx, num_end$2 - (num_end - num_start | 0) | 0, num_end$2);
      const _n = _bind$3.value;
      const _repr = _bind$3.repr;
      const repr = _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr$2) => _M0MPC16string10StringView9to__owned(repr$2));
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Number(_n, repr));
    }
    case 8: {
      const _p$5 = _match_end_283 - _scanner_data_start_281 | 0;
      ctx.offset = _p$5;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0FPC14json4null);
    }
    case 6: {
      const _p$6 = _match_end_283 - _scanner_data_start_281 | 0;
      ctx.offset = _p$6;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json4True__);
    }
    case 10: {
      const _p$7 = _match_end_283 - _scanner_data_start_281 | 0;
      ctx.offset = _p$7;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json5False__);
    }
    case 1: {
      const _p$8 = _match_end_283 - _scanner_data_start_281 | 0;
      ctx.offset = _p$8;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 4: {
      const _p$9 = _match_end_283 - _scanner_data_start_281 | 0;
      ctx.offset = _p$9;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 7: {
      const _p$10 = _match_end_283 - _scanner_data_start_281 | 0;
      ctx.offset = _p$10;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 5: {
      const _p$11 = _match_end_283 - _scanner_data_start_281 | 0;
      ctx.offset = _p$11;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 0: {
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      const _p$12 = _start_278 - _scanner_data_start_281 | 0;
      ctx.offset = _p$12;
      return _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr) {
  return new _M0TPC14json12ParseContext(0, input, input.end - input.start | 0, reject_duplicate_keys, preserve_number_repr);
}
function _M0MPC14json12ParseContext26lex__empty__container__end(ctx, close) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  let _tmp;
  if (ctx.offset < ctx.end_offset) {
    const _bind = ctx.input;
    _tmp = _bind.str.charCodeAt(_bind.start + ctx.offset | 0) === close;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    ctx.offset = ctx.offset + 1 | 0;
    return true;
  } else {
    return false;
  }
}
function _M0MPC14json12ParseContext19lex__property__name(ctx, map) {
  const _scanner_data_640 = ctx.input;
  const _scanner_data_start_641 = _scanner_data_640.start;
  const _scan_cursor_651 = ctx.offset;
  if (_scan_cursor_651 >>> 0 > (_scanner_data_640.end - _scanner_data_640.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_637 = _scanner_data_start_641 + _scan_cursor_651 | 0;
  const _input_end_639 = _scanner_data_start_641 + (_scanner_data_640.end - _scanner_data_640.start | 0) | 0;
  const _start_638 = _cursor_637;
  let _accept_state_642 = -1;
  let _match_end_643 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      if (_cursor_637 < _input_end_639) {
        let _labelled_block_result$3;
        _L$3: {
          const _next_char_649 = _scanner_data_640.str.charCodeAt(_cursor_637);
          _cursor_637 = _cursor_637 + 1 | 0;
          if (_next_char_649 < 32) {
            if (_next_char_649 < 11) {
              if (_next_char_649 < 9) {
                _labelled_block_result = undefined;
                break _L;
              } else {
                _labelled_block_result$3 = undefined;
                break _L$3;
              }
            } else {
              if (_next_char_649 > 12) {
                if (_next_char_649 < 14) {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
          } else {
            if (_next_char_649 > 32) {
              if (_next_char_649 < 35) {
                if (_next_char_649 < 34) {
                  _labelled_block_result = undefined;
                  break _L;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                if (_next_char_649 > 56319) {
                  if (_next_char_649 < 57344) {
                    _accept_state_642 = 0;
                    _match_end_643 = _cursor_637;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            } else {
              _labelled_block_result$3 = undefined;
              break _L$3;
            }
          }
        }
        while (true) {
          if (_cursor_637 < _input_end_639) {
            let _labelled_block_result$4;
            _L$4: {
              const _next_char_647 = _scanner_data_640.str.charCodeAt(_cursor_637);
              _cursor_637 = _cursor_637 + 1 | 0;
              if (_next_char_647 < 14) {
                if (_next_char_647 < 11) {
                  if (_next_char_647 < 9) {
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  }
                } else {
                  if (_next_char_647 > 12) {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
              } else {
                if (_next_char_647 > 31) {
                  if (_next_char_647 < 34) {
                    if (_next_char_647 < 33) {
                      _labelled_block_result$4 = undefined;
                      break _L$4;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    if (_next_char_647 > 34) {
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    }
    _accept_state_642 = 1;
    _match_end_643 = _cursor_637;
    _labelled_block_result = undefined;
    break _L;
  }
  const _bind = _accept_state_642;
  switch (_bind) {
    case 1: {
      const _p = _match_end_643 - _scanner_data_start_641 | 0;
      ctx.offset = _p;
      break;
    }
    case 0: {
      $panic("lexscan: cursor is inside a surrogate pair");
      break;
    }
    default: {
      const _p$2 = _start_638 - _scanner_data_start_641 | 0;
      ctx.offset = _p$2;
      const _bind$2 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
    }
  }
  const offset = ctx.offset - 1 | 0;
  const _bind$3 = _M0MPC14json12ParseContext11lex__string(ctx);
  let name;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    name = _ok._0;
  } else {
    return _bind$3;
  }
  if (ctx.reject_duplicate_keys && _M0MPB3Map8containsGsRPC14json4JsonE(map, name)) {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(_M0FPC14json20offset__to__position(ctx.input, offset), name));
  }
  const _scanner_data_674 = ctx.input;
  const _scanner_data_start_675 = _scanner_data_674.start;
  const _scan_cursor_685 = ctx.offset;
  if (_scan_cursor_685 >>> 0 > (_scanner_data_674.end - _scanner_data_674.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_671 = _scanner_data_start_675 + _scan_cursor_685 | 0;
  const _input_end_673 = _scanner_data_start_675 + (_scanner_data_674.end - _scanner_data_674.start | 0) | 0;
  const _start_672 = _cursor_671;
  let _accept_state_676 = -1;
  let _match_end_677 = -1;
  let _labelled_block_result$2;
  _L$2: {
    let _labelled_block_result$3;
    _L$3: {
      if (_cursor_671 < _input_end_673) {
        let _labelled_block_result$4;
        _L$4: {
          const _next_char_683 = _scanner_data_674.str.charCodeAt(_cursor_671);
          _cursor_671 = _cursor_671 + 1 | 0;
          if (_next_char_683 < 32) {
            if (_next_char_683 < 11) {
              if (_next_char_683 < 9) {
                _labelled_block_result$2 = undefined;
                break _L$2;
              } else {
                _labelled_block_result$4 = undefined;
                break _L$4;
              }
            } else {
              if (_next_char_683 > 12) {
                if (_next_char_683 < 14) {
                  _labelled_block_result$4 = undefined;
                  break _L$4;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result$2 = undefined;
                break _L$2;
              }
            }
          } else {
            if (_next_char_683 > 32) {
              if (_next_char_683 < 59) {
                if (_next_char_683 < 58) {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                }
              } else {
                if (_next_char_683 > 56319) {
                  if (_next_char_683 < 57344) {
                    _accept_state_676 = 0;
                    _match_end_677 = _cursor_671;
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result$4 = undefined;
              break _L$4;
            }
          }
        }
        while (true) {
          if (_cursor_671 < _input_end_673) {
            let _labelled_block_result$5;
            _L$5: {
              const _next_char_681 = _scanner_data_674.str.charCodeAt(_cursor_671);
              _cursor_671 = _cursor_671 + 1 | 0;
              if (_next_char_681 < 14) {
                if (_next_char_681 < 11) {
                  if (_next_char_681 < 9) {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  }
                } else {
                  if (_next_char_681 > 12) {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_681 > 31) {
                  if (_next_char_681 < 58) {
                    if (_next_char_681 < 33) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  } else {
                    if (_next_char_681 > 58) {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$3 = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result$2 = undefined;
            break _L$2;
          }
        }
      } else {
        _labelled_block_result$2 = undefined;
        break _L$2;
      }
    }
    _accept_state_676 = 1;
    _match_end_677 = _cursor_671;
    _labelled_block_result$2 = undefined;
    break _L$2;
  }
  const _bind$4 = _accept_state_676;
  switch (_bind$4) {
    case 1: {
      const _p$3 = _match_end_677 - _scanner_data_start_675 | 0;
      ctx.offset = _p$3;
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(name);
    }
    case 0: {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      const _p$4 = _start_672 - _scanner_data_start_675 | 0;
      ctx.offset = _p$4;
      return _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext18stack__safe__parse(ctx, stack) {
  let _tmp;
  let _tmp$2 = stack;
  _L: while (true) {
    const stack$2 = _tmp$2;
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = ctx.input;
      if (_bind$3.str.charCodeAt(_bind$3.start + (ctx.offset - 1 | 0) | 0) === 123) {
        const _bind$4 = [];
        const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 0), undefined);
        if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
          value = new _M0DTPC14json4Json6Object(map);
        } else {
          const _bind$5 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
          let last_key;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            last_key = _ok._0;
          } else {
            return _bind$5;
          }
          _tmp$2 = new _M0DTPC14json11ParserStack12InsideObject(map, last_key, stack$2);
          continue;
        }
      } else {
        const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
        if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
          value = new _M0DTPC14json4Json5Array(vec);
        } else {
          _tmp$2 = new _M0DTPC14json11ParserStack11InsideArray(vec, stack$2);
          continue;
        }
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    let _tmp$3 = value;
    let _tmp$4 = stack$2;
    _L$2: while (true) {
      const value$2 = _tmp$3;
      const stack$3 = _tmp$4;
      switch (stack$3.$tag) {
        case 0: {
          _tmp = value$2;
          break _L;
        }
        case 1: {
          const _InsideArray = stack$3;
          const _vec = _InsideArray._0;
          const _next = _InsideArray._1;
          _M0MPC15array5Array4pushGUiiEE(_vec, value$2);
          const _scanner_data_524 = ctx.input;
          const _scanner_data_start_525 = _scanner_data_524.start;
          const _scan_cursor_536 = ctx.offset;
          if (_scan_cursor_536 >>> 0 > (_scanner_data_524.end - _scanner_data_524.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_521 = _scanner_data_start_525 + _scan_cursor_536 | 0;
          const _input_end_523 = _scanner_data_start_525 + (_scanner_data_524.end - _scanner_data_524.start | 0) | 0;
          const _start_522 = _cursor_521;
          let _accept_state_526 = -1;
          let _match_end_527 = -1;
          let _labelled_block_result;
          _L$3: {
            let _labelled_block_result$2;
            _L$4: {
              let _labelled_block_result$3;
              _L$5: {
                if (_cursor_521 < _input_end_523) {
                  let _labelled_block_result$4;
                  _L$6: {
                    const _next_char_534 = _scanner_data_524.str.charCodeAt(_cursor_521);
                    _cursor_521 = _cursor_521 + 1 | 0;
                    if (_next_char_534 < 33) {
                      if (_next_char_534 < 13) {
                        if (_next_char_534 >= 9 && _next_char_534 <= 10) {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_534 > 13) {
                          if (_next_char_534 < 32) {
                            _labelled_block_result = undefined;
                            break _L$3;
                          } else {
                            _labelled_block_result$4 = undefined;
                            break _L$6;
                          }
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        }
                      }
                    } else {
                      if (_next_char_534 > 43) {
                        if (_next_char_534 < 94) {
                          if (_next_char_534 < 45) {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          } else {
                            if (_next_char_534 > 92) {
                              _labelled_block_result$3 = undefined;
                              break _L$5;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          if (_next_char_534 > 56319) {
                            if (_next_char_534 < 57344) {
                              _accept_state_526 = 0;
                              _match_end_527 = _cursor_521;
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L$3;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$3;
                      }
                    }
                  }
                  while (true) {
                    if (_cursor_521 < _input_end_523) {
                      let _labelled_block_result$5;
                      _L$7: {
                        const _next_char_532 = _scanner_data_524.str.charCodeAt(_cursor_521);
                        _cursor_521 = _cursor_521 + 1 | 0;
                        if (_next_char_532 < 32) {
                          if (_next_char_532 < 11) {
                            if (_next_char_532 < 9) {
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result$5 = undefined;
                              break _L$7;
                            }
                          } else {
                            if (_next_char_532 > 12) {
                              if (_next_char_532 < 14) {
                                _labelled_block_result$5 = undefined;
                                break _L$7;
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          if (_next_char_532 > 32) {
                            if (_next_char_532 < 45) {
                              if (_next_char_532 < 44) {
                                _labelled_block_result = undefined;
                                break _L$3;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              if (_next_char_532 > 92) {
                                if (_next_char_532 < 94) {
                                  _labelled_block_result$3 = undefined;
                                  break _L$5;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L$3;
                                }
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            }
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        }
                      }
                      continue;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$3;
                }
              }
              _accept_state_526 = 1;
              _match_end_527 = _cursor_521;
              _labelled_block_result = undefined;
              break _L$3;
            }
            _accept_state_526 = 2;
            _match_end_527 = _cursor_521;
            _labelled_block_result = undefined;
            break _L$3;
          }
          const _bind$3 = _accept_state_526;
          switch (_bind$3) {
            case 2: {
              const _p = _match_end_527 - _scanner_data_start_525 | 0;
              ctx.offset = _p;
              _tmp$2 = stack$3;
              continue _L;
            }
            case 1: {
              const _p$2 = _match_end_527 - _scanner_data_start_525 | 0;
              ctx.offset = _p$2;
              _tmp$3 = new _M0DTPC14json4Json5Array(_vec);
              _tmp$4 = _next;
              continue _L$2;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$3 = _start_522 - _scanner_data_start_525 | 0;
              ctx.offset = _p$3;
              const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
          break;
        }
        default: {
          const _InsideObject = stack$3;
          const _map = _InsideObject._0;
          const _last_key = _InsideObject._1;
          const _next$2 = _InsideObject._2;
          _M0MPB3Map3setGsRPC14json4JsonE(_map, _last_key, value$2);
          const _scanner_data_562 = ctx.input;
          const _scanner_data_start_563 = _scanner_data_562.start;
          const _scan_cursor_574 = ctx.offset;
          if (_scan_cursor_574 >>> 0 > (_scanner_data_562.end - _scanner_data_562.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_559 = _scanner_data_start_563 + _scan_cursor_574 | 0;
          const _input_end_561 = _scanner_data_start_563 + (_scanner_data_562.end - _scanner_data_562.start | 0) | 0;
          const _start_560 = _cursor_559;
          let _accept_state_564 = -1;
          let _match_end_565 = -1;
          let _labelled_block_result$2;
          _L$4: {
            let _labelled_block_result$3;
            _L$5: {
              let _labelled_block_result$4;
              _L$6: {
                if (_cursor_559 < _input_end_561) {
                  let _labelled_block_result$5;
                  _L$7: {
                    const _next_char_572 = _scanner_data_562.str.charCodeAt(_cursor_559);
                    _cursor_559 = _cursor_559 + 1 | 0;
                    if (_next_char_572 < 33) {
                      if (_next_char_572 < 13) {
                        if (_next_char_572 >= 9 && _next_char_572 <= 10) {
                          _labelled_block_result$5 = undefined;
                          break _L$7;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$4;
                        }
                      } else {
                        if (_next_char_572 > 13) {
                          if (_next_char_572 < 32) {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        } else {
                          _labelled_block_result$5 = undefined;
                          break _L$7;
                        }
                      }
                    } else {
                      if (_next_char_572 > 43) {
                        if (_next_char_572 < 126) {
                          if (_next_char_572 < 45) {
                            _labelled_block_result$3 = undefined;
                            break _L$5;
                          } else {
                            if (_next_char_572 > 124) {
                              _labelled_block_result$4 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          if (_next_char_572 > 56319) {
                            if (_next_char_572 < 57344) {
                              _accept_state_564 = 0;
                              _match_end_565 = _cursor_559;
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          } else {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          }
                        }
                      } else {
                        _labelled_block_result$2 = undefined;
                        break _L$4;
                      }
                    }
                  }
                  while (true) {
                    if (_cursor_559 < _input_end_561) {
                      let _labelled_block_result$6;
                      _L$8: {
                        const _next_char_570 = _scanner_data_562.str.charCodeAt(_cursor_559);
                        _cursor_559 = _cursor_559 + 1 | 0;
                        if (_next_char_570 < 32) {
                          if (_next_char_570 < 11) {
                            if (_next_char_570 < 9) {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$6 = undefined;
                              break _L$8;
                            }
                          } else {
                            if (_next_char_570 > 12) {
                              if (_next_char_570 < 14) {
                                _labelled_block_result$6 = undefined;
                                break _L$8;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          if (_next_char_570 > 32) {
                            if (_next_char_570 < 45) {
                              if (_next_char_570 < 44) {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              } else {
                                _labelled_block_result$3 = undefined;
                                break _L$5;
                              }
                            } else {
                              if (_next_char_570 > 124) {
                                if (_next_char_570 < 126) {
                                  _labelled_block_result$4 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result$2 = undefined;
                                  break _L$4;
                                }
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$8;
                          }
                        }
                      }
                      continue;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$4;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$4;
                }
              }
              _accept_state_564 = 1;
              _match_end_565 = _cursor_559;
              _labelled_block_result$2 = undefined;
              break _L$4;
            }
            _accept_state_564 = 2;
            _match_end_565 = _cursor_559;
            _labelled_block_result$2 = undefined;
            break _L$4;
          }
          const _bind$5 = _accept_state_564;
          switch (_bind$5) {
            case 2: {
              const _p$4 = _match_end_565 - _scanner_data_start_563 | 0;
              ctx.offset = _p$4;
              const _bind$6 = _M0MPC14json12ParseContext19lex__property__name(ctx, _map);
              let _tmp$5;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$5 = _ok._0;
              } else {
                return _bind$6;
              }
              _InsideObject._1 = _tmp$5;
              _tmp$2 = stack$3;
              continue _L;
            }
            case 1: {
              const _p$5 = _match_end_565 - _scanner_data_start_563 | 0;
              ctx.offset = _p$5;
              _tmp$3 = new _M0DTPC14json4Json6Object(_map);
              _tmp$4 = _next$2;
              continue _L$2;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$6 = _start_560 - _scanner_data_start_563 | 0;
              ctx.offset = _p$6;
              const _bind$7 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _ok._0;
              } else {
                return _bind$7;
              }
            }
          }
        }
      }
      continue;
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext16parse__container(ctx, remaining_available_depth) {
  const _bind = ctx.input;
  if (_bind.str.charCodeAt(_bind.start + (ctx.offset - 1 | 0) | 0) === 123) {
    return _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth);
  } else {
    return _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth);
  }
}
function _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth) {
  const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json5Array(vec));
  }
  if (remaining_available_depth <= 0) {
    const _bind = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack11InsideArray(vec, _M0DTPC14json11ParserStack9Outermost__));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  let _tmp;
  _L: while (true) {
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        value = _ok._0;
      } else {
        return _bind$3;
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    _M0MPC15array5Array4pushGUiiEE(vec, value);
    const _scanner_data_604 = ctx.input;
    const _scanner_data_start_605 = _scanner_data_604.start;
    const _scan_cursor_616 = ctx.offset;
    if (_scan_cursor_616 >>> 0 > (_scanner_data_604.end - _scanner_data_604.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_601 = _scanner_data_start_605 + _scan_cursor_616 | 0;
    const _input_end_603 = _scanner_data_start_605 + (_scanner_data_604.end - _scanner_data_604.start | 0) | 0;
    const _start_602 = _cursor_601;
    let _accept_state_606 = -1;
    let _match_end_607 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_601 < _input_end_603) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_614 = _scanner_data_604.str.charCodeAt(_cursor_601);
              _cursor_601 = _cursor_601 + 1 | 0;
              if (_next_char_614 < 33) {
                if (_next_char_614 < 13) {
                  if (_next_char_614 >= 9 && _next_char_614 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_614 > 13) {
                    if (_next_char_614 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_614 > 43) {
                  if (_next_char_614 < 94) {
                    if (_next_char_614 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_614 > 92) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_614 > 56319) {
                      if (_next_char_614 < 57344) {
                        _accept_state_606 = 0;
                        _match_end_607 = _cursor_601;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_601 < _input_end_603) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_612 = _scanner_data_604.str.charCodeAt(_cursor_601);
                  _cursor_601 = _cursor_601 + 1 | 0;
                  if (_next_char_612 < 32) {
                    if (_next_char_612 < 11) {
                      if (_next_char_612 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_612 > 12) {
                        if (_next_char_612 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_612 > 32) {
                      if (_next_char_612 < 45) {
                        if (_next_char_612 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_612 > 92) {
                          if (_next_char_612 < 94) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_606 = 1;
        _match_end_607 = _cursor_601;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_606 = 2;
      _match_end_607 = _cursor_601;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$3 = _accept_state_606;
    switch (_bind$3) {
      case 2: {
        const _p = _match_end_607 - _scanner_data_start_605 | 0;
        ctx.offset = _p;
        continue _L;
      }
      case 1: {
        const _p$2 = _match_end_607 - _scanner_data_start_605 | 0;
        ctx.offset = _p$2;
        _tmp = new _M0DTPC14json4Json5Array(vec);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$3 = _start_602 - _scanner_data_start_605 | 0;
        ctx.offset = _p$3;
        const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth) {
  const _bind = [];
  const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Object(map));
  }
  if (remaining_available_depth <= 0) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack12InsideObject(map, name, _M0DTPC14json11ParserStack9Outermost__));
    let _tmp;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  let _tmp;
  _L: while (true) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    let _tmp$2;
    if (_bind$4 === undefined) {
      const _bind$5 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$2 = _ok._0;
      } else {
        return _bind$5;
      }
    } else {
      const _Some = _bind$4;
      _tmp$2 = _Some;
    }
    _M0MPB3Map3setGsRPC14json4JsonE(map, name, _tmp$2);
    const _scanner_data_713 = ctx.input;
    const _scanner_data_start_714 = _scanner_data_713.start;
    const _scan_cursor_725 = ctx.offset;
    if (_scan_cursor_725 >>> 0 > (_scanner_data_713.end - _scanner_data_713.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_710 = _scanner_data_start_714 + _scan_cursor_725 | 0;
    const _input_end_712 = _scanner_data_start_714 + (_scanner_data_713.end - _scanner_data_713.start | 0) | 0;
    const _start_711 = _cursor_710;
    let _accept_state_715 = -1;
    let _match_end_716 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_710 < _input_end_712) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_723 = _scanner_data_713.str.charCodeAt(_cursor_710);
              _cursor_710 = _cursor_710 + 1 | 0;
              if (_next_char_723 < 33) {
                if (_next_char_723 < 13) {
                  if (_next_char_723 >= 9 && _next_char_723 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_723 > 13) {
                    if (_next_char_723 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_723 > 43) {
                  if (_next_char_723 < 126) {
                    if (_next_char_723 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_723 > 124) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_723 > 56319) {
                      if (_next_char_723 < 57344) {
                        _accept_state_715 = 0;
                        _match_end_716 = _cursor_710;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_710 < _input_end_712) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_721 = _scanner_data_713.str.charCodeAt(_cursor_710);
                  _cursor_710 = _cursor_710 + 1 | 0;
                  if (_next_char_721 < 32) {
                    if (_next_char_721 < 11) {
                      if (_next_char_721 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_721 > 12) {
                        if (_next_char_721 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_721 > 32) {
                      if (_next_char_721 < 45) {
                        if (_next_char_721 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_721 > 124) {
                          if (_next_char_721 < 126) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_715 = 1;
        _match_end_716 = _cursor_710;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_715 = 2;
      _match_end_716 = _cursor_710;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$5 = _accept_state_715;
    switch (_bind$5) {
      case 2: {
        const _p = _match_end_716 - _scanner_data_start_714 | 0;
        ctx.offset = _p;
        continue _L;
      }
      case 1: {
        const _p$2 = _match_end_716 - _scanner_data_start_714 | 0;
        ctx.offset = _p$2;
        _tmp = new _M0DTPC14json4Json6Object(map);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$3 = _start_711 - _scanner_data_start_714 | 0;
        ctx.offset = _p$3;
        const _bind$6 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0FPC14json13parse_2einner(input, max_nesting_depth, reject_duplicate_keys, preserve_number_repr) {
  const ctx = _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr);
  const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
  let _bind$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _bind$2 = _ok._0;
  } else {
    return _bind;
  }
  let val;
  if (_bind$2 === undefined) {
    const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, max_nesting_depth);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      val = _ok._0;
    } else {
      return _bind$3;
    }
  } else {
    const _Some = _bind$2;
    val = _Some;
  }
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return ctx.offset >= ctx.end_offset ? new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(val) : _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
}
function _M0FPC14json20need__escape__scalar(str, escape_slash, start, end) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _p = str.charCodeAt(i);
      if (_p === 34 || (_p === 92 || (_p < 32 || escape_slash && _p === 47))) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPC14json12need__escape(str, escape_slash) {
  return _M0FPC14json20need__escape__scalar(str, escape_slash, 0, str.length);
}
function _M0FPC14json13write__escape(buf, code) {
  switch (code) {
    case 34: {
      const _p = "\\\"";
      buf.val = `${buf.val}${_p}`;
      return;
    }
    case 92: {
      const _p$2 = "\\\\";
      buf.val = `${buf.val}${_p$2}`;
      return;
    }
    case 47: {
      const _p$3 = "\\/";
      buf.val = `${buf.val}${_p$3}`;
      return;
    }
    case 10: {
      const _p$4 = "\\n";
      buf.val = `${buf.val}${_p$4}`;
      return;
    }
    case 13: {
      const _p$5 = "\\r";
      buf.val = `${buf.val}${_p$5}`;
      return;
    }
    case 8: {
      const _p$6 = "\\b";
      buf.val = `${buf.val}${_p$6}`;
      return;
    }
    case 9: {
      const _p$7 = "\\t";
      buf.val = `${buf.val}${_p$7}`;
      return;
    }
    case 12: {
      const _p$8 = "\\f";
      buf.val = `${buf.val}${_p$8}`;
      return;
    }
    default: {
      const _p$9 = "\\u00";
      buf.val = `${buf.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(buf, _M0MPC14byte4Byte7to__hex(code & 255));
      return;
    }
  }
}
function _M0FPC14json14write__escaped(buf, str, escape_slash) {
  if (!_M0FPC14json12need__escape(str, escape_slash)) {
    buf.val = `${buf.val}${str}`;
    return undefined;
  }
  const _bind = str.length;
  let _tmp = 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const run_start = _tmp$2;
    if (i < _bind) {
      const code = str.charCodeAt(i);
      if (code === 34 || (code === 92 || (code < 32 || escape_slash && code === 47))) {
        _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string6String19exact__view_2einner(str, run_start, i));
        _M0FPC14json13write__escape(buf, code);
        _tmp = i + 1 | 0;
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string6String19exact__view_2einner(str, run_start, undefined));
      return;
    }
  }
}
function _M0FPC14json13write__indent(buf, cache, level, indent) {
  while (true) {
    if (cache.len <= level) {
      if (cache.len >= 1) {
        const _bind = cache.len - 1 | 0;
        const _last = cache.buf[_bind];
        _M0MPC15array5Array4pushGUiiEE(cache, `${_last}${_M0MPC16string6String6repeat(" ", indent)}`);
      } else {
        _M0MPC15array5Array4pushGUiiEE(cache, "\n");
      }
      continue;
    } else {
      break;
    }
  }
  if (level < 0 || level >= cache.len) {
    $panic();
  }
  const _p = cache.buf[level];
  buf.val = `${buf.val}${_p}`;
}
function _M0MPC14json4Json17stringify_2einner(self, escape_slash, indent, replacer) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(0);
  const indent_cache = new _M0TPB5ArrayGsE([], 0);
  const stack = new _M0TPB5ArrayGRPC14json10WriteFrameE([], 0);
  let depth = 0;
  let _tmp = self;
  _L: while (true) {
    const x = _tmp;
    if (x === undefined) {
      if (stack.len === 0) {
        break;
      } else {
        const _bind = stack.len - 1 | 0;
        const _x = stack.buf[_bind];
        if (_x.$tag === 0) {
          const _Array = _x;
          const _arr = _Array._0;
          const _i = _Array._1;
          if (_i < _arr.len) {
            if (_i < 0 || _i >= _arr.len) {
              $panic();
            }
            const element = _arr.buf[_i];
            _Array._1 = _i + 1 | 0;
            if (_i > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
            }
            _tmp = element;
            continue;
          } else {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
            _tmp = undefined;
            continue;
          }
        } else {
          const _Object = _x;
          const _iterator = _Object._0;
          const _first = _Object._1;
          const _bind$2 = _M0MPB4Iter4nextGUsRP38404_2d3212griddiagnose8analysis12PhaseReadingEE(_iterator);
          if (_bind$2 === undefined) {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0 && !_first) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
            _tmp = undefined;
            continue;
          } else {
            const _Some = _bind$2;
            const _x$2 = _Some;
            const _k = _x$2._0;
            const _v = _x$2._1;
            let v2 = _v;
            if (replacer === undefined) {
            } else {
              const _Some$2 = replacer;
              const _replacer = _Some$2;
              const _func = _replacer.f;
              const _bind$3 = _func(_k, _v);
              if (_bind$3 === undefined) {
                _tmp = undefined;
                continue;
              } else {
                const _Some$3 = _bind$3;
                const _v$2 = _Some$3;
                v2 = _v$2;
              }
            }
            if (!_first) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
            }
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
            _M0FPC14json14write__escaped(buf, _k, escape_slash);
            const _p = "\":";
            buf.val = `${buf.val}${_p}`;
            if (indent > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
            }
            _Object._1 = false;
            _tmp = v2;
            continue;
          }
        }
      }
    } else {
      const _Some = x;
      const _value = _Some;
      switch (_value.$tag) {
        case 6: {
          const _Object = _value;
          const _members = _Object._0;
          if (_members.size === 0) {
            const _p = "{}";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
            _M0MPC15array5Array4pushGUiiEE(stack, new _M0DTPC14json10WriteFrame6Object(_M0MPB3Map4iterGsRPC14json4JsonE(_members), true));
          }
          break;
        }
        case 5: {
          const _Array = _value;
          const _arr = _Array._0;
          if (_arr.len === 0) {
            const _p = "[]";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0MPC15array5Array4pushGUiiEE(stack, new _M0DTPC14json10WriteFrame5Array(_arr, 0));
          }
          break;
        }
        case 4: {
          const _String = _value;
          const _s = _String._0;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          _M0FPC14json14write__escaped(buf, _s, escape_slash);
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          break;
        }
        case 3: {
          const _Number = _value;
          const _n = _Number._0;
          const _repr = _Number._1;
          if (_repr === undefined) {
            if (!(_n >= _M0FPB18double__min__value && _n <= _M0FPB18double__max__value)) {
              _tmp = _M0MPC14json4Json4JsonGdE(_n);
              continue _L;
            } else {
              _M0MPB13StringBuilder13write__objectGdE(buf, _n);
            }
          } else {
            const _Some$2 = _repr;
            const _r = _Some$2;
            buf.val = `${buf.val}${_r}`;
          }
          break;
        }
        case 1: {
          const _p = "true";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 2: {
          const _p$2 = "false";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        default: {
          const _p$3 = "null";
          buf.val = `${buf.val}${_p$3}`;
        }
      }
      _tmp = undefined;
      continue;
    }
  }
  return buf.val;
}
function _M0FPC28encoding4utf814encode_2einner(str, bom) {
  return _M0FPC28encoding4utf816encode__utf8__js(str.str, str.start, str.end - str.start | 0, bom);
}
function _M0IP38404_2d3212griddiagnose5model11CausalClassPB2Eq5equal(_x_70, _x_71) {
  switch (_x_70) {
    case 0: {
      if (_x_71 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_71 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_71 === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      if (_x_71 === 3) {
        return true;
      } else {
        return false;
      }
    }
    case 4: {
      if (_x_71 === 4) {
        return true;
      } else {
        return false;
      }
    }
    case 5: {
      if (_x_71 === 5) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_71 === 6) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0IP38404_2d3212griddiagnose5model8SeverityPB2Eq5equal(_x_66, _x_67) {
  if (_x_66 === 0) {
    if (_x_67 === 0) {
      return true;
    } else {
      return false;
    }
  } else {
    if (_x_67 === 1) {
      return true;
    } else {
      return false;
    }
  }
}
function _M0MP38404_2d3212griddiagnose5model17DiagnosticProfile17fingerprint__text(self) {
  return `${self.version}|phase=${String(self.phase_present_ratio)}|unbalance=${String(self.unbalance_warning_percent)},${String(self.unbalance_critical_percent)}|u=${String(self.undervoltage_ratio)}|o=${String(self.overvoltage_ratio)}|sag=${String(self.sag_ratio)}|swell=${String(self.swell_ratio)}|duration=${String(self.minimum_event_duration_sec)}|stale=${String(self.stale_after_sec)}|stuck=${String(self.stuck_window_sec)}`;
}
function _M0MP38404_2d3212griddiagnose5model8Severity10to__string(self) {
  if (self === 0) {
    return "warning";
  } else {
    return "critical";
  }
}
function _M0MP38404_2d3212griddiagnose5model11FindingKind10to__string(self) {
  switch (self) {
    case 0: {
      return "phase_loss";
    }
    case 1: {
      return "voltage_unbalance";
    }
    case 2: {
      return "undervoltage";
    }
    case 3: {
      return "overvoltage";
    }
    case 4: {
      return "voltage_sag";
    }
    case 5: {
      return "voltage_swell";
    }
    case 6: {
      return "missing_series";
    }
    case 7: {
      return "clock_anomaly";
    }
    case 8: {
      return "stale_series";
    }
    case 9: {
      return "constant_series";
    }
    default: {
      return "topology_mismatch";
    }
  }
}
function _M0MP38404_2d3212griddiagnose5model11CausalClass10to__string(self) {
  switch (self) {
    case 0: {
      return "no_incident";
    }
    case 1: {
      return "supply_fault";
    }
    case 2: {
      return "measurement_issue";
    }
    case 3: {
      return "topology_issue";
    }
    case 4: {
      return "model_inapplicable";
    }
    case 5: {
      return "mixed";
    }
    default: {
      return "undetermined";
    }
  }
}
function _M0MP38404_2d3212griddiagnose5model8NodeKind10to__string(self) {
  switch (self) {
    case 0: {
      return "source";
    }
    case 1: {
      return "junction";
    }
    default: {
      return "meter";
    }
  }
}
function _M0MP38404_2d3212griddiagnose5model4Node3new(id, kind, label, asset_id, longitude, latitude) {
  let label$2;
  _L: {
    _L$2: {
      if (label === undefined) {
        break _L$2;
      } else {
        const _Some = label;
        const _value = _Some;
        const _p = "";
        if (!(_value === _p)) {
          label$2 = _value;
        } else {
          break _L$2;
        }
      }
      break _L;
    }
    label$2 = id;
  }
  let asset_id$2;
  _L$2: {
    _L$3: {
      if (asset_id === undefined) {
        break _L$3;
      } else {
        const _Some = asset_id;
        const _value = _Some;
        const _p = "";
        if (!(_value === _p)) {
          asset_id$2 = _value;
        } else {
          break _L$3;
        }
      }
      break _L$2;
    }
    asset_id$2 = id;
  }
  return new _M0TP38404_2d3212griddiagnose5model4Node(id, label$2, kind, asset_id$2, longitude, latitude);
}
function _M0MP38404_2d3212griddiagnose5model4Edge3new(id, from_id, to_id, section, asset_id, cable_id, cabinet_id) {
  let section$2;
  _L: {
    _L$2: {
      if (section === undefined) {
        break _L$2;
      } else {
        const _Some = section;
        const _value = _Some;
        const _p = "";
        if (!(_value === _p)) {
          section$2 = _value;
        } else {
          break _L$2;
        }
      }
      break _L;
    }
    section$2 = id;
  }
  let asset_id$2;
  _L$2: {
    _L$3: {
      if (asset_id === undefined) {
        break _L$3;
      } else {
        const _Some = asset_id;
        const _value = _Some;
        const _p = "";
        if (!(_value === _p)) {
          asset_id$2 = _value;
        } else {
          break _L$3;
        }
      }
      break _L$2;
    }
    asset_id$2 = id;
  }
  let cable_id$2;
  if (cable_id === undefined) {
    cable_id$2 = "";
  } else {
    const _Some = cable_id;
    cable_id$2 = _Some;
  }
  let cabinet_id$2;
  if (cabinet_id === undefined) {
    cabinet_id$2 = "";
  } else {
    const _Some = cabinet_id;
    cabinet_id$2 = _Some;
  }
  return new _M0TP38404_2d3212griddiagnose5model4Edge(id, from_id, to_id, section$2, asset_id$2, cable_id$2, cabinet_id$2);
}
function _M0MP38404_2d3212griddiagnose5model7Network3new(root_id, nodes, edges) {
  return new _M0TP38404_2d3212griddiagnose5model7Network(root_id, nodes, edges);
}
function _M0MP38404_2d3212griddiagnose5model7Network10find__node(self, id) {
  let i = 0;
  while (true) {
    if (i < self.nodes.len) {
      const _bind = self.nodes;
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      if (_bind.buf[_bind$2].id === id) {
        return i;
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0MP38404_2d3212griddiagnose5model10PowerState10to__string(self) {
  switch (self) {
    case 0: {
      return "energized";
    }
    case 1: {
      return "outage";
    }
    default: {
      return "unknown";
    }
  }
}
function _M0MP38404_2d3212griddiagnose5model11Observation3new(node_id, state, confidence, observed_at) {
  return new _M0TP38404_2d3212griddiagnose5model11Observation(node_id, state, confidence, observed_at);
}
function _M0MP38404_2d3212griddiagnose5model15InferenceResult3top(self) {
  return _M0MPC15array5Array3getGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(self.candidates, 0);
}
function _M0MP38404_2d3212griddiagnose5model13AnalysisError8describe(self) {
  switch (self.$tag) {
    case 9: {
      const _Parse = self;
      const _message = _Parse._0;
      return `JSON parse error: ${_message}`;
    }
    case 8: {
      const _InvalidInput = self;
      const _message$2 = _InvalidInput._0;
      return `invalid input: ${_message$2}`;
    }
    default: {
      const _Topology = self;
      const _message$3 = _Topology._0;
      return `invalid topology: ${_message$3}`;
    }
  }
}
function _M0FPC14math13math__pow__js(_tmp, _tmp$2) {
  return Math.pow(_tmp, _tmp$2);
}
function _M0FPC14math3pow(base, exponent) {
  if (base === 1) {
    return 1;
  }
  if (base === -1 && (exponent === _M0FPC16double8infinity || exponent === _M0FPC16double13neg__infinity)) {
    return 1;
  }
  return _M0FPC14math13math__pow__js(base, exponent);
}
function _M0FPC14math2ln(_tmp) {
  return Math.log(_tmp);
}
function _M0FPC14math3exp(_tmp) {
  return Math.exp(_tmp);
}
function _M0FP311moonbitlang1x6crypto22bytes__to__hex__stringGAyE(input) {
  const length = input.length;
  const buffer = _M0MPB13StringBuilder21StringBuilder_2einner(Math.imul(length, 2) | 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      const byte = i >>> 0 < input.length ? input[i] : $oob();
      const high = byte >>> 4 & 15;
      const low = byte & 15;
      const _p = high >>> 0 < _M0FP311moonbitlang1x6crypto11hex__digits.length ? _M0FP311moonbitlang1x6crypto11hex__digits[high] : $oob();
      buffer.val = `${buffer.val}${_p}`;
      const _p$2 = low >>> 0 < _M0FP311moonbitlang1x6crypto11hex__digits.length ? _M0FP311moonbitlang1x6crypto11hex__digits[low] : $oob();
      buffer.val = `${buffer.val}${_p$2}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buffer.val;
}
function _M0FP311moonbitlang1x6crypto24arr__u32__to__u8be__into(x, buffer, offset) {
  const idx = new _M0TPB8MutLocalGiE(offset);
  while (true) {
    const _p = _M0MPB4Iter4nextGjE(x);
    if (_p === undefined) {
      return;
    } else {
      const _p$2 = _p;
      const _p$3 = _p$2;
      const _tmp = idx.val;
      const _p$4 = _p$3 >>> 24 | 0;
      if (_tmp >>> 0 < buffer.length) {
        buffer[_tmp] = _p$4 & 255;
      } else {
        $oob();
      }
      const _tmp$2 = idx.val + 1 | 0;
      const _p$5 = _p$3 >>> 16 | 0;
      if (_tmp$2 >>> 0 < buffer.length) {
        buffer[_tmp$2] = _p$5 & 255;
      } else {
        $oob();
      }
      const _tmp$3 = idx.val + 2 | 0;
      const _p$6 = _p$3 >>> 8 | 0;
      if (_tmp$3 >>> 0 < buffer.length) {
        buffer[_tmp$3] = _p$6 & 255;
      } else {
        $oob();
      }
      const _tmp$4 = idx.val + 3 | 0;
      if (_tmp$4 >>> 0 < buffer.length) {
        buffer[_tmp$4] = _p$3 & 255;
      } else {
        $oob();
      }
      idx.val = idx.val + 4 | 0;
      continue;
    }
  }
}
function _M0FP311moonbitlang1x6crypto23parse__be__u32x16__into(bytes, byte_offset, words) {
  let _tmp = 0;
  while (true) {
    const word_offset = _tmp;
    if (word_offset < 16) {
      const offset = byte_offset + (Math.imul(word_offset, 4) | 0) | 0;
      const _p = bytes[offset];
      const _tmp$2 = _p << 24;
      const _p$2 = bytes[offset + 1 | 0];
      const _tmp$3 = _tmp$2 | _p$2 << 16;
      const _p$3 = bytes[offset + 2 | 0];
      const _tmp$4 = _tmp$3 | _p$3 << 8;
      const _p$4 = bytes[offset + 3 | 0];
      words[word_offset] = _tmp$4 | _p$4;
      _tmp = word_offset + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MP311moonbitlang1x6crypto6SHA25625new__with__initial__state(reg) {
  return new _M0TP311moonbitlang1x6crypto6SHA256(reg, 0n, $makebytes(64, 0), 0);
}
function _M0MP311moonbitlang1x6crypto6SHA25611new_2einner(reg) {
  return _M0MP311moonbitlang1x6crypto6SHA25625new__with__initial__state(reg);
}
function _M0MP311moonbitlang1x6crypto6SHA2563new(reg$46$opt) {
  let reg;
  if (reg$46$opt === undefined) {
    reg = [1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225];
  } else {
    const _Some = reg$46$opt;
    reg = _Some;
  }
  return _M0MP311moonbitlang1x6crypto6SHA25611new_2einner(reg);
}
function _M0MP311moonbitlang1x6crypto6SHA2569transform(data, reg, w) {
  if (reg.length === 8) {
    if (w.length === 16) {
      let a = reg[0];
      let b = reg[1];
      let c = reg[2];
      let d = reg[3];
      let e = reg[4];
      let f = reg[5];
      let g = reg[6];
      let h = reg[7];
      _M0FP311moonbitlang1x6crypto23parse__be__u32x16__into(data, 0, w);
      let _tmp = 0;
      while (true) {
        const index = _tmp;
        if (index < 64) {
          let word;
          if (index < 16) {
            word = w[index];
          } else {
            const sigma_0_source = w[index + 1 & 15];
            const sigma_0 = (sigma_0_source >>> 7 | sigma_0_source << 25) ^ (sigma_0_source >>> 18 | sigma_0_source << 14) ^ (sigma_0_source >>> 3 | 0);
            const sigma_1_source = w[index + 14 & 15];
            const sigma_1 = (sigma_1_source >>> 17 | sigma_1_source << 15) ^ (sigma_1_source >>> 19 | sigma_1_source << 13) ^ (sigma_1_source >>> 10 | 0);
            const slot = index & 15;
            const word$2 = (((((w[slot] >>> 0) + (sigma_0 >>> 0) | 0) >>> 0) + (w[index + 9 & 15] >>> 0) | 0) >>> 0) + (sigma_1 >>> 0) | 0;
            w[slot] = word$2;
            word = word$2;
          }
          const _p = e;
          const _tmp$2 = _p >>> 6 | _p << 26;
          const _p$2 = e;
          const _tmp$3 = _tmp$2 ^ (_p$2 >>> 11 | _p$2 << 21);
          const _p$3 = e;
          const big_sigma_1 = _tmp$3 ^ (_p$3 >>> 25 | _p$3 << 7);
          const _tmp$4 = (h >>> 0) + (big_sigma_1 >>> 0) | 0;
          const _p$4 = e;
          const _p$5 = f;
          const _p$6 = g;
          const t_1 = (((((_tmp$4 >>> 0) + (((_p$5 ^ _p$6) & _p$4 ^ _p$6) >>> 0) | 0) >>> 0) + ((index >>> 0 < _M0FP311moonbitlang1x6crypto9sha256__t.length ? _M0FP311moonbitlang1x6crypto9sha256__t[index] : $oob()) >>> 0) | 0) >>> 0) + (word >>> 0) | 0;
          const _p$7 = a;
          const _tmp$5 = _p$7 >>> 2 | _p$7 << 30;
          const _p$8 = a;
          const _tmp$6 = _tmp$5 ^ (_p$8 >>> 13 | _p$8 << 19);
          const _p$9 = a;
          const big_sigma_0 = _tmp$6 ^ (_p$9 >>> 22 | _p$9 << 10);
          const _p$10 = a;
          const _p$11 = b;
          const _p$12 = c;
          const t_2 = (big_sigma_0 >>> 0) + ((_p$10 & _p$11 | _p$10 & _p$12 | _p$11 & _p$12) >>> 0) | 0;
          h = g;
          g = f;
          f = e;
          e = (d >>> 0) + (t_1 >>> 0) | 0;
          d = c;
          c = b;
          b = a;
          a = (t_1 >>> 0) + (t_2 >>> 0) | 0;
          _tmp = index + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      reg[0] = (reg[0] >>> 0) + (a >>> 0) | 0;
      reg[1] = (reg[1] >>> 0) + (b >>> 0) | 0;
      reg[2] = (reg[2] >>> 0) + (c >>> 0) | 0;
      reg[3] = (reg[3] >>> 0) + (d >>> 0) | 0;
      reg[4] = (reg[4] >>> 0) + (e >>> 0) | 0;
      reg[5] = (reg[5] >>> 0) + (f >>> 0) | 0;
      reg[6] = (reg[6] >>> 0) + (g >>> 0) | 0;
      reg[7] = (reg[7] >>> 0) + (h >>> 0) | 0;
      return;
    } else {
      $panic();
      return;
    }
  } else {
    $panic();
    return;
  }
}
function _M0MP311moonbitlang1x6crypto6SHA2566updateGzE(self, data) {
  const w = $make_array_len_and_init(16, 0);
  const data_len = data.length;
  let offset = 0;
  while (true) {
    if (offset < data_len) {
      const _p = 64 - self.buf_index | 0;
      const _p$2 = data_len - offset | 0;
      const min_len = _p > _p$2 ? _p$2 : _p;
      _M0IPC15bytes5BytesP311moonbitlang1x6crypto10ByteSource8blit__to(data, self.buf, min_len, offset, self.buf_index);
      self.buf_index = self.buf_index + min_len | 0;
      if (self.buf_index === 64) {
        self.len = BigInt.asUintN(64, self.len + 512n);
        self.buf_index = 0;
        _M0MP311moonbitlang1x6crypto6SHA2569transform(self.buf, self.reg, w);
      }
      offset = offset + min_len | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MP311moonbitlang1x6crypto6SHA25624__finalize__into_2einner(self, buffer, size, offset) {
  const data = $makebytes(64, 0);
  const w = $make_array_len_and_init(16, 0);
  let cnt = self.buf_index;
  const _tmp = self.len;
  const _p = cnt;
  const len = BigInt.asUintN(64, _tmp + BigInt.asUintN(64, 8n * BigInt.asUintN(64, BigInt(_p))));
  _M0MPC15array10FixedArray16blit__to_2einnerGyE(self.buf, data, cnt, 0, 0);
  const reg = _M0MPC15array10FixedArray4copyGjE(self.reg);
  const _tmp$2 = cnt;
  if (_tmp$2 >>> 0 < data.length) {
    data[_tmp$2] = 128;
  } else {
    $oob();
  }
  cnt = cnt + 1 | 0;
  if (cnt > 56) {
    _M0MP311moonbitlang1x6crypto6SHA2569transform(data, reg, w);
    _M0MPC15array10FixedArray12fill_2einnerGyE(data, 0, 0, undefined);
  }
  const _p$2 = BigInt.asUintN(64, BigInt.asUintN(64, len) >> BigInt(56 & 63));
  data[56] = (Number(BigInt.asIntN(32, _p$2)) | 0) & 255;
  const _p$3 = BigInt.asUintN(64, BigInt.asUintN(64, len) >> BigInt(48 & 63));
  data[57] = (Number(BigInt.asIntN(32, _p$3)) | 0) & 255;
  const _p$4 = BigInt.asUintN(64, BigInt.asUintN(64, len) >> BigInt(40 & 63));
  data[58] = (Number(BigInt.asIntN(32, _p$4)) | 0) & 255;
  const _p$5 = BigInt.asUintN(64, BigInt.asUintN(64, len) >> BigInt(32 & 63));
  data[59] = (Number(BigInt.asIntN(32, _p$5)) | 0) & 255;
  const _p$6 = BigInt.asUintN(64, BigInt.asUintN(64, len) >> BigInt(24 & 63));
  data[60] = (Number(BigInt.asIntN(32, _p$6)) | 0) & 255;
  const _p$7 = BigInt.asUintN(64, BigInt.asUintN(64, len) >> BigInt(16 & 63));
  data[61] = (Number(BigInt.asIntN(32, _p$7)) | 0) & 255;
  const _p$8 = BigInt.asUintN(64, BigInt.asUintN(64, len) >> BigInt(8 & 63));
  data[62] = (Number(BigInt.asIntN(32, _p$8)) | 0) & 255;
  const _p$9 = BigInt.asUintN(64, BigInt.asUintN(64, len) >> BigInt(0 & 63));
  data[63] = (Number(BigInt.asIntN(32, _p$9)) | 0) & 255;
  _M0MP311moonbitlang1x6crypto6SHA2569transform(data, reg, w);
  _M0FP311moonbitlang1x6crypto24arr__u32__to__u8be__into(_M0MPB4Iter4takeGjE(_M0MPC15array10FixedArray4iterGjE(reg), size), buffer, offset);
}
function _M0MP311moonbitlang1x6crypto6SHA2568finalize(self) {
  const ret = $makebytes(32, 0);
  _M0MP311moonbitlang1x6crypto6SHA25624__finalize__into_2einner(self, ret, 8, 0);
  return ret;
}
function _M0FP311moonbitlang1x6crypto6sha256GzE(data) {
  const _self = _M0MP311moonbitlang1x6crypto6SHA2563new(undefined);
  _M0MP311moonbitlang1x6crypto6SHA2566updateGzE(_self, data);
  return _M0MP311moonbitlang1x6crypto6SHA2568finalize(_self);
}
function _M0IPC15bytes5BytesP311moonbitlang1x6crypto10ByteSource8blit__to(self, dst, len, src_offset, dst_offset) {
  _M0MPC15array10FixedArray17blit__from__bytes(dst, dst_offset, self, src_offset, len);
}
function _M0FP38404_2d3212griddiagnose8analysis16hash__text__part(value) {
  return `${_M0MPC13int3Int18to__string_2einner(_M0FPC28encoding4utf814encode_2einner(new _M0TPC16string10StringView(value, 0, value.length), false).length, 10)}:${value}`;
}
function _M0FP38404_2d3212griddiagnose8analysis20network__fingerprint(network) {
  const parts = new _M0TPB5ArrayGsE(["root", _M0FP38404_2d3212griddiagnose8analysis16hash__text__part(network.root_id)], 2);
  const _bind = network.nodes;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const node = _bind$3[_];
      _M0MPC15array5Array4pushGUiiEE(parts, "node");
      _M0MPC15array5Array4pushGUiiEE(parts, _M0FP38404_2d3212griddiagnose8analysis16hash__text__part(node.id));
      _M0MPC15array5Array4pushGUiiEE(parts, _M0FP38404_2d3212griddiagnose8analysis16hash__text__part(node.label));
      _M0MPC15array5Array4pushGUiiEE(parts, _M0MP38404_2d3212griddiagnose5model8NodeKind10to__string(node.kind));
      _M0MPC15array5Array4pushGUiiEE(parts, _M0FP38404_2d3212griddiagnose8analysis16hash__text__part(node.asset_id));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = network.edges;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const edge = _bind$6[_];
      _M0MPC15array5Array4pushGUiiEE(parts, "edge");
      _M0MPC15array5Array4pushGUiiEE(parts, _M0FP38404_2d3212griddiagnose8analysis16hash__text__part(edge.id));
      _M0MPC15array5Array4pushGUiiEE(parts, _M0FP38404_2d3212griddiagnose8analysis16hash__text__part(edge.from_id));
      _M0MPC15array5Array4pushGUiiEE(parts, _M0FP38404_2d3212griddiagnose8analysis16hash__text__part(edge.to_id));
      _M0MPC15array5Array4pushGUiiEE(parts, _M0FP38404_2d3212griddiagnose8analysis16hash__text__part(edge.section));
      _M0MPC15array5Array4pushGUiiEE(parts, _M0FP38404_2d3212griddiagnose8analysis16hash__text__part(edge.asset_id));
      _M0MPC15array5Array4pushGUiiEE(parts, _M0FP38404_2d3212griddiagnose8analysis16hash__text__part(edge.cable_id));
      _M0MPC15array5Array4pushGUiiEE(parts, _M0FP38404_2d3212griddiagnose8analysis16hash__text__part(edge.cabinet_id));
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MPC15array5Array4joinGsE(parts, _M0FP38404_2d3212griddiagnose8analysis20network__fingerprintN6recordS4742);
}
function _M0FP38404_2d3212griddiagnose8analysis24observation__fingerprint(value) {
  return `${_M0FP38404_2d3212griddiagnose8analysis16hash__text__part(value.node_id)}:${_M0MP38404_2d3212griddiagnose5model10PowerState10to__string(value.state)}:${String(value.confidence)}:${String(value.observed_at)}`;
}
function _M0FP38404_2d3212griddiagnose8analysis27phase__reading__fingerprint(value) {
  return `${_M0FP38404_2d3212griddiagnose8analysis16hash__text__part(value.node_id)}:${_M0FP38404_2d3212griddiagnose8analysis16hash__text__part(value.source_id)}:${_M0FP38404_2d3212griddiagnose8analysis16hash__text__part(value.asset_id)}:${String(value.timestamp)}:${String(value.a_voltage)}:${String(value.b_voltage)}:${String(value.c_voltage)}:${String(value.a_current)}:${String(value.b_current)}:${String(value.c_current)}`;
}
function _M0FP38404_2d3212griddiagnose8analysis28voltage__series__fingerprint(value) {
  const parts = new _M0TPB5ArrayGsE([_M0FP38404_2d3212griddiagnose8analysis16hash__text__part(value.node_id), _M0FP38404_2d3212griddiagnose8analysis16hash__text__part(value.source_id), _M0FP38404_2d3212griddiagnose8analysis16hash__text__part(value.phase), String(value.nominal_voltage)], 4);
  const _bind = value.samples;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const point = _bind$3[_];
      _M0MPC15array5Array4pushGUiiEE(parts, `${String(point.timestamp)}:${String(point.voltage)}`);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MPC15array5Array4joinGsE(parts, _M0FP38404_2d3212griddiagnose8analysis28voltage__series__fingerprintN6recordS4759);
}
function _M0FP38404_2d3212griddiagnose8analysis30telemetry__series__fingerprint(value) {
  const parts = new _M0TPB5ArrayGsE([_M0FP38404_2d3212griddiagnose8analysis16hash__text__part(value.node_id), _M0FP38404_2d3212griddiagnose8analysis16hash__text__part(value.source_id), _M0FP38404_2d3212griddiagnose8analysis16hash__text__part(value.channel_id), _M0FP38404_2d3212griddiagnose8analysis16hash__text__part(value.asset_id)], 4);
  const _bind = value.samples;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const point = _bind$3[_];
      _M0MPC15array5Array4pushGUiiEE(parts, `${String(point.timestamp)}:${String(point.value)}`);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MPC15array5Array4joinGsE(parts, _M0FP38404_2d3212griddiagnose8analysis30telemetry__series__fingerprintN6recordS4768);
}
function _M0FP38404_2d3212griddiagnose8analysis27topology__link__fingerprint(value) {
  return `${_M0FP38404_2d3212griddiagnose8analysis16hash__text__part(value.node_id)}:${_M0FP38404_2d3212griddiagnose8analysis16hash__text__part(value.declared_parent_id)}:${_M0FP38404_2d3212griddiagnose8analysis16hash__text__part(value.observed_parent_id)}`;
}
function _M0FP38404_2d3212griddiagnose8analysis36diagnostic__input__fingerprint__text(input) {
  const parts = new _M0TPB5ArrayGsE(["griddiagnose.input.v1", String(input.analysis_time)], 2);
  const _bind = input.network;
  if (_bind === undefined) {
    _M0MPC15array5Array4pushGUiiEE(parts, "network=none");
  } else {
    const _Some = _bind;
    const _network = _Some;
    _M0MPC15array5Array4pushGUiiEE(parts, `network=${_M0FP38404_2d3212griddiagnose8analysis20network__fingerprint(_network)}`);
  }
  const _bind$2 = input.outage_observations;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const item = _bind$4[_];
      _M0MPC15array5Array4pushGUiiEE(parts, `observation=${_M0FP38404_2d3212griddiagnose8analysis24observation__fingerprint(item)}`);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$5 = input.phase_readings;
  const _bind$6 = _bind$5.len;
  const _bind$7 = _bind$5.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$6) {
      const item = _bind$7[_];
      _M0MPC15array5Array4pushGUiiEE(parts, `phase=${_M0FP38404_2d3212griddiagnose8analysis27phase__reading__fingerprint(item)}`);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$8 = input.voltage_series;
  const _bind$9 = _bind$8.len;
  const _bind$10 = _bind$8.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$9) {
      const item = _bind$10[_];
      _M0MPC15array5Array4pushGUiiEE(parts, `voltage=${_M0FP38404_2d3212griddiagnose8analysis28voltage__series__fingerprint(item)}`);
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$11 = input.telemetry_series;
  const _bind$12 = _bind$11.len;
  const _bind$13 = _bind$11.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$12) {
      const item = _bind$13[_];
      _M0MPC15array5Array4pushGUiiEE(parts, `telemetry=${_M0FP38404_2d3212griddiagnose8analysis30telemetry__series__fingerprint(item)}`);
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$14 = input.topology_links;
  const _bind$15 = _bind$14.len;
  const _bind$16 = _bind$14.buf;
  let _tmp$5 = 0;
  while (true) {
    const _ = _tmp$5;
    if (_ < _bind$15) {
      const item = _bind$16[_];
      _M0MPC15array5Array4pushGUiiEE(parts, `link=${_M0FP38404_2d3212griddiagnose8analysis27topology__link__fingerprint(item)}`);
      _tmp$5 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$17 = input.unknown_topology_edge_ids;
  const _bind$18 = _bind$17.len;
  const _bind$19 = _bind$17.buf;
  let _tmp$6 = 0;
  while (true) {
    const _ = _tmp$6;
    if (_ < _bind$18) {
      const edge_id = _bind$19[_];
      _M0MPC15array5Array4pushGUiiEE(parts, `unknown_edge=${_M0FP38404_2d3212griddiagnose8analysis16hash__text__part(edge_id)}`);
      _tmp$6 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MPC15array5Array4joinGsE(parts, _M0FP38404_2d3212griddiagnose8analysis36diagnostic__input__fingerprint__textN6recordS4778);
}
function _M0FP38404_2d3212griddiagnose8analysis10find__root(parents, item) {
  let current = item;
  while (true) {
    const _bind = current;
    if (_bind < 0 || _bind >= parents.len) {
      $panic();
    }
    if (parents.buf[_bind] !== current) {
      const _bind$2 = current;
      if (_bind$2 < 0 || _bind$2 >= parents.len) {
        $panic();
      }
      current = parents.buf[_bind$2];
      continue;
    } else {
      break;
    }
  }
  return current;
}
function _M0FP38404_2d3212griddiagnose8analysis16assess__topology(network, unknown_edge_ids) {
  const n = network.nodes.len;
  let unknown_edges;
  if (unknown_edge_ids === undefined) {
    unknown_edges = new _M0TPB5ArrayGsE([], 0);
  } else {
    const _Some = unknown_edge_ids;
    unknown_edges = _Some;
  }
  const warnings = new _M0TPB5ArrayGsE([], 0);
  if (n === 0) {
    _M0MPC15array5Array4pushGUiiEE(warnings, "topology contains no nodes");
    return new _M0TP38404_2d3212griddiagnose8analysis18TopologyAssessment("empty", 0, network.edges.len, 0, 0, unknown_edges, new _M0TPB5ArrayGsE([], 0), warnings);
  }
  const parents = _M0MPC15array5Array4makeGiE(n, 0);
  let _tmp = 0;
  while (true) {
    const index = _tmp;
    if (index < n) {
      if (index < 0 || index >= parents.len) {
        $panic();
      }
      parents.buf[index] = index;
      _tmp = index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let valid_edges = 0;
  const degrees = _M0MPC15array5Array4makeGiE(n, 0);
  const _bind = network.edges;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$2) {
      const edge = _bind$3[_];
      const from = _M0MP38404_2d3212griddiagnose5model7Network10find__node(network, edge.from_id);
      const to = _M0MP38404_2d3212griddiagnose5model7Network10find__node(network, edge.to_id);
      _L: {
        _L$2: {
          if (from === undefined) {
            break _L$2;
          } else {
            const _Some = from;
            const _left = _Some;
            if (to === undefined) {
              break _L$2;
            } else {
              const _Some$2 = to;
              const _right = _Some$2;
              valid_edges = valid_edges + 1 | 0;
              if (_left < 0 || _left >= degrees.len) {
                $panic();
              }
              const _bind$4 = degrees.buf[_left] + 1 | 0;
              if (_left < 0 || _left >= degrees.len) {
                $panic();
              }
              degrees.buf[_left] = _bind$4;
              if (_right < 0 || _right >= degrees.len) {
                $panic();
              }
              const _bind$5 = degrees.buf[_right] + 1 | 0;
              if (_right < 0 || _right >= degrees.len) {
                $panic();
              }
              degrees.buf[_right] = _bind$5;
              const root_left = _M0FP38404_2d3212griddiagnose8analysis10find__root(parents, _left);
              const root_right = _M0FP38404_2d3212griddiagnose8analysis10find__root(parents, _right);
              if (root_left !== root_right) {
                if (root_right < 0 || root_right >= parents.len) {
                  $panic();
                }
                parents.buf[root_right] = root_left;
              }
            }
          }
          break _L;
        }
        _M0MPC15array5Array4pushGUiiEE(warnings, `edge '${edge.id}' has an unknown endpoint`);
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const component_marker = _M0MPC15array5Array4makeGbE(n, false);
  let components = 0;
  let _tmp$3 = 0;
  while (true) {
    const index = _tmp$3;
    if (index < n) {
      const root = _M0FP38404_2d3212griddiagnose8analysis10find__root(parents, index);
      if (root < 0 || root >= component_marker.len) {
        $panic();
      }
      if (!component_marker.buf[root]) {
        if (root < 0 || root >= component_marker.len) {
          $panic();
        }
        component_marker.buf[root] = true;
        components = components + 1 | 0;
      }
      _tmp$3 = index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const raw_rank = (valid_edges - n | 0) + components | 0;
  const cycle_rank = raw_rank > 0 ? raw_rank : 0;
  const isolated = new _M0TPB5ArrayGsE([], 0);
  let _tmp$4 = 0;
  while (true) {
    const index = _tmp$4;
    if (index < n) {
      if (index < 0 || index >= degrees.len) {
        $panic();
      }
      if (degrees.buf[index] === 0) {
        const _bind$4 = network.nodes;
        if (index < 0 || index >= _bind$4.len) {
          $panic();
        }
        const _bind$5 = _bind$4.buf[index].kind;
        if (_bind$5 === 2) {
          const _bind$6 = network.nodes;
          if (index < 0 || index >= _bind$6.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGUiiEE(isolated, _bind$6.buf[index].id);
        }
      }
      _tmp$4 = index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const status = unknown_edges.len > 0 || isolated.len > 0 ? "partial" : components > 1 ? "disconnected" : cycle_rank > 0 ? "weakly_meshed" : "radial";
  if (components > 1) {
    _M0MPC15array5Array4pushGUiiEE(warnings, "network contains multiple connected components");
  }
  if (cycle_rank > 0) {
    _M0MPC15array5Array4pushGUiiEE(warnings, `network contains ${_M0MPC13int3Int18to__string_2einner(cycle_rank, 10)} independent cycle(s)`);
  }
  if (unknown_edges.len > 0) {
    _M0MPC15array5Array4pushGUiiEE(warnings, `topology is partial; ${_M0MPC13int3Int18to__string_2einner(unknown_edges.len, 10)} relationship(s) are unregistered`);
  }
  if (isolated.len > 0) {
    _M0MPC15array5Array4pushGUiiEE(warnings, `topology is partial; ${_M0MPC13int3Int18to__string_2einner(isolated.len, 10)} meter node(s) have no registered edge`);
  }
  return new _M0TP38404_2d3212griddiagnose8analysis18TopologyAssessment(status, n, valid_edges, components, cycle_rank, unknown_edges, isolated, warnings);
}
function _M0MP38404_2d3212griddiagnose8analysis13TopologyError8describe(self) {
  switch (self.$tag) {
    case 0: {
      return "network has no nodes";
    }
    case 1: {
      const _RootNotFound = self;
      const _id = _RootNotFound._0;
      return `root node '${_id}' was not found`;
    }
    case 2: {
      const _DuplicateNodeId = self;
      const _id$2 = _DuplicateNodeId._0;
      return `duplicate node id '${_id$2}'`;
    }
    case 3: {
      const _DuplicateEdgeId = self;
      const _id$3 = _DuplicateEdgeId._0;
      return `duplicate edge id '${_id$3}'`;
    }
    case 4: {
      const _UnknownEndpoint = self;
      const _id$4 = _UnknownEndpoint._0;
      return `edge references unknown node '${_id$4}'`;
    }
    case 5: {
      return "edge count must equal node count - 1";
    }
    default: {
      const _Disconnected = self;
      const _id$5 = _Disconnected._0;
      return `node '${_id$5}' is unreachable from the root`;
    }
  }
}
function _M0FP38404_2d3212griddiagnose8analysis11build__tree(network) {
  const n = network.nodes.len;
  if (n === 0) {
    const _p = _M0DTP38404_2d3212griddiagnose8analysis13TopologyError12EmptyNetwork__;
    return new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis4TreeRP38404_2d3212griddiagnose8analysis13TopologyErrorE3Err(_p);
  }
  const _bind = [];
  const node_index = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind, 0, 0), undefined);
  let _tmp = 0;
  while (true) {
    const index = _tmp;
    if (index < n) {
      const _bind$2 = network.nodes;
      if (index < 0 || index >= _bind$2.len) {
        $panic();
      }
      const id = _bind$2.buf[index].id;
      if (_M0MPB3Map8containsGsiE(node_index, id)) {
        const _p = new _M0DTP38404_2d3212griddiagnose8analysis13TopologyError15DuplicateNodeId(id);
        return new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis4TreeRP38404_2d3212griddiagnose8analysis13TopologyErrorE3Err(_p);
      }
      _M0MPB3Map3setGsiE(node_index, id, index);
      _tmp = index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$2 = _M0MPB3Map3getGsiE(node_index, network.root_id);
  let root;
  if (_bind$2 === undefined) {
    const _p = new _M0DTP38404_2d3212griddiagnose8analysis13TopologyError12RootNotFound(network.root_id);
    return new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis4TreeRP38404_2d3212griddiagnose8analysis13TopologyErrorE3Err(_p);
  } else {
    const _Some = _bind$2;
    root = _Some;
  }
  const edge_count = network.edges.len;
  if (edge_count !== (n - 1 | 0)) {
    const _p = _M0DTP38404_2d3212griddiagnose8analysis13TopologyError9NotRadial__;
    return new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis4TreeRP38404_2d3212griddiagnose8analysis13TopologyErrorE3Err(_p);
  }
  const adjacency = new _M0TPB5ArrayGRPB5ArrayGUiiEEE([], 0);
  const _bind$3 = [];
  const seen_edge_ids = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$3, 0, 0), undefined);
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < n) {
      _M0MPC15array5Array4pushGUiiEE(adjacency, new _M0TPB5ArrayGUiiEE([], 0));
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let e = 0;
  while (true) {
    if (e < edge_count) {
      const _bind$4 = network.edges;
      const _bind$5 = e;
      if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
        $panic();
      }
      const edge = _bind$4.buf[_bind$5];
      if (_M0MPB3Map8containsGsbE(seen_edge_ids, edge.id)) {
        const _p = new _M0DTP38404_2d3212griddiagnose8analysis13TopologyError15DuplicateEdgeId(edge.id);
        return new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis4TreeRP38404_2d3212griddiagnose8analysis13TopologyErrorE3Err(_p);
      }
      _M0MPB3Map3setGsbE(seen_edge_ids, edge.id, true);
      const _bind$6 = _M0MPB3Map3getGsiE(node_index, edge.from_id);
      let from;
      if (_bind$6 === undefined) {
        const _p = new _M0DTP38404_2d3212griddiagnose8analysis13TopologyError15UnknownEndpoint(edge.from_id);
        return new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis4TreeRP38404_2d3212griddiagnose8analysis13TopologyErrorE3Err(_p);
      } else {
        const _Some = _bind$6;
        from = _Some;
      }
      const _bind$7 = _M0MPB3Map3getGsiE(node_index, edge.to_id);
      let to;
      if (_bind$7 === undefined) {
        const _p = new _M0DTP38404_2d3212griddiagnose8analysis13TopologyError15UnknownEndpoint(edge.to_id);
        return new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis4TreeRP38404_2d3212griddiagnose8analysis13TopologyErrorE3Err(_p);
      } else {
        const _Some = _bind$7;
        to = _Some;
      }
      if (from < 0 || from >= adjacency.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGUiiEE(adjacency.buf[from], { _0: to, _1: e });
      if (to < 0 || to >= adjacency.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGUiiEE(adjacency.buf[to], { _0: from, _1: e });
      e = e + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const parent = _M0MPC15array5Array4makeGiE(n, -1);
  const parent_edge = _M0MPC15array5Array4makeGiE(n, -1);
  const children = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < n) {
      _M0MPC15array5Array4pushGUiiEE(children, new _M0TPB5ArrayGiE([], 0));
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const visited = _M0MPC15array5Array4makeGbE(n, false);
  const order = new _M0TPB5ArrayGiE([], 0);
  const queue = new _M0TPB5ArrayGiE([root], 1);
  if (root < 0 || root >= visited.len) {
    $panic();
  }
  visited.buf[root] = true;
  let head = 0;
  while (true) {
    if (head < queue.len) {
      const _bind$4 = head;
      if (_bind$4 < 0 || _bind$4 >= queue.len) {
        $panic();
      }
      const u = queue.buf[_bind$4];
      head = head + 1 | 0;
      _M0MPC15array5Array4pushGiE(order, u);
      if (u < 0 || u >= adjacency.len) {
        $panic();
      }
      const _bind$5 = adjacency.buf[u];
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$6) {
          const item = _bind$7[_];
          const _v = item._0;
          const _edge_index = item._1;
          if (_v < 0 || _v >= visited.len) {
            $panic();
          }
          if (!visited.buf[_v]) {
            if (_v < 0 || _v >= visited.len) {
              $panic();
            }
            visited.buf[_v] = true;
            if (_v < 0 || _v >= parent.len) {
              $panic();
            }
            parent.buf[_v] = u;
            if (_v < 0 || _v >= parent_edge.len) {
              $panic();
            }
            parent_edge.buf[_v] = _edge_index;
            if (u < 0 || u >= children.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGiE(children.buf[u], _v);
            _M0MPC15array5Array4pushGiE(queue, _v);
          }
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    } else {
      break;
    }
  }
  let missing = -1;
  let _tmp$4 = 0;
  while (true) {
    const index = _tmp$4;
    if (index < n) {
      if (index < 0 || index >= visited.len) {
        $panic();
      }
      if (!visited.buf[index]) {
        missing = index;
        break;
      }
      _tmp$4 = index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (missing >= 0) {
    const _bind$4 = network.nodes;
    const _bind$5 = missing;
    if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
      $panic();
    }
    const _p = new _M0DTP38404_2d3212griddiagnose8analysis13TopologyError12Disconnected(_bind$4.buf[_bind$5].id);
    return new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis4TreeRP38404_2d3212griddiagnose8analysis13TopologyErrorE3Err(_p);
  }
  return new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis4TreeRP38404_2d3212griddiagnose8analysis13TopologyErrorE2Ok(new _M0TP38404_2d3212griddiagnose8analysis4Tree(root, order, parent, parent_edge, children));
}
function _M0FP38404_2d3212griddiagnose8analysis16downstream__mask(tree, node) {
  const mask = _M0MPC15array5Array4makeGbE(tree.parent.len, false);
  if (node < 0 || node >= tree.parent.len) {
    return mask;
  }
  const stack = new _M0TPB5ArrayGiE([node], 1);
  while (true) {
    if (stack.len > 0) {
      const _bind = _M0MPC15array5Array3popGiE(stack);
      let current;
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        current = _Some;
      }
      if (current < 0 || current >= mask.len) {
        $panic();
      }
      mask.buf[current] = true;
      const _bind$2 = tree.children;
      if (current < 0 || current >= _bind$2.len) {
        $panic();
      }
      const _bind$3 = _bind$2.buf[current];
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$4) {
          const child = _bind$5[_];
          _M0MPC15array5Array4pushGiE(stack, child);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    } else {
      break;
    }
  }
  return mask;
}
function _M0FP38404_2d3212griddiagnose8analysis22downstream__meter__ids(network, tree, node) {
  const mask = _M0FP38404_2d3212griddiagnose8analysis16downstream__mask(tree, node);
  const out = new _M0TPB5ArrayGsE([], 0);
  const _bind = network.nodes.len;
  let _tmp = 0;
  while (true) {
    const index = _tmp;
    if (index < _bind) {
      if (index < 0 || index >= mask.len) {
        $panic();
      }
      if (mask.buf[index]) {
        const _bind$2 = network.nodes;
        if (index < 0 || index >= _bind$2.len) {
          $panic();
        }
        const _bind$3 = _bind$2.buf[index].kind;
        if (_bind$3 === 2) {
          const _bind$4 = network.nodes;
          if (index < 0 || index >= _bind$4.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGUiiEE(out, _bind$4.buf[index].id);
        }
      }
      _tmp = index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP38404_2d3212griddiagnose8analysis15all__meter__ids(network) {
  const out = new _M0TPB5ArrayGsE([], 0);
  const _bind = network.nodes;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const node = _bind$3[_];
      const _bind$4 = node.kind;
      if (_bind$4 === 2) {
        _M0MPC15array5Array4pushGUiiEE(out, node.id);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0MP38404_2d3212griddiagnose8analysis14TelemetryPoint3new(timestamp, value) {
  return new _M0TP38404_2d3212griddiagnose8analysis14TelemetryPoint(timestamp, value);
}
function _M0MP38404_2d3212griddiagnose8analysis15TelemetrySeries3new(node_id, samples, source_id, channel_id, asset_id) {
  let _tmp;
  _L: {
    _L$2: {
      if (source_id === undefined) {
        break _L$2;
      } else {
        const _Some = source_id;
        const _value = _Some;
        const _p = "";
        if (!(_value === _p)) {
          _tmp = _value;
        } else {
          break _L$2;
        }
      }
      break _L;
    }
    _tmp = node_id;
  }
  const _tmp$2 = _tmp;
  let _tmp$3;
  if (channel_id === undefined) {
    _tmp$3 = "telemetry:value";
  } else {
    const _Some = channel_id;
    const _value = _Some;
    const _p = "";
    if (!(_value === _p)) {
      _tmp$3 = _value;
    } else {
      _tmp$3 = "telemetry:value";
    }
  }
  const _tmp$4 = _tmp$3;
  let _tmp$5;
  _L$2: {
    _L$3: {
      if (asset_id === undefined) {
        break _L$3;
      } else {
        const _Some = asset_id;
        const _value = _Some;
        const _p = "";
        if (!(_value === _p)) {
          _tmp$5 = _value;
        } else {
          break _L$3;
        }
      }
      break _L$2;
    }
    _tmp$5 = node_id;
  }
  return new _M0TP38404_2d3212griddiagnose8analysis15TelemetrySeries(node_id, _tmp$2, _tmp$4, _tmp$5, samples);
}
function _M0MP38404_2d3212griddiagnose8analysis23TopologyLinkObservation3new(node_id, declared_parent_id, observed_parent_id) {
  return new _M0TP38404_2d3212griddiagnose8analysis23TopologyLinkObservation(node_id, declared_parent_id, observed_parent_id);
}
function _M0FP38404_2d3212griddiagnose8analysis25sorted__telemetry__points(samples) {
  const points = _M0MPC15array5Array4copyGRP38404_2d3212griddiagnose5model9CandidateE(samples);
  _M0MPC15array5Array8sort__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(points, (left, right) => left.timestamp < right.timestamp ? -1 : left.timestamp > right.timestamp ? 1 : 0);
  return points;
}
function _M0FP38404_2d3212griddiagnose8analysis14should__cancel(control) {
  const _func = control.should_cancel_fn;
  return _func();
}
function _M0FP38404_2d3212griddiagnose8analysis16item__checkpoint(control, on_item, progress) {
  on_item(progress);
  return _M0FP38404_2d3212griddiagnose8analysis14should__cancel(control) ? new _M0DTPB6ResultGuRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE3Err(new _M0DTP38404_2d3212griddiagnose8analysis19DiagnosticCancelled9Cancelled(progress.phase)) : new _M0DTPB6ResultGuRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE2Ok(undefined);
}
function _M0MP38404_2d3212griddiagnose8analysis17DiagnosticControl3new(should_cancel, on_stage) {
  let _tmp;
  if (should_cancel === undefined) {
    _tmp = () => false;
  } else {
    const _Some = should_cancel;
    _tmp = _Some;
  }
  const _tmp$2 = _tmp;
  let _tmp$3;
  if (on_stage === undefined) {
    _tmp$3 = (_stage) => {
    };
  } else {
    const _Some = on_stage;
    _tmp$3 = _Some;
  }
  return new _M0TP38404_2d3212griddiagnose8analysis17DiagnosticControl(_tmp$2, _tmp$3);
}
function _M0MP38404_2d3212griddiagnose8analysis13EvidenceScope3new(measurement_source_id, start_time, end_time, channel_ids, affected_asset_ids, topology_assumption_ids) {
  let _tmp;
  if (channel_ids === undefined) {
    _tmp = new _M0TPB5ArrayGsE([], 0);
  } else {
    const _Some = channel_ids;
    _tmp = _Some;
  }
  const _tmp$2 = _tmp;
  let _tmp$3;
  if (affected_asset_ids === undefined) {
    _tmp$3 = new _M0TPB5ArrayGsE([], 0);
  } else {
    const _Some = affected_asset_ids;
    _tmp$3 = _Some;
  }
  const _tmp$4 = _tmp$3;
  let _tmp$5;
  if (topology_assumption_ids === undefined) {
    _tmp$5 = new _M0TPB5ArrayGsE([], 0);
  } else {
    const _Some = topology_assumption_ids;
    _tmp$5 = _Some;
  }
  return new _M0TP38404_2d3212griddiagnose8analysis13EvidenceScope(measurement_source_id, _tmp$2, _tmp$4, start_time, end_time, _tmp$5);
}
function _M0FP38404_2d3212griddiagnose8analysis19diagnose__telemetry(series, links, analysis_time, stale_after_sec, stuck_window_sec, constant_tolerance, profile, control, on_item) {
  let control$2;
  if (control === undefined) {
    control$2 = _M0MP38404_2d3212griddiagnose8analysis17DiagnosticControl3new(undefined, undefined);
  } else {
    const _Some = control;
    control$2 = _Some;
  }
  let on_item$2;
  if (on_item === undefined) {
    on_item$2 = (_progress) => {
    };
  } else {
    const _Some = on_item;
    on_item$2 = _Some;
  }
  let profile$2;
  if (profile === undefined) {
    profile$2 = _M0MP38404_2d3212griddiagnose5model17DiagnosticProfile7defaultN6recordS4592;
  } else {
    const _Some = profile;
    profile$2 = _Some;
  }
  let stale_after;
  _L: {
    _L$2: {
      if (stale_after_sec.$tag === 1) {
        const _Some = stale_after_sec;
        const _value = _Some._0;
        if (_value > 0) {
          stale_after = _value;
        } else {
          break _L$2;
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    stale_after = profile$2.stale_after_sec;
  }
  let stuck_window;
  _L$2: {
    _L$3: {
      if (stuck_window_sec.$tag === 1) {
        const _Some = stuck_window_sec;
        const _value = _Some._0;
        if (_value > 0) {
          stuck_window = _value;
        } else {
          break _L$3;
        }
      } else {
        break _L$3;
      }
      break _L$2;
    }
    stuck_window = profile$2.stuck_window_sec;
  }
  let tolerance;
  if (constant_tolerance.$tag === 1) {
    const _Some = constant_tolerance;
    const _value = _Some._0;
    tolerance = _value >= 0 ? _value : 1e-09;
  } else {
    tolerance = 1e-09;
  }
  const findings = new _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis16TelemetryFindingE([], 0);
  const warnings = new _M0TPB5ArrayGsE([], 0);
  const _p = series.len;
  const _p$2 = series.buf;
  let total_samples;
  let _tmp = 0;
  let _tmp$2 = 0;
  while (true) {
    const _p$3 = _tmp;
    const _p$4 = _tmp$2;
    if (_p$3 < _p) {
      const _p$5 = _p$2[_p$3];
      _tmp = _p$3 + 1 | 0;
      _tmp$2 = _p$4 + _p$5.samples.len | 0;
      continue;
    } else {
      total_samples = _p$4;
      break;
    }
  }
  const total_items = total_samples + links.len | 0;
  let processed_samples = 0;
  const _bind = series.len;
  const _bind$2 = series.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind) {
      const item = _bind$2[_];
      _L$3: {
        const _bind$3 = _M0FP38404_2d3212griddiagnose8analysis16item__checkpoint(control$2, on_item$2, new _M0TP38404_2d3212griddiagnose8analysis22DiagnosticItemProgress("telemetry", item.source_id, processed_samples, total_items));
        if (_bind$3.$tag === 1) {
        } else {
          return new _M0TP38404_2d3212griddiagnose8analysis15TelemetryReport(findings, warnings);
        }
        if (item.samples.len === 0) {
          _M0MPC15array5Array4pushGUiiEE(findings, new _M0TP38404_2d3212griddiagnose8analysis16TelemetryFinding(item.node_id, 6, 0, "no telemetry samples are available", 0, _M0MP38404_2d3212griddiagnose8analysis13EvidenceScope3new(item.source_id, analysis_time, analysis_time, new _M0TPB5ArrayGsE([item.channel_id], 1), new _M0TPB5ArrayGsE([item.asset_id], 1), undefined)));
          break _L$3;
        }
        let clock_issues = 0;
        const _bind$4 = item.samples.len;
        let _tmp$4 = 1;
        while (true) {
          const index = _tmp$4;
          if (index < _bind$4) {
            const _bind$5 = _M0FP38404_2d3212griddiagnose8analysis16item__checkpoint(control$2, on_item$2, new _M0TP38404_2d3212griddiagnose8analysis22DiagnosticItemProgress("telemetry", item.source_id, processed_samples + index | 0, total_items));
            if (_bind$5.$tag === 1) {
            } else {
              return new _M0TP38404_2d3212griddiagnose8analysis15TelemetryReport(findings, warnings);
            }
            const _bind$6 = item.samples;
            if (index < 0 || index >= _bind$6.len) {
              $panic();
            }
            const _tmp$5 = _bind$6.buf[index].timestamp;
            const _bind$7 = item.samples;
            const _bind$8 = index - 1 | 0;
            if (_bind$8 < 0 || _bind$8 >= _bind$7.len) {
              $panic();
            }
            if (_tmp$5 <= _bind$7.buf[_bind$8].timestamp) {
              clock_issues = clock_issues + 1 | 0;
            }
            _tmp$4 = index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (clock_issues > 0) {
          const _tmp$5 = item.node_id;
          const _tmp$6 = clock_issues + 0;
          const _tmp$7 = item.source_id;
          const _bind$5 = item.samples;
          if (0 >= _bind$5.len) {
            $panic();
          }
          const _tmp$8 = _bind$5.buf[0].timestamp;
          const _bind$6 = item.samples;
          const _bind$7 = item.samples.len - 1 | 0;
          if (_bind$7 < 0 || _bind$7 >= _bind$6.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGUiiEE(findings, new _M0TP38404_2d3212griddiagnose8analysis16TelemetryFinding(_tmp$5, 7, 0, "timestamps are duplicated or not strictly increasing", _tmp$6, _M0MP38404_2d3212griddiagnose8analysis13EvidenceScope3new(_tmp$7, _tmp$8, _bind$6.buf[_bind$7].timestamp, new _M0TPB5ArrayGsE([item.channel_id], 1), new _M0TPB5ArrayGsE([item.asset_id], 1), undefined)));
        }
        const points = _M0FP38404_2d3212griddiagnose8analysis25sorted__telemetry__points(item.samples);
        const _bind$5 = points.len - 1 | 0;
        if (_bind$5 < 0 || _bind$5 >= points.len) {
          $panic();
        }
        const latest = points.buf[_bind$5];
        const age = analysis_time - latest.timestamp;
        if (age > stale_after) {
          _M0MPC15array5Array4pushGUiiEE(findings, new _M0TP38404_2d3212griddiagnose8analysis16TelemetryFinding(item.node_id, 8, age > 2 * stale_after ? 1 : 0, "latest telemetry sample is older than the stale threshold", age, _M0MP38404_2d3212griddiagnose8analysis13EvidenceScope3new(item.source_id, latest.timestamp, analysis_time, new _M0TPB5ArrayGsE([item.channel_id], 1), new _M0TPB5ArrayGsE([item.asset_id], 1), undefined)));
        }
        if (0 >= points.len) {
          $panic();
        }
        let run_start = points.buf[0].timestamp;
        if (0 >= points.len) {
          $panic();
        }
        let run_end = points.buf[0].timestamp;
        if (0 >= points.len) {
          $panic();
        }
        let run_value = points.buf[0].value;
        let stuck_found = false;
        const _bind$6 = points.len;
        let _tmp$5 = 1;
        while (true) {
          const index = _tmp$5;
          if (index < _bind$6) {
            const _bind$7 = _M0FP38404_2d3212griddiagnose8analysis16item__checkpoint(control$2, on_item$2, new _M0TP38404_2d3212griddiagnose8analysis22DiagnosticItemProgress("telemetry", item.source_id, processed_samples + index | 0, total_items));
            if (_bind$7.$tag === 1) {
            } else {
              return new _M0TP38404_2d3212griddiagnose8analysis15TelemetryReport(findings, warnings);
            }
            if (index < 0 || index >= points.len) {
              $panic();
            }
            const point = points.buf[index];
            if (Math.abs(point.value - run_value) <= tolerance) {
              run_end = point.timestamp;
              if (run_end - run_start >= stuck_window) {
                stuck_found = true;
              }
            } else {
              run_start = point.timestamp;
              run_end = point.timestamp;
              run_value = point.value;
            }
            _tmp$5 = index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (stuck_found) {
          _M0MPC15array5Array4pushGUiiEE(findings, new _M0TP38404_2d3212griddiagnose8analysis16TelemetryFinding(item.node_id, 9, 0, "telemetry value is constant; this alone does not prove sensor failure", run_end - run_start, _M0MP38404_2d3212griddiagnose8analysis13EvidenceScope3new(item.source_id, run_start, run_end, new _M0TPB5ArrayGsE([item.channel_id], 1), new _M0TPB5ArrayGsE([item.asset_id], 1), undefined)));
        }
        processed_samples = processed_samples + points.len | 0;
        break _L$3;
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$3 = links.len;
  let _tmp$4 = 0;
  while (true) {
    const link_index = _tmp$4;
    if (link_index < _bind$3) {
      if (link_index < 0 || link_index >= links.len) {
        $panic();
      }
      const link = links.buf[link_index];
      const _bind$4 = _M0FP38404_2d3212griddiagnose8analysis16item__checkpoint(control$2, on_item$2, new _M0TP38404_2d3212griddiagnose8analysis22DiagnosticItemProgress("telemetry", link.node_id, total_samples + link_index | 0, total_items));
      if (_bind$4.$tag === 1) {
      } else {
        return new _M0TP38404_2d3212griddiagnose8analysis15TelemetryReport(findings, warnings);
      }
      const _p$3 = link.declared_parent_id;
      const _p$4 = link.observed_parent_id;
      if (!(_p$3 === _p$4)) {
        _M0MPC15array5Array4pushGUiiEE(findings, new _M0TP38404_2d3212griddiagnose8analysis16TelemetryFinding(link.node_id, 10, 1, "observed upstream relation differs from the registered topology", 1, _M0MP38404_2d3212griddiagnose8analysis13EvidenceScope3new(link.node_id, analysis_time, analysis_time, undefined, new _M0TPB5ArrayGsE([link.node_id], 1), new _M0TPB5ArrayGsE([`topology:${link.node_id}:declared_parent`], 1))));
      }
      _tmp$4 = link_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (series.len === 0 && links.len === 0) {
    _M0MPC15array5Array4pushGUiiEE(warnings, "no telemetry or topology-relation evidence was supplied");
  }
  return new _M0TP38404_2d3212griddiagnose8analysis15TelemetryReport(findings, warnings);
}
function _M0MP38404_2d3212griddiagnose8analysis12VoltagePoint3new(timestamp, voltage) {
  return new _M0TP38404_2d3212griddiagnose8analysis12VoltagePoint(timestamp, voltage);
}
function _M0MP38404_2d3212griddiagnose8analysis13VoltageSeries3new(node_id, nominal_voltage, samples, source_id, phase) {
  let source_id$2;
  _L: {
    _L$2: {
      if (source_id === undefined) {
        break _L$2;
      } else {
        const _Some = source_id;
        const _value = _Some;
        const _p = "";
        if (!(_value === _p)) {
          source_id$2 = _value;
        } else {
          break _L$2;
        }
      }
      break _L;
    }
    source_id$2 = `${node_id}:default`;
  }
  let phase$2;
  if (phase === undefined) {
    phase$2 = "A";
  } else {
    const _Some = phase;
    const _value = _Some;
    const _p = "";
    if (!(_value === _p)) {
      phase$2 = _value;
    } else {
      phase$2 = "A";
    }
  }
  return new _M0TP38404_2d3212griddiagnose8analysis13VoltageSeries(node_id, source_id$2, phase$2, nominal_voltage, samples);
}
function _M0FP38404_2d3212griddiagnose8analysis23sorted__voltage__points(samples) {
  const points = _M0MPC15array5Array4copyGRP38404_2d3212griddiagnose5model9CandidateE(samples);
  _M0MPC15array5Array8sort__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(points, (left, right) => left.timestamp < right.timestamp ? -1 : left.timestamp > right.timestamp ? 1 : 0);
  return points;
}
function _M0FP38404_2d3212griddiagnose8analysis24diagnose__power__quality(series, minimum_duration_sec, profile, control, on_item) {
  let control$2;
  if (control === undefined) {
    control$2 = _M0MP38404_2d3212griddiagnose8analysis17DiagnosticControl3new(undefined, undefined);
  } else {
    const _Some = control;
    control$2 = _Some;
  }
  let on_item$2;
  if (on_item === undefined) {
    on_item$2 = (_progress) => {
    };
  } else {
    const _Some = on_item;
    on_item$2 = _Some;
  }
  let profile$2;
  if (profile === undefined) {
    profile$2 = _M0MP38404_2d3212griddiagnose5model17DiagnosticProfile7defaultN6recordS4592;
  } else {
    const _Some = profile;
    profile$2 = _Some;
  }
  let minimum_duration;
  _L: {
    _L$2: {
      if (minimum_duration_sec.$tag === 1) {
        const _Some = minimum_duration_sec;
        const _value = _Some._0;
        if (_value > 0) {
          minimum_duration = _value;
        } else {
          break _L$2;
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    minimum_duration = profile$2.minimum_event_duration_sec;
  }
  const events = new _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis17PowerQualityEventE([], 0);
  const warnings = new _M0TPB5ArrayGsE([], 0);
  const _p = series.len;
  const _p$2 = series.buf;
  let total_samples;
  let _tmp = 0;
  let _tmp$2 = 0;
  while (true) {
    const _p$3 = _tmp;
    const _p$4 = _tmp$2;
    if (_p$3 < _p) {
      const _p$5 = _p$2[_p$3];
      _tmp = _p$3 + 1 | 0;
      _tmp$2 = _p$4 + _p$5.samples.len | 0;
      continue;
    } else {
      total_samples = _p$4;
      break;
    }
  }
  let processed_samples = 0;
  const _bind = series.len;
  const _bind$2 = series.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind) {
      const item = _bind$2[_];
      _L$2: {
        const _bind$3 = _M0FP38404_2d3212griddiagnose8analysis16item__checkpoint(control$2, on_item$2, new _M0TP38404_2d3212griddiagnose8analysis22DiagnosticItemProgress("power_quality", item.source_id, processed_samples, total_samples));
        if (_bind$3.$tag === 1) {
        } else {
          return new _M0TP38404_2d3212griddiagnose8analysis18PowerQualityReport(events, warnings);
        }
        const points = _M0FP38404_2d3212griddiagnose8analysis23sorted__voltage__points(item.samples);
        if (points.len < 2) {
          _M0MPC15array5Array4pushGUiiEE(warnings, `node '${item.node_id}' has fewer than two voltage samples`);
          break _L$2;
        }
        const nominal = item.nominal_voltage > 0 ? item.nominal_voltage : 230;
        const intervals = new _M0TPB5ArrayGdE([], 0);
        const _bind$4 = points.len;
        let _tmp$4 = 1;
        while (true) {
          const index = _tmp$4;
          if (index < _bind$4) {
            if (index < 0 || index >= points.len) {
              $panic();
            }
            const _tmp$5 = points.buf[index].timestamp;
            const _bind$5 = index - 1 | 0;
            if (_bind$5 < 0 || _bind$5 >= points.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGdE(intervals, _tmp$5 - points.buf[_bind$5].timestamp);
            _tmp$4 = index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0MPC15array5Array4sortGdE(intervals);
        const _bind$5 = intervals.len / 2 | 0;
        if (_bind$5 < 0 || _bind$5 >= intervals.len) {
          $panic();
        }
        const sample_period = intervals.buf[_bind$5];
        let index = 0;
        while (true) {
          if (index < points.len) {
            const _bind$6 = _M0FP38404_2d3212griddiagnose8analysis16item__checkpoint(control$2, on_item$2, new _M0TP38404_2d3212griddiagnose8analysis22DiagnosticItemProgress("power_quality", item.source_id, processed_samples + index | 0, total_samples));
            if (_bind$6.$tag === 1) {
            } else {
              return new _M0TP38404_2d3212griddiagnose8analysis18PowerQualityReport(events, warnings);
            }
            const _bind$7 = index;
            if (_bind$7 < 0 || _bind$7 >= points.len) {
              $panic();
            }
            const point = points.buf[_bind$7];
            const kind = point.voltage < profile$2.sag_ratio * nominal ? _M0FP38404_2d3212griddiagnose8analysis24diagnose__power__qualityN6constrS5098 : point.voltage > profile$2.swell_ratio * nominal ? _M0FP38404_2d3212griddiagnose8analysis24diagnose__power__qualityN6constrS5099 : undefined;
            let kind$2;
            if (kind === undefined) {
              index = index + 1 | 0;
              continue;
            } else {
              const _Some = kind;
              kind$2 = _Some;
            }
            const start = point.timestamp;
            let end = point.timestamp;
            let extreme = point.voltage;
            let event_min = point.voltage;
            let event_max = point.voltage;
            let next = index + 1 | 0;
            while (true) {
              if (next < points.len) {
                const _bind$8 = next;
                if (_bind$8 < 0 || _bind$8 >= points.len) {
                  $panic();
                }
                const next_point = points.buf[_bind$8];
                let same_kind;
                if (kind$2 === 4) {
                  same_kind = next_point.voltage < profile$2.sag_ratio * nominal;
                } else {
                  same_kind = next_point.voltage > profile$2.swell_ratio * nominal;
                }
                if (!same_kind || next_point.timestamp - end > 2.5 * sample_period) {
                  break;
                }
                end = next_point.timestamp;
                if (next_point.voltage < event_min) {
                  event_min = next_point.voltage;
                }
                if (next_point.voltage > event_max) {
                  event_max = next_point.voltage;
                }
                if (kind$2 === 4) {
                  if (next_point.voltage < extreme) {
                    extreme = next_point.voltage;
                  }
                }
                if (kind$2 === 5) {
                  if (next_point.voltage > extreme) {
                    extreme = next_point.voltage;
                  }
                }
                next = next + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const duration = end - start + sample_period;
            if (duration + 1e-09 >= minimum_duration) {
              let deviation;
              if (kind$2 === 4) {
                deviation = 100 * (1 - extreme / nominal);
              } else {
                deviation = 100 * (extreme / nominal - 1);
              }
              const severity = duration >= 1 || deviation >= 20 ? 1 : 0;
              _M0MPC15array5Array4pushGUiiEE(events, new _M0TP38404_2d3212griddiagnose8analysis17PowerQualityEvent(item.node_id, item.source_id, item.phase, kind$2, severity, start, end, duration, extreme, deviation, event_min, event_max, 100 * (event_max - event_min) / nominal, _M0MP38404_2d3212griddiagnose8analysis13EvidenceScope3new(item.source_id, start, end, new _M0TPB5ArrayGsE([`${item.source_id}:voltage:${item.phase}`], 1), new _M0TPB5ArrayGsE([item.node_id], 1), undefined)));
            }
            index = next;
            continue;
          } else {
            break;
          }
        }
        processed_samples = processed_samples + points.len | 0;
        break _L$2;
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (series.len === 0) {
    _M0MPC15array5Array4pushGUiiEE(warnings, "no voltage series were supplied");
  }
  return new _M0TP38404_2d3212griddiagnose8analysis18PowerQualityReport(events, warnings);
}
function _M0MP38404_2d3212griddiagnose8analysis12PhaseReading3new(node_id, timestamp, a_voltage, b_voltage, c_voltage, source_id, asset_id, a_current, b_current, c_current) {
  let source_id$2;
  _L: {
    _L$2: {
      if (source_id === undefined) {
        break _L$2;
      } else {
        const _Some = source_id;
        const _value = _Some;
        const _p = "";
        if (!(_value === _p)) {
          source_id$2 = _value;
        } else {
          break _L$2;
        }
      }
      break _L;
    }
    source_id$2 = node_id;
  }
  let asset_id$2;
  _L$2: {
    _L$3: {
      if (asset_id === undefined) {
        break _L$3;
      } else {
        const _Some = asset_id;
        const _value = _Some;
        const _p = "";
        if (!(_value === _p)) {
          asset_id$2 = _value;
        } else {
          break _L$3;
        }
      }
      break _L$2;
    }
    asset_id$2 = node_id;
  }
  let a_current$2;
  if (a_current.$tag === 1) {
    const _Some = a_current;
    a_current$2 = _Some._0;
  } else {
    a_current$2 = -1;
  }
  let b_current$2;
  if (b_current.$tag === 1) {
    const _Some = b_current;
    b_current$2 = _Some._0;
  } else {
    b_current$2 = -1;
  }
  let c_current$2;
  if (c_current.$tag === 1) {
    const _Some = c_current;
    c_current$2 = _Some._0;
  } else {
    c_current$2 = -1;
  }
  return new _M0TP38404_2d3212griddiagnose8analysis12PhaseReading(node_id, source_id$2, asset_id$2, timestamp, a_voltage, b_voltage, c_voltage, a_current$2, b_current$2, c_current$2);
}
function _M0FP38404_2d3212griddiagnose8analysis19phase__channel__ids(source_id, phases) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(phases.len);
  const _p$2 = phases.len;
  const _p$3 = phases.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = `${source_id}:voltage:${_p$5}`;
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _p;
}
function _M0FP38404_2d3212griddiagnose8analysis16phase__unbalance(values) {
  if (values.len === 0) {
    return 0;
  }
  if (0 >= values.len) {
    $panic();
  }
  let minimum = values.buf[0];
  if (0 >= values.len) {
    $panic();
  }
  let maximum = values.buf[0];
  let sum = 0;
  const _bind = values.len;
  const _bind$2 = values.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const value = _bind$2[_];
      if (value < minimum) {
        minimum = value;
      }
      if (value > maximum) {
        maximum = value;
      }
      sum = sum + value;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const mean = sum / (values.len + 0);
  return mean <= 0 ? 0 : 100 * (maximum - minimum) / mean;
}
function _M0FP38404_2d3212griddiagnose8analysis23latest__phase__readings(readings) {
  const _bind = [];
  const latest = _M0MPB3Map3MapGsRP38404_2d3212griddiagnose8analysis12PhaseReadingE(new _M0TPB9ArrayViewGUsRP38404_2d3212griddiagnose8analysis12PhaseReadingEE(_bind, 0, 0), undefined);
  const _bind$2 = readings.len;
  const _bind$3 = readings.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const reading = _bind$3[_];
      const _bind$4 = _M0MPB3Map3getGsRP38404_2d3212griddiagnose8analysis12PhaseReadingE(latest, reading.node_id);
      let replace;
      if (_bind$4 === undefined) {
        replace = true;
      } else {
        const _Some = _bind$4;
        const _previous = _Some;
        replace = reading.timestamp >= _previous.timestamp;
      }
      if (replace) {
        _M0MPB3Map3setGsRP38404_2d3212griddiagnose8analysis12PhaseReadingE(latest, reading.node_id, reading);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const result = new _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis12PhaseReadingE([], 0);
  const _it = _M0MPB3Map5iter2GsRP38404_2d3212griddiagnose8analysis12PhaseReadingE(latest);
  while (true) {
    const _bind$4 = _M0MPB5Iter24nextGsRP38404_2d3212griddiagnose8analysis12PhaseReadingE(_it);
    if (_bind$4 === undefined) {
      break;
    } else {
      const _Some = _bind$4;
      const _x = _Some;
      const _reading = _x._1;
      _M0MPC15array5Array4pushGUiiEE(result, _reading);
      continue;
    }
  }
  _M0MPC15array5Array8sort__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(result, (left, right) => _M0IPC16string6StringPB7Compare7compare(left.node_id, right.node_id));
  return result;
}
function _M0FP38404_2d3212griddiagnose8analysis15diagnose__phase(readings, nominal_voltage, profile, control, on_item) {
  let control$2;
  if (control === undefined) {
    control$2 = _M0MP38404_2d3212griddiagnose8analysis17DiagnosticControl3new(undefined, undefined);
  } else {
    const _Some = control;
    control$2 = _Some;
  }
  let on_item$2;
  if (on_item === undefined) {
    on_item$2 = (_progress) => {
    };
  } else {
    const _Some = on_item;
    on_item$2 = _Some;
  }
  let profile$2;
  if (profile === undefined) {
    profile$2 = _M0MP38404_2d3212griddiagnose5model17DiagnosticProfile7defaultN6recordS4592;
  } else {
    const _Some = profile;
    profile$2 = _Some;
  }
  let nominal;
  if (nominal_voltage.$tag === 1) {
    const _Some = nominal_voltage;
    const _value = _Some._0;
    nominal = _value > 0 ? _value : 230;
  } else {
    nominal = 230;
  }
  const findings = new _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis12PhaseFindingE([], 0);
  const warnings = new _M0TPB5ArrayGsE([], 0);
  const normalized = _M0FP38404_2d3212griddiagnose8analysis23latest__phase__readings(readings);
  const _bind = normalized.len;
  let _tmp = 0;
  while (true) {
    const index = _tmp;
    if (index < _bind) {
      if (index < 0 || index >= normalized.len) {
        $panic();
      }
      const reading = normalized.buf[index];
      const _bind$2 = _M0FP38404_2d3212griddiagnose8analysis16item__checkpoint(control$2, on_item$2, new _M0TP38404_2d3212griddiagnose8analysis22DiagnosticItemProgress("phase", reading.node_id, index, normalized.len));
      if (_bind$2.$tag === 1) {
      } else {
        return new _M0TP38404_2d3212griddiagnose8analysis11PhaseReport(findings, warnings);
      }
      const active = new _M0TPB5ArrayGsE([], 0);
      const values = new _M0TPB5ArrayGdE([], 0);
      const _p = reading.a_voltage;
      const _p$2 = profile$2.phase_present_ratio;
      if (_p >= _p$2 * nominal) {
        _M0MPC15array5Array4pushGUiiEE(active, "A");
        _M0MPC15array5Array4pushGdE(values, reading.a_voltage);
      }
      const _p$3 = reading.b_voltage;
      const _p$4 = profile$2.phase_present_ratio;
      if (_p$3 >= _p$4 * nominal) {
        _M0MPC15array5Array4pushGUiiEE(active, "B");
        _M0MPC15array5Array4pushGdE(values, reading.b_voltage);
      }
      const _p$5 = reading.c_voltage;
      const _p$6 = profile$2.phase_present_ratio;
      if (_p$5 >= _p$6 * nominal) {
        _M0MPC15array5Array4pushGUiiEE(active, "C");
        _M0MPC15array5Array4pushGdE(values, reading.c_voltage);
      }
      if (active.len < 3) {
        const missing = new _M0TPB5ArrayGsE([], 0);
        const _p$7 = reading.a_voltage;
        const _p$8 = profile$2.phase_present_ratio;
        if (!(_p$7 >= _p$8 * nominal)) {
          _M0MPC15array5Array4pushGUiiEE(missing, "A");
        }
        const _p$9 = reading.b_voltage;
        const _p$10 = profile$2.phase_present_ratio;
        if (!(_p$9 >= _p$10 * nominal)) {
          _M0MPC15array5Array4pushGUiiEE(missing, "B");
        }
        const _p$11 = reading.c_voltage;
        const _p$12 = profile$2.phase_present_ratio;
        if (!(_p$11 >= _p$12 * nominal)) {
          _M0MPC15array5Array4pushGUiiEE(missing, "C");
        }
        _M0MPC15array5Array4pushGUiiEE(findings, new _M0TP38404_2d3212griddiagnose8analysis12PhaseFinding(reading.node_id, 0, 1, active.len + 0, missing, "one or more phase voltages are missing", _M0MP38404_2d3212griddiagnose8analysis13EvidenceScope3new(reading.source_id, reading.timestamp, reading.timestamp, _M0FP38404_2d3212griddiagnose8analysis19phase__channel__ids(reading.source_id, missing), new _M0TPB5ArrayGsE([reading.asset_id], 1), undefined)));
      } else {
        const unbalance = _M0FP38404_2d3212griddiagnose8analysis16phase__unbalance(values);
        if (unbalance > profile$2.unbalance_critical_percent) {
          _M0MPC15array5Array4pushGUiiEE(findings, new _M0TP38404_2d3212griddiagnose8analysis12PhaseFinding(reading.node_id, 1, 1, unbalance, new _M0TPB5ArrayGsE(["A", "B", "C"], 3), "three-phase voltage unbalance exceeds 10%", _M0MP38404_2d3212griddiagnose8analysis13EvidenceScope3new(reading.source_id, reading.timestamp, reading.timestamp, _M0FP38404_2d3212griddiagnose8analysis19phase__channel__ids(reading.source_id, new _M0TPB5ArrayGsE(["A", "B", "C"], 3)), new _M0TPB5ArrayGsE([reading.asset_id], 1), undefined)));
        } else {
          if (unbalance > profile$2.unbalance_warning_percent) {
            _M0MPC15array5Array4pushGUiiEE(findings, new _M0TP38404_2d3212griddiagnose8analysis12PhaseFinding(reading.node_id, 1, 0, unbalance, new _M0TPB5ArrayGsE(["A", "B", "C"], 3), "three-phase voltage unbalance exceeds 5%", _M0MP38404_2d3212griddiagnose8analysis13EvidenceScope3new(reading.source_id, reading.timestamp, reading.timestamp, _M0FP38404_2d3212griddiagnose8analysis19phase__channel__ids(reading.source_id, new _M0TPB5ArrayGsE(["A", "B", "C"], 3)), new _M0TPB5ArrayGsE([reading.asset_id], 1), undefined)));
          }
        }
        const _bind$3 = _M0MPC15array5Array3getGdE(values, 0);
        let minimum;
        if (_bind$3.$tag === 1) {
          const _Some = _bind$3;
          minimum = _Some._0;
        } else {
          minimum = nominal;
        }
        const _bind$4 = _M0MPC15array5Array3getGdE(values, 0);
        let maximum;
        if (_bind$4.$tag === 1) {
          const _Some = _bind$4;
          maximum = _Some._0;
        } else {
          maximum = nominal;
        }
        let min_value = minimum;
        let max_value = maximum;
        const _bind$5 = values.len;
        const _bind$6 = values.buf;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$5) {
            const value = _bind$6[_];
            if (value < min_value) {
              min_value = value;
            }
            if (value > max_value) {
              max_value = value;
            }
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (min_value < profile$2.undervoltage_ratio * nominal) {
          _M0MPC15array5Array4pushGUiiEE(findings, new _M0TP38404_2d3212griddiagnose8analysis12PhaseFinding(reading.node_id, 2, 0, 100 * (1 - min_value / nominal), new _M0TPB5ArrayGsE(["A", "B", "C"], 3), "latest phase snapshot is below 90% nominal voltage", _M0MP38404_2d3212griddiagnose8analysis13EvidenceScope3new(reading.source_id, reading.timestamp, reading.timestamp, _M0FP38404_2d3212griddiagnose8analysis19phase__channel__ids(reading.source_id, new _M0TPB5ArrayGsE(["A", "B", "C"], 3)), new _M0TPB5ArrayGsE([reading.asset_id], 1), undefined)));
        }
        if (max_value > profile$2.overvoltage_ratio * nominal) {
          _M0MPC15array5Array4pushGUiiEE(findings, new _M0TP38404_2d3212griddiagnose8analysis12PhaseFinding(reading.node_id, 3, 0, 100 * (max_value / nominal - 1), new _M0TPB5ArrayGsE(["A", "B", "C"], 3), "latest phase snapshot is above 110% nominal voltage", _M0MP38404_2d3212griddiagnose8analysis13EvidenceScope3new(reading.source_id, reading.timestamp, reading.timestamp, _M0FP38404_2d3212griddiagnose8analysis19phase__channel__ids(reading.source_id, new _M0TPB5ArrayGsE(["A", "B", "C"], 3)), new _M0TPB5ArrayGsE([reading.asset_id], 1), undefined)));
        }
      }
      _tmp = index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (readings.len === 0) {
    _M0MPC15array5Array4pushGUiiEE(warnings, "no phase readings were supplied");
  }
  return new _M0TP38404_2d3212griddiagnose8analysis11PhaseReport(findings, warnings);
}
function _M0FP38404_2d3212griddiagnose8analysis16contains__string(values, target) {
  const _bind = values.len;
  const _bind$2 = values.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const value = _bind$2[_];
      if (value === target) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP38404_2d3212griddiagnose8analysis11shared__ids(left, right) {
  const result = new _M0TPB5ArrayGsE([], 0);
  const _bind = left.len;
  const _bind$2 = left.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const value = _bind$2[_];
      if (_M0MPC15array5Array8containsGsE(right, value) && !_M0MPC15array5Array8containsGsE(result, value)) {
        _M0MPC15array5Array4pushGUiiEE(result, value);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4sortGsE(result);
  return result;
}
function _M0FP38404_2d3212griddiagnose8analysis15left__only__ids(left, right) {
  const _p = new _M0TPB5ArrayGsE([], 0);
  const _p$2 = left.len;
  const _p$3 = left.buf;
  let result;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      if (!_M0MPC15array5Array8containsGsE(right, _p$5)) {
        _M0MPC15array5Array4pushGUiiEE(_p, _p$5);
      }
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      result = _p;
      break;
    }
  }
  _M0MPC15array5Array4sortGsE(result);
  return result;
}
function _M0FP38404_2d3212griddiagnose8analysis28compare__candidate__evidence(left, right) {
  return new _M0TP38404_2d3212griddiagnose8analysis21CandidateRelationship(left.edge_id, right.edge_id, _M0FP38404_2d3212griddiagnose8analysis11shared__ids(left.affected_meter_ids, right.affected_meter_ids), _M0FP38404_2d3212griddiagnose8analysis15left__only__ids(left.affected_meter_ids, right.affected_meter_ids), _M0FP38404_2d3212griddiagnose8analysis15left__only__ids(right.affected_meter_ids, left.affected_meter_ids), _M0FP38404_2d3212griddiagnose8analysis11shared__ids(left.topology_assumption_ids, right.topology_assumption_ids), _M0FP38404_2d3212griddiagnose8analysis15left__only__ids(left.topology_assumption_ids, right.topology_assumption_ids), _M0FP38404_2d3212griddiagnose8analysis15left__only__ids(right.topology_assumption_ids, left.topology_assumption_ids));
}
function _M0FP38404_2d3212griddiagnose8analysis24candidate__relationships(faults) {
  const result = new _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis21CandidateRelationshipE([], 0);
  const _bind = faults.len;
  let _tmp = 0;
  while (true) {
    const left = _tmp;
    if (left < _bind) {
      const _bind$2 = left + 1 | 0;
      const _bind$3 = faults.len;
      let _tmp$2 = _bind$2;
      while (true) {
        const right = _tmp$2;
        if (right < _bind$3) {
          if (left < 0 || left >= faults.len) {
            $panic();
          }
          const _tmp$3 = faults.buf[left].candidate;
          if (right < 0 || right >= faults.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGUiiEE(result, _M0FP38404_2d3212griddiagnose8analysis28compare__candidate__evidence(_tmp$3, faults.buf[right].candidate));
          _tmp$2 = right + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = left + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function _M0FP38404_2d3212griddiagnose8analysis20latest__observations(network, observations, analysis_time) {
  const _bind = [];
  const latest = _M0MPB3Map3MapGsRP38404_2d3212griddiagnose5model11ObservationE(new _M0TPB9ArrayViewGUsRP38404_2d3212griddiagnose5model11ObservationEE(_bind, 0, 0), undefined);
  const warnings = new _M0TPB5ArrayGsE([], 0);
  const _bind$2 = [];
  const node_index = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$2, 0, 0), undefined);
  const _bind$3 = network.nodes;
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$4) {
      const node = _bind$5[_];
      _M0MPB3Map3setGsbE(node_index, node.id, true);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$6 = observations.len;
  const _bind$7 = observations.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$6) {
      const observation = _bind$7[_];
      const _bind$8 = _M0MPB3Map3getGsbE(node_index, observation.node_id);
      if (_bind$8 === -1) {
        _M0MPC15array5Array4pushGUiiEE(warnings, `observation for unknown node '${observation.node_id}' was ignored`);
      } else {
        if (observation.confidence < 0 || observation.confidence > 1) {
          _M0MPC15array5Array4pushGUiiEE(warnings, `confidence for '${observation.node_id}' was clamped to [0, 1]`);
          observation.confidence = observation.confidence < 0 ? 0 : observation.confidence > 1 ? 1 : observation.confidence;
        }
        if (observation.observed_at > analysis_time) {
          _M0MPC15array5Array4pushGUiiEE(warnings, `future timestamp for '${observation.node_id}' was clamped to analysis time`);
          observation.observed_at = analysis_time;
        }
        _L: {
          _L$2: {
            const _bind$9 = _M0MPB3Map3getGsRP38404_2d3212griddiagnose5model11ObservationE(latest, observation.node_id);
            if (_bind$9 === undefined) {
              break _L$2;
            } else {
              const _Some = _bind$9;
              const _previous = _Some;
              if (_previous.observed_at > observation.observed_at) {
              } else {
                break _L$2;
              }
            }
            break _L;
          }
          _M0MPB3Map3setGsRP38404_2d3212griddiagnose5model11ObservationE(latest, observation.node_id, observation);
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return { _0: _M0MPB4Iter9to__arrayGRP38404_2d3212griddiagnose5model11ObservationE(_M0MPB3Map6valuesGsRP38404_2d3212griddiagnose5model11ObservationE(latest)), _1: warnings };
}
function _M0FP38404_2d3212griddiagnose8analysis19observation__weight(observation, analysis_time, half_life_sec) {
  const age = analysis_time - observation.observed_at;
  return age <= 0 || half_life_sec <= 0 ? observation.confidence : observation.confidence * _M0FPC14math3pow(0.5, age / half_life_sec);
}
function _M0FP38404_2d3212griddiagnose8analysis15plan__for__node(network, tree, node) {
  if (node === tree.root) {
    const _tmp = network.root_id;
    const _bind = network.nodes;
    if (node < 0 || node >= _bind.len) {
      $panic();
    }
    const _tmp$2 = _bind.buf[node].asset_id;
    const _tmp$3 = _M0MPC15array5Array4makeGbE(network.nodes.len, true);
    const _tmp$4 = _M0FP38404_2d3212griddiagnose8analysis15all__meter__ids(network);
    const _p = network.edges;
    const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p.len);
    const _p$3 = _p.len;
    const _p$4 = _p.buf;
    let _tmp$5 = 0;
    while (true) {
      const _p$5 = _tmp$5;
      if (_p$5 < _p$3) {
        const _p$6 = _p$4[_p$5];
        const _p$7 = _p$6.id;
        _p$2.buf[_p$5] = _p$7;
        _tmp$5 = _p$5 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0TP38404_2d3212griddiagnose8analysis13CandidatePlan("SOURCE", _tmp, "Transformer / feeder", _tmp$2, "", "", _tmp$3, _tmp$4, _p$2);
  }
  const _bind = network.edges;
  const _bind$2 = tree.parent_edge;
  if (node < 0 || node >= _bind$2.len) {
    $panic();
  }
  const _bind$3 = _bind$2.buf[node];
  if (_bind$3 < 0 || _bind$3 >= _bind.len) {
    $panic();
  }
  const edge = _bind.buf[_bind$3];
  const assumptions = new _M0TPB5ArrayGsE([], 0);
  let cursor = node;
  while (true) {
    if (cursor !== tree.root) {
      const _bind$4 = tree.parent_edge;
      const _bind$5 = cursor;
      if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
        $panic();
      }
      const path_edge = _bind$4.buf[_bind$5];
      if (path_edge >= 0) {
        const _bind$6 = network.edges;
        if (path_edge < 0 || path_edge >= _bind$6.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGUiiEE(assumptions, _bind$6.buf[path_edge].id);
      }
      const _bind$6 = tree.parent;
      const _bind$7 = cursor;
      if (_bind$7 < 0 || _bind$7 >= _bind$6.len) {
        $panic();
      }
      cursor = _bind$6.buf[_bind$7];
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4sortGsE(assumptions);
  const _tmp = edge.id;
  const _bind$4 = network.nodes;
  if (node < 0 || node >= _bind$4.len) {
    $panic();
  }
  return new _M0TP38404_2d3212griddiagnose8analysis13CandidatePlan(_tmp, _bind$4.buf[node].id, edge.section, edge.asset_id, edge.cable_id, edge.cabinet_id, _M0FP38404_2d3212griddiagnose8analysis16downstream__mask(tree, node), _M0FP38404_2d3212griddiagnose8analysis22downstream__meter__ids(network, tree, node), assumptions);
}
function _M0FP38404_2d3212griddiagnose8analysis11score__plan(plan, network, observations, analysis_time, policy) {
  const supporting = new _M0TPB5ArrayGsE([], 0);
  const contradicting = new _M0TPB5ArrayGsE([], 0);
  const blind = new _M0TPB5ArrayGsE([], 0);
  let raw_score = 0;
  const _bind = observations.len;
  const _bind$2 = observations.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const observation = _bind$2[_];
      _L: {
        const _bind$3 = _M0MP38404_2d3212griddiagnose5model7Network10find__node(network, observation.node_id);
        let node_index;
        if (_bind$3 === undefined) {
          break _L;
        } else {
          const _Some = _bind$3;
          node_index = _Some;
        }
        const _bind$4 = plan.mask;
        if (node_index < 0 || node_index >= _bind$4.len) {
          $panic();
        }
        const predicted_outage = _bind$4.buf[node_index];
        const weight = _M0FP38404_2d3212griddiagnose8analysis19observation__weight(observation, analysis_time, policy.half_life_sec);
        const _bind$5 = observation.state;
        switch (_bind$5) {
          case 2: {
            _M0MPC15array5Array4pushGUiiEE(blind, observation.node_id);
            break;
          }
          case 1: {
            if (predicted_outage) {
              raw_score = raw_score + weight;
              _M0MPC15array5Array4pushGUiiEE(supporting, observation.node_id);
            } else {
              raw_score = raw_score - policy.outage_penalty * weight;
              _M0MPC15array5Array4pushGUiiEE(contradicting, observation.node_id);
            }
            break;
          }
          default: {
            if (predicted_outage) {
              raw_score = raw_score - policy.powered_penalty * weight;
              _M0MPC15array5Array4pushGUiiEE(contradicting, observation.node_id);
            } else {
              raw_score = raw_score + weight;
              _M0MPC15array5Array4pushGUiiEE(supporting, observation.node_id);
            }
          }
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const prior = policy.structural_prior * _M0FPC14math2ln(1 + (plan.affected_meters.len + 0));
  raw_score = raw_score - prior;
  if (plan.edge_id === "SOURCE") {
    raw_score = raw_score - 0.35;
  }
  return new _M0TP38404_2d3212griddiagnose5model9Candidate(plan.edge_id, plan.fault_node_id, plan.section, plan.asset_id, plan.cable_id, plan.cabinet_id, raw_score, 0, plan.affected_meters, supporting, contradicting, blind, plan.topology_assumption_ids);
}
function _M0FP38404_2d3212griddiagnose8analysis13infer__faults(network, observations, analysis_time, policy, max_candidates) {
  const _bind = _M0FP38404_2d3212griddiagnose8analysis11build__tree(network);
  let tree;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    tree = _Ok._0;
  } else {
    const _Err = _bind;
    const _error = _Err._0;
    return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model15InferenceResultRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error58404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eTopology(_M0MP38404_2d3212griddiagnose8analysis13TopologyError8describe(_error)));
  }
  const _bind$2 = _M0FP38404_2d3212griddiagnose8analysis20latest__observations(network, observations, analysis_time);
  const _effective = _bind$2._0;
  const _warning_values = _bind$2._1;
  if (_effective.len === 0) {
    _M0MPC15array5Array4pushGUiiEE(_warning_values, "no usable observations: candidate ranking is structural only");
  }
  let policy$2;
  if (policy === undefined) {
    policy$2 = _M0MP38404_2d3212griddiagnose5model15InferencePolicy7defaultN6recordS4645;
  } else {
    const _Some = policy;
    policy$2 = _Some;
  }
  const _bind$3 = [];
  const node_index = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$3, 0, 0), undefined);
  const _bind$4 = network.nodes.len;
  let _tmp = 0;
  while (true) {
    const index = _tmp;
    if (index < _bind$4) {
      const _bind$5 = network.nodes;
      if (index < 0 || index >= _bind$5.len) {
        $panic();
      }
      _M0MPB3Map3setGsiE(node_index, _bind$5.buf[index].id, index);
      _tmp = index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const subtree_delta = _M0MPC15array5Array4makeGdE(tree.parent.len, 0);
  const subtree_meters = _M0MPC15array5Array4makeGiE(tree.parent.len, 0);
  const _bind$5 = network.nodes.len;
  let _tmp$2 = 0;
  while (true) {
    const index = _tmp$2;
    if (index < _bind$5) {
      const _bind$6 = network.nodes;
      if (index < 0 || index >= _bind$6.len) {
        $panic();
      }
      const _bind$7 = _bind$6.buf[index].kind;
      if (_bind$7 === 2) {
        if (index < 0 || index >= subtree_meters.len) {
          $panic();
        }
        subtree_meters.buf[index] = 1;
      }
      _tmp$2 = index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let base_score = 0;
  const _bind$6 = _effective.len;
  const _bind$7 = _effective.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$6) {
      const observation = _bind$7[_];
      _L: {
        const _bind$8 = _M0MPB3Map3getGsiE(node_index, observation.node_id);
        let index;
        if (_bind$8 === undefined) {
          break _L;
        } else {
          const _Some = _bind$8;
          index = _Some;
        }
        const weight = _M0FP38404_2d3212griddiagnose8analysis19observation__weight(observation, analysis_time, policy$2.half_life_sec);
        const _bind$9 = observation.state;
        switch (_bind$9) {
          case 2: {
            break;
          }
          case 1: {
            base_score = base_score - policy$2.outage_penalty * weight;
            if (index < 0 || index >= subtree_delta.len) {
              $panic();
            }
            const _bind$10 = subtree_delta.buf[index] + (1 + policy$2.outage_penalty) * weight;
            if (index < 0 || index >= subtree_delta.len) {
              $panic();
            }
            subtree_delta.buf[index] = _bind$10;
            break;
          }
          default: {
            base_score = base_score + weight;
            if (index < 0 || index >= subtree_delta.len) {
              $panic();
            }
            const _bind$11 = subtree_delta.buf[index] - (1 + policy$2.powered_penalty) * weight;
            if (index < 0 || index >= subtree_delta.len) {
              $panic();
            }
            subtree_delta.buf[index] = _bind$11;
          }
        }
        break _L;
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let reverse = tree.parent.len;
  while (true) {
    if (reverse > 0) {
      reverse = reverse - 1 | 0;
      const _bind$8 = tree.order;
      const _bind$9 = reverse;
      if (_bind$9 < 0 || _bind$9 >= _bind$8.len) {
        $panic();
      }
      const node = _bind$8.buf[_bind$9];
      const _bind$10 = tree.parent;
      if (node < 0 || node >= _bind$10.len) {
        $panic();
      }
      const parent = _bind$10.buf[node];
      if (parent >= 0) {
        if (parent < 0 || parent >= subtree_delta.len) {
          $panic();
        }
        const _tmp$4 = subtree_delta.buf[parent];
        if (node < 0 || node >= subtree_delta.len) {
          $panic();
        }
        const _bind$11 = _tmp$4 + subtree_delta.buf[node];
        if (parent < 0 || parent >= subtree_delta.len) {
          $panic();
        }
        subtree_delta.buf[parent] = _bind$11;
        if (parent < 0 || parent >= subtree_meters.len) {
          $panic();
        }
        const _tmp$5 = subtree_meters.buf[parent];
        if (node < 0 || node >= subtree_meters.len) {
          $panic();
        }
        const _bind$12 = _tmp$5 + subtree_meters.buf[node] | 0;
        if (parent < 0 || parent >= subtree_meters.len) {
          $panic();
        }
        subtree_meters.buf[parent] = _bind$12;
      }
      continue;
    } else {
      break;
    }
  }
  const ranked = new _M0TPB5ArrayGUdisEE([], 0);
  const _bind$8 = tree.order;
  const _bind$9 = _bind$8.len;
  const _bind$10 = _bind$8.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$9) {
      const node = _bind$10[_];
      let edge_id;
      if (node === tree.root) {
        edge_id = "SOURCE";
      } else {
        const _bind$11 = network.edges;
        const _bind$12 = tree.parent_edge;
        if (node < 0 || node >= _bind$12.len) {
          $panic();
        }
        const _bind$13 = _bind$12.buf[node];
        if (_bind$13 < 0 || _bind$13 >= _bind$11.len) {
          $panic();
        }
        edge_id = _bind$11.buf[_bind$13].id;
      }
      const _tmp$5 = base_score;
      if (node < 0 || node >= subtree_delta.len) {
        $panic();
      }
      const _tmp$6 = _tmp$5 + subtree_delta.buf[node];
      const _tmp$7 = policy$2.structural_prior;
      if (node < 0 || node >= subtree_meters.len) {
        $panic();
      }
      const raw_score = _tmp$6 - _tmp$7 * _M0FPC14math2ln(1 + (subtree_meters.buf[node] + 0)) - (node === tree.root ? 0.35 : 0);
      _M0MPC15array5Array4pushGUiiEE(ranked, { _0: raw_score, _1: node, _2: edge_id });
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array8sort__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(ranked, (left, right) => {
    const score_order = left._0 > right._0 ? -1 : left._0 < right._0 ? 1 : 0;
    return score_order !== 0 ? score_order : _M0IPC16string6StringPB7Compare7compare(left._2, right._2);
  });
  let candidate_limit;
  if (max_candidates === undefined) {
    candidate_limit = 1000;
  } else {
    const _Some = max_candidates;
    const _value = _Some;
    candidate_limit = _value > 0 ? _value : 1000;
  }
  if (ranked.len > candidate_limit) {
    _M0MPC15array5Array4pushGUiiEE(_warning_values, `candidate output truncated from ${_M0MPC13int3Int18to__string_2einner(ranked.len, 10)} to ${_M0MPC13int3Int18to__string_2einner(candidate_limit, 10)}`);
  }
  const candidates = new _M0TPB5ArrayGRP38404_2d3212griddiagnose5model9CandidateE([], 0);
  const limited = new _M0TPB5ArrayGRP38404_2d3212griddiagnose5model9CandidateE([], 0);
  const kept_count = ranked.len < candidate_limit ? ranked.len : candidate_limit;
  let _tmp$5 = 0;
  while (true) {
    const index = _tmp$5;
    if (index < kept_count) {
      if (index < 0 || index >= ranked.len) {
        $panic();
      }
      const plan = _M0FP38404_2d3212griddiagnose8analysis15plan__for__node(network, tree, ranked.buf[index]._1);
      _M0MPC15array5Array4pushGUiiEE(candidates, _M0FP38404_2d3212griddiagnose8analysis11score__plan(plan, network, _effective, analysis_time, policy$2));
      _tmp$5 = index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$11 = candidates.len;
  const _bind$12 = candidates.buf;
  let _tmp$6 = 0;
  while (true) {
    const _ = _tmp$6;
    if (_ < _bind$11) {
      const candidate = _bind$12[_];
      _M0MPC15array5Array4pushGUiiEE(limited, candidate);
      _tmp$6 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (0 >= limited.len) {
    $panic();
  }
  let max_score = limited.buf[0].raw_score;
  const _bind$13 = limited.len;
  const _bind$14 = limited.buf;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$13) {
      const candidate = _bind$14[_];
      if (candidate.raw_score > max_score) {
        max_score = candidate.raw_score;
      }
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let normalizer = 0;
  const _bind$15 = limited.len;
  const _bind$16 = limited.buf;
  let _tmp$8 = 0;
  while (true) {
    const _ = _tmp$8;
    if (_ < _bind$15) {
      const candidate = _bind$16[_];
      normalizer = normalizer + _M0FPC14math3exp(candidate.raw_score - max_score);
      _tmp$8 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$17 = limited.len;
  const _bind$18 = limited.buf;
  let _tmp$9 = 0;
  while (true) {
    const _ = _tmp$9;
    if (_ < _bind$17) {
      const candidate = _bind$18[_];
      candidate.confidence = normalizer > 0 ? _M0FPC14math3exp(candidate.raw_score - max_score) / normalizer : 0;
      _tmp$9 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model15InferenceResultRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(new _M0TP38404_2d3212griddiagnose5model15InferenceResult(analysis_time, limited, _effective.len, _warning_values));
}
function _M0FP38404_2d3212griddiagnose8analysis23infer__multiple__faults(network, observations, analysis_time, max_faults, minimum_confidence, control, on_iteration) {
  let control$2;
  if (control === undefined) {
    control$2 = _M0MP38404_2d3212griddiagnose8analysis17DiagnosticControl3new(undefined, undefined);
  } else {
    const _Some = control;
    control$2 = _Some;
  }
  let on_iteration$2;
  if (on_iteration === undefined) {
    on_iteration$2 = (_object_id, _processed, _total) => {
    };
  } else {
    const _Some = on_iteration;
    on_iteration$2 = _Some;
  }
  let limit;
  if (max_faults === undefined) {
    limit = 3;
  } else {
    const _Some = max_faults;
    const _value = _Some;
    limit = _value > 0 ? _value : 3;
  }
  let threshold;
  if (minimum_confidence.$tag === 1) {
    const _Some = minimum_confidence;
    const _value = _Some._0;
    threshold = _value >= 0 && _value <= 1 ? _value : 0.3;
  } else {
    threshold = 0.3;
  }
  const working = new _M0TPB5ArrayGRP38404_2d3212griddiagnose5model11ObservationE([], 0);
  const _bind = observations.len;
  const _bind$2 = observations.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const observation = _bind$2[_];
      _M0MPC15array5Array4pushGUiiEE(working, _M0MP38404_2d3212griddiagnose5model11Observation3new(observation.node_id, observation.state, observation.confidence, observation.observed_at));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const faults = new _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis15FaultHypothesisE([], 0);
  const warnings = new _M0TPB5ArrayGsE([], 0);
  let iterations = 0;
  while (true) {
    if (iterations < limit) {
      if (_M0FP38404_2d3212griddiagnose8analysis14should__cancel(control$2)) {
        _M0MPC15array5Array4pushGUiiEE(warnings, "cooperative cancellation requested during multi-fault search");
        break;
      }
      iterations = iterations + 1 | 0;
      const _bind$3 = _M0FP38404_2d3212griddiagnose8analysis13infer__faults(network, working, analysis_time, undefined, _M0FP38404_2d3212griddiagnose8analysis23infer__multiple__faultsN6constrS5457);
      let result;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        result = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = result.warnings;
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$5) {
          const warning = _bind$6[_];
          if (!_M0MPC15array5Array8containsGsE(warnings, warning)) {
            _M0MPC15array5Array4pushGUiiEE(warnings, warning);
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$7 = _M0MP38404_2d3212griddiagnose5model15InferenceResult3top(result);
      let top;
      if (_bind$7 === undefined) {
        break;
      } else {
        const _Some = _bind$7;
        top = _Some;
      }
      on_iteration$2(top.edge_id, iterations, limit);
      if (top.confidence < threshold) {
        _M0MPC15array5Array4pushGUiiEE(warnings, `stopped multi-fault search at confidence ${String(top.confidence)} below threshold ${String(threshold)}`);
        break;
      }
      const explained = new _M0TPB5ArrayGsE([], 0);
      const _bind$8 = top.affected_meter_ids;
      const _bind$9 = _bind$8.len;
      const _bind$10 = _bind$8.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$9) {
          const meter_id = _bind$10[_];
          let has_unexplained_outage = false;
          const _bind$11 = working.len;
          const _bind$12 = working.buf;
          let _tmp$4 = 0;
          while (true) {
            const _$2 = _tmp$4;
            if (_$2 < _bind$11) {
              const observation = _bind$12[_$2];
              if (observation.node_id === meter_id) {
                const _bind$13 = observation.state;
                if (_bind$13 === 1) {
                  has_unexplained_outage = true;
                  break;
                }
              }
              _tmp$4 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (has_unexplained_outage) {
            _M0MPC15array5Array4pushGUiiEE(explained, meter_id);
          }
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (explained.len === 0) {
        break;
      }
      _M0MPC15array5Array4pushGUiiEE(faults, new _M0TP38404_2d3212griddiagnose8analysis15FaultHypothesis(faults.len + 1 | 0, top, explained));
      const _bind$11 = working.len;
      let _tmp$4 = 0;
      while (true) {
        const index = _tmp$4;
        if (index < _bind$11) {
          if (index < 0 || index >= working.len) {
            $panic();
          }
          const observation = working.buf[index];
          if (_M0FP38404_2d3212griddiagnose8analysis16contains__string(top.affected_meter_ids, observation.node_id)) {
            const _bind$12 = _M0MP38404_2d3212griddiagnose5model11Observation3new(observation.node_id, 2, observation.confidence, observation.observed_at);
            if (index < 0 || index >= working.len) {
              $panic();
            }
            working.buf[index] = _bind$12;
          }
          _tmp$4 = index + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let remaining_outages = 0;
      const _bind$12 = working.len;
      const _bind$13 = working.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$12) {
          const observation = _bind$13[_];
          const _bind$14 = observation.state;
          if (_bind$14 === 1) {
            remaining_outages = remaining_outages + 1 | 0;
          }
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (remaining_outages === 0) {
        break;
      }
      continue;
    } else {
      break;
    }
  }
  const residual = new _M0TPB5ArrayGsE([], 0);
  const _bind$3 = working.len;
  const _bind$4 = working.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const observation = _bind$4[_];
      const _bind$5 = observation.state;
      if (_bind$5 === 1) {
        if (!_M0FP38404_2d3212griddiagnose8analysis16contains__string(residual, observation.node_id)) {
          _M0MPC15array5Array4pushGUiiEE(residual, observation.node_id);
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (residual.len > 0 && faults.len >= limit) {
    _M0MPC15array5Array4pushGUiiEE(warnings, "fault limit reached with unexplained outage evidence remaining");
  }
  return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis16MultiFaultReportRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(new _M0TP38404_2d3212griddiagnose8analysis16MultiFaultReport(faults, residual, iterations, warnings, _M0FP38404_2d3212griddiagnose8analysis24candidate__relationships(faults)));
}
function _M0MP38404_2d3212griddiagnose8analysis18MultiFaultStrategy10to__string(self) {
  if (self === 0) {
    return "greedy";
  } else {
    return "set-cover";
  }
}
function _M0FP38404_2d3212griddiagnose8analysis26latest__outage__meter__ids(observations) {
  const _bind = [];
  const latest = _M0MPB3Map3MapGsRP38404_2d3212griddiagnose5model11ObservationE(new _M0TPB9ArrayViewGUsRP38404_2d3212griddiagnose5model11ObservationEE(_bind, 0, 0), undefined);
  const _bind$2 = observations.len;
  const _bind$3 = observations.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const observation = _bind$3[_];
      _L: {
        _L$2: {
          const _bind$4 = _M0MPB3Map3getGsRP38404_2d3212griddiagnose5model11ObservationE(latest, observation.node_id);
          if (_bind$4 === undefined) {
            break _L$2;
          } else {
            const _Some = _bind$4;
            const _previous = _Some;
            if (_previous.observed_at > observation.observed_at) {
            } else {
              break _L$2;
            }
          }
          break _L;
        }
        _M0MPB3Map3setGsRP38404_2d3212griddiagnose5model11ObservationE(latest, observation.node_id, observation);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const result = new _M0TPB5ArrayGsE([], 0);
  const _it = _M0MPB3Map6valuesGsRP38404_2d3212griddiagnose5model11ObservationE(latest);
  while (true) {
    const _bind$4 = _M0MPB4Iter4nextGUsRP38404_2d3212griddiagnose8analysis12PhaseReadingEE(_it);
    if (_bind$4 === undefined) {
      break;
    } else {
      const _Some = _bind$4;
      const _observation = _Some;
      const _bind$5 = _observation.state;
      if (_bind$5 === 1) {
        _M0MPC15array5Array4pushGUiiEE(result, _observation.node_id);
      }
      continue;
    }
  }
  _M0MPC15array5Array4sortGsE(result);
  return result;
}
function _M0FP38404_2d3212griddiagnose8analysis23candidate__is__selected(selected, edge_id) {
  const _bind = selected.len;
  const _bind$2 = selected.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const item = _bind$2[_];
      if (item === edge_id) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP38404_2d3212griddiagnose8analysis18marginal__coverage(candidate, target, covered) {
  const result = new _M0TPB5ArrayGsE([], 0);
  const _bind = candidate.affected_meter_ids;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const meter_id = _bind$3[_];
      if (_M0FP38404_2d3212griddiagnose8analysis16contains__string(target, meter_id)) {
        const _bind$4 = _M0MPB3Map3getGsbE(covered, meter_id);
        if (_bind$4 === -1) {
          _M0MPC15array5Array4pushGUiiEE(result, meter_id);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function _M0FP38404_2d3212griddiagnose8analysis35infer__multiple__faults__set__cover(network, observations, analysis_time, max_faults, minimum_confidence, control, on_iteration) {
  let control$2;
  if (control === undefined) {
    control$2 = _M0MP38404_2d3212griddiagnose8analysis17DiagnosticControl3new(undefined, undefined);
  } else {
    const _Some = control;
    control$2 = _Some;
  }
  let on_iteration$2;
  if (on_iteration === undefined) {
    on_iteration$2 = (_object_id, _processed, _total) => {
    };
  } else {
    const _Some = on_iteration;
    on_iteration$2 = _Some;
  }
  let limit;
  if (max_faults === undefined) {
    limit = 3;
  } else {
    const _Some = max_faults;
    const _value = _Some;
    limit = _value > 0 ? _value : 3;
  }
  let threshold;
  if (minimum_confidence.$tag === 1) {
    const _Some = minimum_confidence;
    const _value = _Some._0;
    threshold = _value >= 0 && _value <= 1 ? _value : 0;
  } else {
    threshold = 0;
  }
  const _bind = _M0FP38404_2d3212griddiagnose8analysis13infer__faults(network, observations, analysis_time, undefined, _M0FP38404_2d3212griddiagnose8analysis35infer__multiple__faults__set__coverN6constrS5569);
  let result;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    result = _ok._0;
  } else {
    return _bind;
  }
  const target = _M0FP38404_2d3212griddiagnose8analysis26latest__outage__meter__ids(observations);
  const candidates = _M0MPC15array5Array4copyGRP38404_2d3212griddiagnose5model9CandidateE(result.candidates);
  const selected = new _M0TPB5ArrayGsE([], 0);
  const _bind$2 = [];
  const covered = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$2, 0, 0), undefined);
  const faults = new _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis15FaultHypothesisE([], 0);
  const warnings = _M0MPC15array5Array4copyGRP38404_2d3212griddiagnose5model9CandidateE(result.warnings);
  let iterations = 0;
  while (true) {
    if (iterations < limit && covered.size < target.len) {
      if (_M0FP38404_2d3212griddiagnose8analysis14should__cancel(control$2)) {
        _M0MPC15array5Array4pushGUiiEE(warnings, "cooperative cancellation requested during set-cover search");
        break;
      }
      iterations = iterations + 1 | 0;
      let best_index = -1;
      let best_coverage = new _M0TPB5ArrayGsE([], 0);
      let best_precision = 0;
      let index = 0;
      while (true) {
        if (index < candidates.len) {
          const _bind$3 = index;
          if (_bind$3 < 0 || _bind$3 >= candidates.len) {
            $panic();
          }
          const candidate = candidates.buf[_bind$3];
          if (_M0FP38404_2d3212griddiagnose8analysis23candidate__is__selected(selected, candidate.edge_id) || candidate.confidence < threshold) {
            index = index + 1 | 0;
            continue;
          }
          const coverage = _M0FP38404_2d3212griddiagnose8analysis18marginal__coverage(candidate, target, covered);
          if (coverage.len === 0) {
            index = index + 1 | 0;
            continue;
          }
          const precision = (coverage.len + 0) / (candidate.affected_meter_ids.len + 0);
          let replace;
          if (best_index < 0) {
            replace = true;
          } else {
            const _bind$4 = best_index;
            if (_bind$4 < 0 || _bind$4 >= candidates.len) {
              $panic();
            }
            const current = candidates.buf[_bind$4];
            replace = precision > best_precision || precision === best_precision && (candidate.raw_score > current.raw_score || candidate.raw_score === current.raw_score && _M0IPC16string6StringPB7Compare7compare(candidate.edge_id, current.edge_id) < 0);
          }
          if (replace) {
            best_index = index;
            best_coverage = coverage;
            best_precision = precision;
          }
          index = index + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (best_index < 0) {
        _M0MPC15array5Array4pushGUiiEE(warnings, "set-cover search made no positive marginal coverage gain");
        break;
      }
      const _bind$3 = best_index;
      if (_bind$3 < 0 || _bind$3 >= candidates.len) {
        $panic();
      }
      const candidate = candidates.buf[_bind$3];
      on_iteration$2(candidate.edge_id, iterations, limit);
      _M0MPC15array5Array4pushGUiiEE(selected, candidate.edge_id);
      const _bind$4 = best_coverage;
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$5) {
          const meter_id = _bind$6[_];
          _M0MPB3Map3setGsbE(covered, meter_id, true);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array4pushGUiiEE(faults, new _M0TP38404_2d3212griddiagnose8analysis15FaultHypothesis(faults.len + 1 | 0, candidate, best_coverage));
      continue;
    } else {
      break;
    }
  }
  const residual = new _M0TPB5ArrayGsE([], 0);
  const _bind$3 = target.len;
  const _bind$4 = target.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const meter_id = _bind$4[_];
      const _bind$5 = _M0MPB3Map3getGsbE(covered, meter_id);
      if (_bind$5 === -1) {
        _M0MPC15array5Array4pushGUiiEE(residual, meter_id);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (residual.len > 0 && faults.len >= limit) {
    _M0MPC15array5Array4pushGUiiEE(warnings, "fault limit reached with unexplained outage evidence remaining");
  }
  return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis16MultiFaultReportRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(new _M0TP38404_2d3212griddiagnose8analysis16MultiFaultReport(faults, residual, iterations, warnings, _M0FP38404_2d3212griddiagnose8analysis24candidate__relationships(faults)));
}
function _M0FP38404_2d3212griddiagnose8analysis11add__unique(values, value) {
  if (!_M0MPC15array5Array8containsGsE(values, value)) {
    _M0MPC15array5Array4pushGUiiEE(values, value);
  }
}
function _M0FP38404_2d3212griddiagnose8analysis24apply__candidate__repair(input, edge_id) {
  const _bind = input.network;
  let network;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis15DiagnosticInputRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput("candidate repair requires a network"));
  } else {
    const _Some = _bind;
    network = _Some;
  }
  const _bind$2 = _M0FP38404_2d3212griddiagnose8analysis35infer__multiple__faults__set__cover(network, input.outage_observations, input.analysis_time, _M0FP38404_2d3212griddiagnose8analysis24apply__candidate__repairN6constrS5629, _M0DTPC16option6OptionGdE4None__, undefined, undefined);
  let outcome;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    outcome = _ok._0;
  } else {
    return _bind$2;
  }
  const affected = new _M0TPB5ArrayGsE([], 0);
  const _bind$3 = outcome.faults;
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$4) {
      const hypothesis = _bind$5[_];
      if (hypothesis.candidate.edge_id === edge_id) {
        const _bind$6 = hypothesis.candidate.affected_meter_ids;
        const _bind$7 = _bind$6.len;
        const _bind$8 = _bind$6.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$7) {
            const meter_id = _bind$8[_$2];
            _M0FP38404_2d3212griddiagnose8analysis11add__unique(affected, meter_id);
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (affected.len === 0) {
    return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis15DiagnosticInputRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput(`fault candidate '${edge_id}' was not found`));
  }
  const observations = _M0MPC15array5Array4copyGRP38404_2d3212griddiagnose5model9CandidateE(input.outage_observations);
  const _bind$6 = affected.len;
  const _bind$7 = affected.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$6) {
      const meter_id = _bind$7[_];
      _M0MPC15array5Array4pushGUiiEE(observations, _M0MP38404_2d3212griddiagnose5model11Observation3new(meter_id, 0, 0.92, input.analysis_time));
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis15DiagnosticInputRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(new _M0TP38404_2d3212griddiagnose8analysis15DiagnosticInput(input.analysis_time, input.network, observations, input.phase_readings, input.voltage_series, input.telemetry_series, input.topology_links, input.unknown_topology_edge_ids));
}
function _M0FP38404_2d3212griddiagnose8analysis11sha256__hex(value) {
  return _M0FP311moonbitlang1x6crypto22bytes__to__hex__stringGAyE(_M0FP311moonbitlang1x6crypto6sha256GzE(_M0FPC28encoding4utf814encode_2einner(new _M0TPC16string10StringView(value, 0, value.length), false)));
}
function _M0FP38404_2d3212griddiagnose8analysis25severity__count__findings(findings, target) {
  let count = 0;
  const _bind = findings.len;
  const _bind$2 = findings.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const finding = _bind$2[_];
      if (_M0IP38404_2d3212griddiagnose5model8SeverityPB2Eq5equal(finding.severity, target)) {
        count = count + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return count;
}
function _M0FP38404_2d3212griddiagnose8analysis26severity__count__telemetry(findings, target) {
  let count = 0;
  const _bind = findings.len;
  const _bind$2 = findings.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const finding = _bind$2[_];
      if (_M0IP38404_2d3212griddiagnose5model8SeverityPB2Eq5equal(finding.severity, target)) {
        count = count + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return count;
}
function _M0FP38404_2d3212griddiagnose8analysis31severity__count__power__quality(events, target) {
  let count = 0;
  const _bind = events.len;
  const _bind$2 = events.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const event = _bind$2[_];
      if (_M0IP38404_2d3212griddiagnose5model8SeverityPB2Eq5equal(event.severity, target)) {
        count = count + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return count;
}
function _M0FP38404_2d3212griddiagnose8analysis27causal__class__from__string(value) {
  switch (value) {
    case "supply_fault": {
      return 1;
    }
    case "measurement_issue": {
      return 2;
    }
    case "topology_issue": {
      return 3;
    }
    case "model_inapplicable": {
      return 4;
    }
    case "mixed": {
      return 5;
    }
    case "undetermined": {
      return 6;
    }
    default: {
      return 0;
    }
  }
}
function _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, cause_class, feature, weight, detail) {
  _M0MPC15array5Array4pushGUiiEE(contributions, new _M0TP38404_2d3212griddiagnose8analysis20EvidenceContribution(_M0FP38404_2d3212griddiagnose8analysis27causal__class__from__string(cause_class), feature, weight, detail));
}
function _M0FP38404_2d3212griddiagnose8analysis14count__overlap(left, right) {
  let count = 0;
  const _bind = left.len;
  const _bind$2 = left.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const value = _bind$2[_];
      if (_M0MPC15array5Array8containsGsE(right, value)) {
        count = count + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return count;
}
function _M0FP38404_2d3212griddiagnose8analysis22latest__phase__reading(readings, node_id) {
  let found = undefined;
  const _bind = readings.len;
  const _bind$2 = readings.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const reading = _bind$2[_];
      if (reading.node_id === node_id) {
        let _tmp$2;
        _L: {
          _L$2: {
            const _bind$3 = found;
            if (_bind$3 === undefined) {
              break _L$2;
            } else {
              const _Some = _bind$3;
              const _previous = _Some;
              if (_previous.timestamp > reading.timestamp) {
                _tmp$2 = _previous;
              } else {
                break _L$2;
              }
            }
            break _L;
          }
          _tmp$2 = reading;
        }
        found = _tmp$2;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return found;
}
function _M0FP38404_2d3212griddiagnose8analysis15latest__voltage(series) {
  let latest_timestamp = -1;
  let latest_value = _M0DTPC16option6OptionGdE4None__;
  const _bind = series.samples;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const point = _bind$3[_];
      if (point.timestamp > latest_timestamp) {
        latest_timestamp = point.timestamp;
        latest_value = new _M0DTPC16option6OptionGdE4Some(point.voltage);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return latest_value;
}
function _M0FP38404_2d3212griddiagnose8analysis19current__for__phase(reading, phase) {
  switch (phase) {
    case "A": {
      return reading.a_current;
    }
    case "B": {
      return reading.b_current;
    }
    case "C": {
      return reading.c_current;
    }
    default: {
      return -1;
    }
  }
}
function _M0FP38404_2d3212griddiagnose8analysis23phase__current__verdict(reading, affected_phases) {
  let active_sum = 0;
  let active_count = 0;
  let _bind_buf = ["A", "B", "C"];
  let _bind_len = 3;
  const _bind = _bind_len;
  const _bind$2 = _bind_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const phase = _bind$2[_];
      if (!_M0MPC15array5Array8containsGsE(affected_phases, phase)) {
        const current = _M0FP38404_2d3212griddiagnose8analysis19current__for__phase(reading, phase);
        if (current >= 0) {
          active_sum = active_sum + current;
          active_count = active_count + 1 | 0;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (active_count === 0) {
    return 0;
  }
  const active_mean = active_sum / (active_count + 0);
  let has_missing_current = false;
  let supports = true;
  const _bind$3 = affected_phases.len;
  const _bind$4 = affected_phases.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const phase = _bind$4[_];
      const current = _M0FP38404_2d3212griddiagnose8analysis19current__for__phase(reading, phase);
      if (current >= 0) {
        has_missing_current = true;
        if (current > 0.15 * active_mean) {
          supports = false;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return !has_missing_current ? 0 : supports ? 1 : -1;
}
function _M0FP38404_2d3212griddiagnose8analysis18sum__contributions(contributions, cause_class) {
  let value = 0;
  const target = _M0FP38404_2d3212griddiagnose8analysis27causal__class__from__string(cause_class);
  const _bind = contributions.len;
  const _bind$2 = contributions.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const contribution = _bind$2[_];
      if (_M0IP38404_2d3212griddiagnose5model11CausalClassPB2Eq5equal(contribution.cause_class, target)) {
        value = value + contribution.weight;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return value;
}
function _M0FP38404_2d3212griddiagnose8analysis17arbitrate__causes(topology, outage, phase, power_quality, telemetry, phase_readings, voltage_series, weights) {
  let weights$2;
  if (weights === undefined) {
    weights$2 = _M0MP38404_2d3212griddiagnose8analysis18ArbitrationWeights7defaultN6recordS5749;
  } else {
    const _Some = weights;
    weights$2 = _Some;
  }
  const supply_subjects = new _M0TPB5ArrayGsE([], 0);
  const measurement_subjects = new _M0TPB5ArrayGsE([], 0);
  const topology_subjects = new _M0TPB5ArrayGsE([], 0);
  const model_subjects = new _M0TPB5ArrayGsE([], 0);
  const supply_evidence = new _M0TPB5ArrayGsE([], 0);
  const measurement_evidence = new _M0TPB5ArrayGsE([], 0);
  const topology_evidence = new _M0TPB5ArrayGsE([], 0);
  const model_evidence = new _M0TPB5ArrayGsE([], 0);
  const contributions = new _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis20EvidenceContributionE([], 0);
  const conflicts = new _M0TPB5ArrayGsE([], 0);
  const independent_evidence_sources = new _M0TPB5ArrayGsE([], 0);
  const undetermined_reasons = new _M0TPB5ArrayGsE([], 0);
  let voltage_inputs;
  if (voltage_series === undefined) {
    voltage_inputs = new _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis13VoltageSeriesE([], 0);
  } else {
    const _Some = voltage_series;
    voltage_inputs = _Some;
  }
  let outage_count = 0;
  let outage_confidence_sum = 0;
  if (outage === undefined) {
  } else {
    const _Some = outage;
    const _report = _Some;
    outage_count = _report.faults.len;
    const _bind = _report.faults;
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const hypothesis = _bind$3[_];
        outage_confidence_sum = outage_confidence_sum + hypothesis.candidate.confidence;
        _M0FP38404_2d3212griddiagnose8analysis11add__unique(supply_subjects, hypothesis.candidate.fault_node_id);
        const _bind$4 = hypothesis.candidate.affected_meter_ids;
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$5) {
            const meter_id = _bind$6[_$2];
            _M0FP38404_2d3212griddiagnose8analysis11add__unique(supply_subjects, meter_id);
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0MPC15array5Array4pushGUiiEE(supply_evidence, `outage hypothesis ${hypothesis.candidate.edge_id} explains ${_M0MPC13int3Int18to__string_2einner(hypothesis.newly_explained_meter_ids.len, 10)} meter(s)`);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (_report.residual_outage_meter_ids.len > 0) {
      _M0MPC15array5Array4pushGUiiEE(supply_evidence, `${_M0MPC13int3Int18to__string_2einner(_report.residual_outage_meter_ids.len, 10)} outage meter(s) remain unexplained`);
      _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "supply_fault", "residual_outage", -0.7, "some outage evidence is not explained by accepted hypotheses");
      _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "topology_issue", "residual_outage", 0.6, "unexplained outage can indicate a model or topology mismatch");
    }
  }
  let phase_loss_count = 0;
  const phase_loss_subjects = new _M0TPB5ArrayGsE([], 0);
  const _bind = phase.findings;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const finding = _bind$3[_];
      _M0FP38404_2d3212griddiagnose8analysis11add__unique(supply_subjects, finding.node_id);
      _M0MPC15array5Array4pushGUiiEE(supply_evidence, `phase model reports ${_M0MP38404_2d3212griddiagnose5model11FindingKind10to__string(finding.kind)} at ${finding.node_id}`);
      const _bind$4 = finding.kind;
      if (_bind$4 === 0) {
        phase_loss_count = phase_loss_count + 1 | 0;
        _M0FP38404_2d3212griddiagnose8analysis11add__unique(phase_loss_subjects, finding.node_id);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = power_quality.events;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const event = _bind$6[_];
      _M0FP38404_2d3212griddiagnose8analysis11add__unique(supply_subjects, event.node_id);
      _M0MPC15array5Array4pushGUiiEE(supply_evidence, `voltage model reports ${_M0MP38404_2d3212griddiagnose5model11FindingKind10to__string(event.kind)} at ${event.node_id}`);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let topology_mismatch_count = 0;
  let telemetry_quality_count = 0;
  let telemetry_severe_count = 0;
  let constant_series_count = 0;
  const _bind$7 = telemetry.findings;
  const _bind$8 = _bind$7.len;
  const _bind$9 = _bind$7.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$8) {
      const finding = _bind$9[_];
      const _bind$10 = finding.kind;
      if (_bind$10 === 10) {
        topology_mismatch_count = topology_mismatch_count + 1 | 0;
        _M0FP38404_2d3212griddiagnose8analysis11add__unique(topology_subjects, finding.node_id);
        _M0MPC15array5Array4pushGUiiEE(topology_evidence, `declared parent differs at ${finding.node_id}`);
      } else {
        telemetry_quality_count = telemetry_quality_count + 1 | 0;
        const _bind$11 = finding.kind;
        if (_bind$11 === 9) {
          constant_series_count = constant_series_count + 1 | 0;
        }
        const _bind$12 = finding.severity;
        if (_bind$12 === 1) {
          telemetry_severe_count = telemetry_severe_count + 1 | 0;
        }
        _M0FP38404_2d3212griddiagnose8analysis11add__unique(measurement_subjects, finding.node_id);
        _M0MPC15array5Array4pushGUiiEE(measurement_evidence, `${_M0MP38404_2d3212griddiagnose5model11FindingKind10to__string(finding.kind)} at ${finding.node_id}`);
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let topology_uncertain = false;
  let isolated_or_unknown_count = 0;
  if (topology === undefined) {
  } else {
    const _Some = topology;
    const _value = _Some;
    const _p = _value.status;
    const _p$2 = "radial";
    if (!(_p === _p$2)) {
      topology_uncertain = true;
      if (_value.status === "weakly_meshed" || (_value.status === "disconnected" || _value.status === "empty")) {
        _M0FP38404_2d3212griddiagnose8analysis11add__unique(model_subjects, "network");
        _M0MPC15array5Array4pushGUiiEE(model_evidence, `outage diagnostic requires a rooted tree; topology=${_value.status}`);
        _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "model_inapplicable", "topology_model", _value.status === "disconnected" ? 1.3 : 0.9, "outage boundary model is not applicable to this topology");
      }
    }
    const _bind$10 = _value.unknown_edge_ids;
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$11) {
        const edge_id = _bind$12[_];
        isolated_or_unknown_count = isolated_or_unknown_count + 1 | 0;
        _M0FP38404_2d3212griddiagnose8analysis11add__unique(topology_subjects, edge_id);
        _M0MPC15array5Array4pushGUiiEE(topology_evidence, `unregistered topology object ${edge_id}`);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$13 = _value.isolated_node_ids;
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$14) {
        const node_id = _bind$15[_];
        isolated_or_unknown_count = isolated_or_unknown_count + 1 | 0;
        _M0FP38404_2d3212griddiagnose8analysis11add__unique(topology_subjects, node_id);
        _M0MPC15array5Array4pushGUiiEE(topology_evidence, `isolated meter node ${node_id}`);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  let current_support_count = 0;
  let current_conflict_count = 0;
  const _bind$10 = phase.findings;
  const _bind$11 = _bind$10.len;
  const _bind$12 = _bind$10.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$11) {
      const finding = _bind$12[_];
      const _bind$13 = finding.kind;
      if (_bind$13 === 0) {
        const _bind$14 = _M0FP38404_2d3212griddiagnose8analysis22latest__phase__reading(phase_readings, finding.node_id);
        if (_bind$14 === undefined) {
        } else {
          const _Some = _bind$14;
          const _reading = _Some;
          const verdict = _M0FP38404_2d3212griddiagnose8analysis23phase__current__verdict(_reading, finding.affected_phases);
          if (verdict > 0) {
            current_support_count = current_support_count + 1 | 0;
            _M0FP38404_2d3212griddiagnose8analysis11add__unique(independent_evidence_sources, "phase_current_consistency");
            _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "supply_fault", "phase_current_consistency", 1.1, "missing-phase voltage agrees with near-zero phase current");
          } else {
            if (verdict < 0) {
              current_conflict_count = current_conflict_count + 1 | 0;
              _M0FP38404_2d3212griddiagnose8analysis11add__unique(independent_evidence_sources, "phase_current_contradiction");
              _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "measurement_issue", "phase_current_contradiction", 1.2, "zero reported voltage conflicts with live phase current");
              _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "supply_fault", "phase_current_contradiction", -0.6, "supply hypothesis is contradicted by live phase current");
              _M0MPC15array5Array4pushGUiiEE(conflicts, `phase voltage and phase current disagree at ${finding.node_id}`);
            }
          }
        }
      }
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const phase_corroborated = phase_loss_subjects.len >= 2;
  if (phase_corroborated) {
    _M0FP38404_2d3212griddiagnose8analysis11add__unique(independent_evidence_sources, "multi_sensor_phase_loss");
    _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "supply_fault", "multi_sensor_phase_loss", 1, "independent sensors report phase loss");
  }
  if (outage_count > 0) {
    _M0FP38404_2d3212griddiagnose8analysis11add__unique(independent_evidence_sources, "independent_outage_state");
  }
  if (telemetry_quality_count > 0) {
    _M0FP38404_2d3212griddiagnose8analysis11add__unique(independent_evidence_sources, "telemetry_temporal_health");
  }
  if (topology_mismatch_count > 0) {
    _M0FP38404_2d3212griddiagnose8analysis11add__unique(independent_evidence_sources, "observed_parent_relation");
  }
  const ambiguous_phase = phase_loss_count > 0 && (current_support_count === 0 && (current_conflict_count === 0 && (phase_loss_subjects.len < 2 && outage_count === 0)));
  if (ambiguous_phase) {
    _M0MPC15array5Array4pushGUiiEE(undetermined_reasons, "single missing-phase reading has no independent voltage, current, or outage corroboration");
  }
  const sustained_voltage_nodes = new _M0TPB5ArrayGsE([], 0);
  const low_voltage_sources = new _M0TPB5ArrayGsE([], 0);
  let variable_voltage_count = 0;
  const _bind$13 = power_quality.events;
  const _bind$14 = _bind$13.len;
  const _bind$15 = _bind$13.buf;
  let _tmp$5 = 0;
  while (true) {
    const _ = _tmp$5;
    if (_ < _bind$14) {
      const event = _bind$15[_];
      if (event.duration_sec >= 1) {
        _M0FP38404_2d3212griddiagnose8analysis11add__unique(sustained_voltage_nodes, event.node_id);
        _M0FP38404_2d3212griddiagnose8analysis11add__unique(low_voltage_sources, `${event.node_id}@${event.source_id}`);
        if (event.variation_percent >= 0.05) {
          variable_voltage_count = variable_voltage_count + 1 | 0;
        }
      }
      _tmp$5 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let corroborated_voltage = false;
  let contradicted_voltage = false;
  if (low_voltage_sources.len >= 2) {
    corroborated_voltage = true;
  }
  const _bind$16 = sustained_voltage_nodes.len;
  const _bind$17 = sustained_voltage_nodes.buf;
  let _tmp$6 = 0;
  while (true) {
    const _ = _tmp$6;
    if (_ < _bind$16) {
      const node_id = _bind$17[_];
      let low_sources = 0;
      let normal_references = 0;
      const _bind$18 = low_voltage_sources.len;
      const _bind$19 = low_voltage_sources.buf;
      let _tmp$7 = 0;
      while (true) {
        const _$2 = _tmp$7;
        if (_$2 < _bind$18) {
          const source_key = _bind$19[_$2];
          const prefix = `${node_id}@`;
          if (_M0MPC16string6String11has__prefix(source_key, new _M0TPC16string10StringView(prefix, 0, prefix.length))) {
            low_sources = low_sources + 1 | 0;
          }
          _tmp$7 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$20 = voltage_inputs.len;
      const _bind$21 = voltage_inputs.buf;
      let _tmp$8 = 0;
      while (true) {
        const _$2 = _tmp$8;
        if (_$2 < _bind$20) {
          const item = _bind$21[_$2];
          if (item.node_id === node_id) {
            const key = `${item.node_id}@${item.source_id}`;
            if (!_M0MPC15array5Array8containsGsE(low_voltage_sources, key)) {
              const _bind$22 = _M0FP38404_2d3212griddiagnose8analysis15latest__voltage(item);
              if (_bind$22.$tag === 1) {
                const _Some = _bind$22;
                const _value = _Some._0;
                if (_value >= 0.9 * item.nominal_voltage) {
                  normal_references = normal_references + 1 | 0;
                }
              }
            }
          }
          _tmp$8 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (low_sources >= 2) {
        corroborated_voltage = true;
      }
      if (low_sources >= 1 && normal_references >= 1) {
        contradicted_voltage = true;
      }
      _tmp$6 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const ambiguous_voltage = sustained_voltage_nodes.len > 0 && (!corroborated_voltage && (!contradicted_voltage && (current_support_count === 0 && (!phase_corroborated && outage_count === 0))));
  if (corroborated_voltage) {
    _M0FP38404_2d3212griddiagnose8analysis11add__unique(independent_evidence_sources, "redundant_voltage_consensus");
    _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "supply_fault", "redundant_voltage_consensus", 1.2, "independent voltage sources agree on a sustained excursion");
  }
  const supply_has_independent_evidence = outage_count > 0 || (current_support_count > 0 || (phase_corroborated || corroborated_voltage));
  if (supply_subjects.len > 0 && !supply_has_independent_evidence) {
    _M0MPC15array5Array4pushGUiiEE(undetermined_reasons, "supply indication has no independent voltage, phase-current, or outage confirmation");
  }
  if (contradicted_voltage) {
    _M0FP38404_2d3212griddiagnose8analysis11add__unique(independent_evidence_sources, "redundant_voltage_conflict");
    _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "measurement_issue", "redundant_voltage_conflict", 1.4, "one source reports low voltage while an independent source is normal");
    _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "supply_fault", "redundant_voltage_conflict", -0.8, "independent healthy source contradicts the supply excursion");
    _M0MPC15array5Array4pushGUiiEE(conflicts, "independent voltage sources disagree on sustained voltage");
  }
  if (variable_voltage_count > 0) {
    _M0FP38404_2d3212griddiagnose8analysis11add__unique(independent_evidence_sources, "voltage_trajectory_variation");
    _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "supply_fault", "voltage_trajectory_variation", 0.5, "sustained voltage changes over time instead of being bit-identical");
  }
  if (ambiguous_voltage) {
    _M0MPC15array5Array4pushGUiiEE(undetermined_reasons, "single flat sustained voltage has no spatial, temporal-variation, outage, or telemetry-health corroboration");
  }
  if (outage_count > 0) {
    const _p = (outage_count + 0) * 0.2;
    _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "supply_fault", "outage_hypotheses", 1.8 + (_p < 0 ? 0 : _p > 0.6 ? 0.6 : _p), `${_M0MPC13int3Int18to__string_2einner(outage_count, 10)} outage hypothesis(es) explain observed clients`);
    const _p$2 = outage_confidence_sum;
    _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "supply_fault", "outage_stage_confidence", _p$2 < 0 ? 0 : _p$2 > 0.8 ? 0.8 : _p$2, "accepted stages have aggregate stage confidence");
  }
  if (phase.findings.len > 0) {
    const _p = (phase.findings.len + 0) * 0.12;
    _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "supply_fault", "phase_findings", 0.9 + (_p < 0 ? 0 : _p > 0.4 ? 0.4 : _p), `${_M0MPC13int3Int18to__string_2einner(phase.findings.len, 10)} phase finding(s)`);
  }
  if (phase_loss_count > 0) {
    _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "supply_fault", "phase_loss", 0.5 * (phase_loss_count + 0), "missing phase voltage is direct supply-side evidence");
  }
  if (power_quality.events.len > 0) {
    const _p = (power_quality.events.len + 0) * 0.12;
    _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "supply_fault", "voltage_events", 0.5 + (_p < 0 ? 0 : _p > 0.4 ? 0.4 : _p), `${_M0MPC13int3Int18to__string_2einner(power_quality.events.len, 10)} voltage event(s)`);
  }
  if (supply_subjects.len >= 3) {
    _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "supply_fault", "spatial_support", 0.4, "supply evidence spans multiple affected objects");
  }
  if (telemetry_quality_count > 0) {
    const _p = (telemetry_quality_count + 0) * 0.2;
    _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "measurement_issue", "integrity_findings", 1.5 + (_p < 0 ? 0 : _p > 0.6 ? 0.6 : _p), `${_M0MPC13int3Int18to__string_2einner(telemetry_quality_count, 10)} telemetry-quality finding(s)`);
  }
  if (telemetry_severe_count > 0) {
    _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "measurement_issue", "severe_integrity", 0.4 * (telemetry_severe_count + 0), "critical telemetry-integrity findings require validation");
  }
  const measurement_overlap = _M0FP38404_2d3212griddiagnose8analysis14count__overlap(measurement_subjects, supply_subjects);
  if (measurement_overlap > 0) {
    _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "measurement_issue", "supply_overlap", 0.6 * (measurement_overlap + 0), "supply readings share a subject with suspect telemetry");
    _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "supply_fault", "measurement_overlap", -0.5 * (measurement_overlap + 0), "supply evidence depends on suspect telemetry");
    _M0MPC15array5Array4pushGUiiEE(conflicts, `${_M0MPC13int3Int18to__string_2einner(measurement_overlap, 10)} supply finding(s) overlap suspected measurement faults`);
  }
  if (topology_mismatch_count > 0) {
    const _p = (topology_mismatch_count + 0) * 0.2;
    _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "topology_issue", "parent_mismatch", 1.4 + (_p < 0 ? 0 : _p > 0.6 ? 0.6 : _p), `${_M0MPC13int3Int18to__string_2einner(topology_mismatch_count, 10)} declared/observed parent mismatch(es)`);
  }
  if (isolated_or_unknown_count > 0) {
    _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "topology_issue", "unknown_relationships", 0.4 * (isolated_or_unknown_count + 0), "unregistered or isolated topology objects are present");
  }
  if (outage_count > 0 && topology_uncertain) {
    _M0FP38404_2d3212griddiagnose8analysis17add__contribution(contributions, "topology_issue", "outage_under_uncertainty", 0.6, "outage candidates depend on an uncertain topology");
    _M0MPC15array5Array4pushGUiiEE(conflicts, "outage candidates rely on a topology with registration uncertainty");
  }
  const causes = new _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis15CauseHypothesisE([], 0);
  if (supply_subjects.len > 0 && supply_has_independent_evidence) {
    _M0MPC15array5Array4pushGUiiEE(causes, new _M0TP38404_2d3212griddiagnose8analysis15CauseHypothesis(1, weights$2.supply_scale * _M0FP38404_2d3212griddiagnose8analysis18sum__contributions(contributions, "supply_fault"), 0, supply_subjects, new _M0TPB5ArrayGsE(["outage", "phase", "power_quality"], 3), supply_evidence, "Dispatch electrical inspection and verify isolation and supply restoration on the affected branches."));
  }
  const measurement_has_independent_evidence = current_conflict_count > 0 || (contradicted_voltage || telemetry_quality_count > constant_series_count);
  if (measurement_subjects.len > 0 && measurement_has_independent_evidence) {
    _M0MPC15array5Array4pushGUiiEE(causes, new _M0TP38404_2d3212griddiagnose8analysis15CauseHypothesis(2, weights$2.measurement_scale * _M0FP38404_2d3212griddiagnose8analysis18sum__contributions(contributions, "measurement_issue"), 0, measurement_subjects, new _M0TPB5ArrayGsE(["telemetry"], 1), measurement_evidence, "Validate the meter clock, frozen register, sensor source, and communication channel before using its measurements for repair decisions."));
  }
  if (topology_subjects.len > 0) {
    _M0MPC15array5Array4pushGUiiEE(causes, new _M0TP38404_2d3212griddiagnose8analysis15CauseHypothesis(3, weights$2.topology_scale * _M0FP38404_2d3212griddiagnose8analysis18sum__contributions(contributions, "topology_issue"), 0, topology_subjects, new _M0TPB5ArrayGsE(["topology", "telemetry"], 2), topology_evidence, "Reconcile the registered topology with field switching records before relying on boundary localization."));
  }
  if (model_subjects.len > 0) {
    _M0MPC15array5Array4pushGUiiEE(causes, new _M0TP38404_2d3212griddiagnose8analysis15CauseHypothesis(4, weights$2.model_scale * _M0FP38404_2d3212griddiagnose8analysis18sum__contributions(contributions, "model_inapplicable"), 0, model_subjects, new _M0TPB5ArrayGsE(["topology"], 1), model_evidence, "Do not force the radial outage model; select a meshed/partial-topology model or correct the topological representation."));
  }
  _M0MPC15array5Array8sort__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(causes, (left, right) => left.raw_score > right.raw_score ? -1 : left.raw_score < right.raw_score ? 1 : _M0IPC16string6StringPB7Compare7compare(_M0MP38404_2d3212griddiagnose5model11CausalClass10to__string(left.class), _M0MP38404_2d3212griddiagnose5model11CausalClass10to__string(right.class)));
  let max_score = 0;
  if (causes.len > 0) {
    if (0 >= causes.len) {
      $panic();
    }
    max_score = causes.buf[0].raw_score;
  }
  let normalizer = 0;
  const _bind$18 = causes.len;
  const _bind$19 = causes.buf;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$18) {
      const cause = _bind$19[_];
      normalizer = normalizer + _M0FPC14math3exp(cause.raw_score - max_score);
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$20 = causes.len;
  const _bind$21 = causes.buf;
  let _tmp$8 = 0;
  while (true) {
    const _ = _tmp$8;
    if (_ < _bind$20) {
      const cause = _bind$21[_];
      cause.confidence = normalizer > 0 ? _M0FPC14math3exp(cause.raw_score - max_score) / normalizer : 0;
      _tmp$8 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let primary_class = 0;
  let overall_confidence = 1;
  let decision_margin = 1;
  if (causes.len > 0) {
    if (0 >= causes.len) {
      $panic();
    }
    primary_class = causes.buf[0].class;
    if (0 >= causes.len) {
      $panic();
    }
    overall_confidence = causes.buf[0].confidence;
    if (causes.len > 1) {
      if (0 >= causes.len) {
        $panic();
      }
      const _tmp$9 = causes.buf[0].confidence;
      if (1 >= causes.len) {
        $panic();
      }
      decision_margin = _tmp$9 - causes.buf[1].confidence;
    } else {
      if (0 >= causes.len) {
        $panic();
      }
      decision_margin = causes.buf[0].confidence;
    }
    const _p = new _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis15CauseHypothesisE([], 0);
    const _p$2 = causes.len;
    const _p$3 = causes.buf;
    let _tmp$9;
    let _tmp$10 = 0;
    while (true) {
      const _p$4 = _tmp$10;
      if (_p$4 < _p$2) {
        const _p$5 = _p$3[_p$4];
        if (_p$5.confidence >= 0.15) {
          _M0MPC15array5Array4pushGUiiEE(_p, _p$5);
        }
        _tmp$10 = _p$4 + 1 | 0;
        continue;
      } else {
        _tmp$9 = _p;
        break;
      }
    }
    const high_support = _tmp$9.len;
    let _tmp$11;
    if (high_support >= 2) {
      if (0 >= causes.len) {
        $panic();
      }
      _tmp$11 = causes.buf[0].confidence < 0.68;
    } else {
      _tmp$11 = false;
    }
    if (_tmp$11) {
      primary_class = 5;
    }
    const _bind$22 = primary_class;
    if (_bind$22 === 5) {
      overall_confidence = 1 - decision_margin;
    }
  }
  if (ambiguous_phase || ambiguous_voltage) {
    primary_class = 6;
    overall_confidence = 0.5;
    decision_margin = 0;
  }
  return new _M0TP38404_2d3212griddiagnose8analysis17CausalArbitration(primary_class, overall_confidence, decision_margin, causes, contributions, conflicts, independent_evidence_sources, undetermined_reasons);
}
function _M0FP38404_2d3212griddiagnose8analysis11add__action(actions, priority, kind, target_ids, target_channel_ids, rationale, expected_information_gain, estimated_minutes, affected_customer_count) {
  if (target_ids.len === 0) {
    return undefined;
  }
  const _bind = actions.len;
  const _bind$2 = actions.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const action = _bind$2[_];
      if (action.kind === kind) {
        let same_target;
        if (action.target_ids.len === target_ids.len) {
          const _p = action.target_ids;
          let _tmp$2;
          let _p$2;
          _L: {
            _L$2: {
              const _p$3 = _p.len;
              const _p$4 = _p.buf;
              let _tmp$3 = 0;
              while (true) {
                const _p$5 = _tmp$3;
                if (_p$5 < _p$3) {
                  const _p$6 = _p$4[_p$5];
                  if (!_M0MPC15array5Array8containsGsE(target_ids, _p$6)) {
                    _p$2 = false;
                    break _L$2;
                  }
                  _tmp$3 = _p$5 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              _tmp$2 = true;
              break _L;
            }
            _tmp$2 = _p$2;
          }
          same_target = _tmp$2;
        } else {
          same_target = false;
        }
        if (same_target) {
          return undefined;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGUiiEE(actions, new _M0TP38404_2d3212griddiagnose8analysis16InspectionAction(0, priority, kind, target_ids, target_channel_ids, rationale, expected_information_gain, estimated_minutes, affected_customer_count, expected_information_gain / (estimated_minutes < 1 ? 1 : estimated_minutes)));
}
function _M0FP38404_2d3212griddiagnose8analysis13entropy__bits(probabilities) {
  let entropy = 0;
  const _bind = probabilities.len;
  const _bind$2 = probabilities.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const probability = _bind$2[_];
      if (probability > 0) {
        entropy = entropy - probability * (_M0FPC14math2ln(probability) / _M0FPC14math2ln(2));
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return entropy;
}
function _M0FP38404_2d3212griddiagnose8analysis25normalized__probabilities(values) {
  const result = new _M0TPB5ArrayGdE([], 0);
  let total = 0;
  const _bind = values.len;
  const _bind$2 = values.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const value = _bind$2[_];
      if (value > 0) {
        total = total + value;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (total <= 0) {
    return result;
  }
  const _bind$3 = values.len;
  const _bind$4 = values.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const value = _bind$4[_];
      _M0MPC15array5Array4pushGdE(result, value > 0 ? value / total : 0);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function _M0FP38404_2d3212griddiagnose8analysis28candidate__information__gain(confidences, target_index) {
  if (target_index < 0 || target_index >= confidences.len) {
    return 0;
  }
  const probabilities = _M0FP38404_2d3212griddiagnose8analysis25normalized__probabilities(confidences);
  if (probabilities.len < 2 || target_index >= probabilities.len) {
    return 0;
  }
  const baseline = _M0FP38404_2d3212griddiagnose8analysis13entropy__bits(probabilities);
  if (baseline <= 1e-12) {
    return 0;
  }
  if (target_index < 0 || target_index >= probabilities.len) {
    $panic();
  }
  const target_probability = probabilities.buf[target_index];
  const remaining = new _M0TPB5ArrayGdE([], 0);
  const _bind = probabilities.len;
  let _tmp = 0;
  while (true) {
    const index = _tmp;
    if (index < _bind) {
      if (index !== target_index) {
        if (index < 0 || index >= probabilities.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGdE(remaining, probabilities.buf[index]);
      }
      _tmp = index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const remaining_probabilities = _M0FP38404_2d3212griddiagnose8analysis25normalized__probabilities(remaining);
  const posterior = (1 - target_probability) * _M0FP38404_2d3212griddiagnose8analysis13entropy__bits(remaining_probabilities);
  return _M0MPC16double6Double5clamp((baseline - posterior) / baseline, 0, 1);
}
function _M0FP38404_2d3212griddiagnose8analysis24group__information__gain(target_count, total_count) {
  if (target_count <= 0 || total_count <= 1) {
    return 0;
  }
  const probability = _M0MPC16double6Double5clamp((target_count + 0) / (total_count + 0), 1e-09, 0.999999999);
  return -probability * (_M0FPC14math2ln(probability) / _M0FPC14math2ln(2)) - (1 - probability) * (_M0FPC14math2ln(1 - probability) / _M0FPC14math2ln(2));
}
function _M0FP38404_2d3212griddiagnose8analysis25plan__inspection__actions(topology, outage, phase, quality, telemetry, phase_readings, arbitration) {
  const actions = new _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis16InspectionActionE([], 0);
  if (outage === undefined) {
  } else {
    const _Some = outage;
    const _report = _Some;
    const _p = _report.faults;
    const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGdE(_p.len);
    const _p$3 = _p.len;
    const _p$4 = _p.buf;
    let _tmp = 0;
    while (true) {
      const _p$5 = _tmp;
      if (_p$5 < _p$3) {
        const _p$6 = _p$4[_p$5];
        const _p$7 = _p$6.candidate.confidence;
        _p$2.buf[_p$5] = _p$7;
        _tmp = _p$5 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const candidate_confidences = _p$2;
    const _bind = _report.faults.len;
    let _tmp$2 = 0;
    while (true) {
      const index = _tmp$2;
      if (index < _bind) {
        if (index >= 3) {
          break;
        }
        const _bind$2 = _report.faults;
        if (index < 0 || index >= _bind$2.len) {
          $panic();
        }
        const hypothesis = _bind$2.buf[index];
        _M0FP38404_2d3212griddiagnose8analysis11add__action(actions, 1, "verify_fault_section", new _M0TPB5ArrayGsE([hypothesis.candidate.fault_node_id], 1), new _M0TPB5ArrayGsE([], 0), `Verify candidate ${hypothesis.candidate.section} affecting ${_M0MPC13int3Int18to__string_2einner(hypothesis.candidate.affected_meter_ids.len, 10)} meter(s).`, _M0FP38404_2d3212griddiagnose8analysis28candidate__information__gain(candidate_confidences, index), 18 + 3 * (hypothesis.candidate.affected_meter_ids.len + 0), hypothesis.candidate.affected_meter_ids.len);
        _tmp$2 = index + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const blind_targets = new _M0TPB5ArrayGsE([], 0);
    const blind_channels = new _M0TPB5ArrayGsE([], 0);
    let affected_total = 0;
    const _bind$2 = _report.faults;
    const _bind$3 = _bind$2.len;
    const _bind$4 = _bind$2.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$3) {
        const hypothesis = _bind$4[_];
        affected_total = affected_total + hypothesis.candidate.affected_meter_ids.len | 0;
        const _bind$5 = hypothesis.candidate.blind_node_ids;
        const _bind$6 = _bind$5.len;
        const _bind$7 = _bind$5.buf;
        let _tmp$4 = 0;
        while (true) {
          const _$2 = _tmp$4;
          if (_$2 < _bind$6) {
            const node_id = _bind$7[_$2];
            _M0FP38404_2d3212griddiagnose8analysis11add__unique(blind_targets, node_id);
            _M0FP38404_2d3212griddiagnose8analysis11add__unique(blind_channels, `${node_id}:reported_state`);
            _tmp$4 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP38404_2d3212griddiagnose8analysis11add__action(actions, 2, "restore_telemetry", blind_targets, blind_channels, "Recover missing meter reports to reduce blind evidence in the fault subtree.", _M0FP38404_2d3212griddiagnose8analysis24group__information__gain(blind_targets.len, affected_total > 1 ? affected_total : 2), 6 + 1.5 * (blind_targets.len + 0), blind_targets.len);
    if (_report.residual_outage_meter_ids.len > 0) {
      const residual_total = affected_total > _report.residual_outage_meter_ids.len ? affected_total : _report.residual_outage_meter_ids.len;
      const _tmp$4 = _report.residual_outage_meter_ids;
      const _p$5 = _report.residual_outage_meter_ids;
      const _p$6 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p$5.len);
      const _p$7 = _p$5.len;
      const _p$8 = _p$5.buf;
      let _tmp$5 = 0;
      while (true) {
        const _p$9 = _tmp$5;
        if (_p$9 < _p$7) {
          const _p$10 = _p$8[_p$9];
          const _p$11 = `${_p$10}:reported_state`;
          _p$6.buf[_p$9] = _p$11;
          _tmp$5 = _p$9 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP38404_2d3212griddiagnose8analysis11add__action(actions, 2, "inspect_unexplained_outage", _tmp$4, _p$6, "Residual outages are not explained by accepted fault hypotheses.", _M0FP38404_2d3212griddiagnose8analysis24group__information__gain(_report.residual_outage_meter_ids.len, residual_total + 1 | 0), 10 + 2 * (_report.residual_outage_meter_ids.len + 0), _report.residual_outage_meter_ids.len);
    }
    if (_report.faults.len > 0) {
      const order = new _M0TPB5ArrayGsE([], 0);
      const _bind$5 = blind_targets.len;
      const _bind$6 = blind_targets.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$5) {
          const node_id = _bind$6[_];
          _M0FP38404_2d3212griddiagnose8analysis11add__unique(order, node_id);
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$7 = _report.faults;
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$8) {
          const hypothesis = _bind$9[_];
          const _bind$10 = hypothesis.candidate.affected_meter_ids;
          const _bind$11 = _bind$10.len;
          const _bind$12 = _bind$10.buf;
          let _tmp$6 = 0;
          while (true) {
            const _$2 = _tmp$6;
            if (_$2 < _bind$11) {
              const meter_id = _bind$12[_$2];
              _M0FP38404_2d3212griddiagnose8analysis11add__unique(order, meter_id);
              _tmp$6 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$5 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(order.len);
      const _p$6 = order.len;
      const _p$7 = order.buf;
      let _tmp$6 = 0;
      while (true) {
        const _p$8 = _tmp$6;
        if (_p$8 < _p$6) {
          const _p$9 = _p$7[_p$8];
          const _p$10 = `${_p$9}:reported_state`;
          _p$5.buf[_p$8] = _p$10;
          _tmp$6 = _p$8 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP38404_2d3212griddiagnose8analysis11add__action(actions, 2, "verify_restoration_sequence", order, _p$5, "Verify restored meters in this order, prioritizing blind reports before remaining affected customers.", _M0FP38404_2d3212griddiagnose8analysis24group__information__gain(order.len, order.len > 1 ? order.len : 2), 4 + 3 * (order.len + 0), order.len);
    }
  }
  const current_targets = new _M0TPB5ArrayGsE([], 0);
  const current_channels = new _M0TPB5ArrayGsE([], 0);
  const _bind = phase.findings;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const finding = _bind$3[_];
      const _bind$4 = phase_readings.len;
      const _bind$5 = phase_readings.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$4) {
          const reading = _bind$5[_$2];
          if (reading.node_id === finding.node_id && (reading.a_current < 0 || (reading.b_current < 0 || reading.c_current < 0))) {
            _M0FP38404_2d3212griddiagnose8analysis11add__unique(current_targets, finding.node_id);
            if (reading.a_current < 0) {
              _M0FP38404_2d3212griddiagnose8analysis11add__unique(current_channels, `${reading.source_id}:current:A`);
            }
            if (reading.b_current < 0) {
              _M0FP38404_2d3212griddiagnose8analysis11add__unique(current_channels, `${reading.source_id}:current:B`);
            }
            if (reading.c_current < 0) {
              _M0FP38404_2d3212griddiagnose8analysis11add__unique(current_channels, `${reading.source_id}:current:C`);
            }
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0FP38404_2d3212griddiagnose8analysis11add__action(actions, 1, "collect_phase_currents", current_targets, current_channels, "Phase currents distinguish a supply-side missing phase from a stuck voltage sensor.", _M0FP38404_2d3212griddiagnose8analysis24group__information__gain(current_targets.len, phase_readings.len > 1 ? phase_readings.len : 2), 8 + 2 * (current_targets.len + 0), current_targets.len);
  const sensor_targets = new _M0TPB5ArrayGsE([], 0);
  const sensor_channels = new _M0TPB5ArrayGsE([], 0);
  const topology_targets = new _M0TPB5ArrayGsE([], 0);
  const topology_channels = new _M0TPB5ArrayGsE([], 0);
  const _bind$4 = telemetry.findings;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const finding = _bind$6[_];
      _L: {
        _L$2: {
          const _bind$7 = finding.kind;
          switch (_bind$7) {
            case 9: {
              break _L$2;
            }
            case 8: {
              break _L$2;
            }
            case 7: {
              break _L$2;
            }
            case 6: {
              break _L$2;
            }
            case 10: {
              _M0FP38404_2d3212griddiagnose8analysis11add__unique(topology_targets, finding.node_id);
              const _bind$8 = finding.scope.topology_assumption_ids;
              const _bind$9 = _bind$8.len;
              const _bind$10 = _bind$8.buf;
              let _tmp$3 = 0;
              while (true) {
                const _$2 = _tmp$3;
                if (_$2 < _bind$9) {
                  const assumption = _bind$10[_$2];
                  _M0FP38404_2d3212griddiagnose8analysis11add__unique(topology_channels, assumption);
                  _tmp$3 = _$2 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              break;
            }
          }
          break _L;
        }
        _M0FP38404_2d3212griddiagnose8analysis11add__unique(sensor_targets, finding.node_id);
        const _bind$7 = finding.scope.channel_ids;
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$3 = 0;
        while (true) {
          const _$2 = _tmp$3;
          if (_$2 < _bind$8) {
            const channel = _bind$9[_$2];
            _M0FP38404_2d3212griddiagnose8analysis11add__unique(sensor_channels, channel);
            _tmp$3 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0FP38404_2d3212griddiagnose8analysis11add__action(actions, 2, "inspect_sensor", sensor_targets, sensor_channels, "Check sensor power, clock, sampling, and communication before trusting its values.", _M0FP38404_2d3212griddiagnose8analysis24group__information__gain(sensor_targets.len, telemetry.findings.len > 1 ? telemetry.findings.len : 2), 12 + 5 * (sensor_targets.len + 0), sensor_targets.len);
  _M0FP38404_2d3212griddiagnose8analysis11add__action(actions, 1, "reconcile_topology", topology_targets, topology_channels, "Observed parent relationships disagree with the registered network.", _M0FP38404_2d3212griddiagnose8analysis24group__information__gain(topology_targets.len, telemetry.findings.len > 1 ? telemetry.findings.len : 2), 25 + 8 * (topology_targets.len + 0), topology_targets.len);
  if (topology === undefined) {
  } else {
    const _Some = topology;
    const _value = _Some;
    if (_value.status === "partial" || _value.status === "weakly_meshed") {
      _M0FP38404_2d3212griddiagnose8analysis11add__action(actions, 2, "complete_topology", _value.unknown_edge_ids, new _M0TPB5ArrayGsE([], 0), "Resolve unregistered or cyclic topology evidence before radial localization.", _M0FP38404_2d3212griddiagnose8analysis24group__information__gain(_value.unknown_edge_ids.len, _value.edge_count > 1 ? _value.edge_count : 2), 35 + 6 * (_value.unknown_edge_ids.len + 0), _value.unknown_edge_ids.len);
    }
  }
  const quality_targets = new _M0TPB5ArrayGsE([], 0);
  const quality_channels = new _M0TPB5ArrayGsE([], 0);
  const _bind$7 = quality.events;
  const _bind$8 = _bind$7.len;
  const _bind$9 = _bind$7.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$8) {
      const event = _bind$9[_];
      _M0FP38404_2d3212griddiagnose8analysis11add__unique(quality_targets, event.node_id);
      const _bind$10 = event.scope.channel_ids;
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$4 = 0;
      while (true) {
        const _$2 = _tmp$4;
        if (_$2 < _bind$11) {
          const channel = _bind$12[_$2];
          _M0FP38404_2d3212griddiagnose8analysis11add__unique(quality_channels, channel);
          _tmp$4 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0FP38404_2d3212griddiagnose8analysis11add__action(actions, 3, "verify_voltage_event", quality_targets, quality_channels, "Cross-check the voltage event with a second source or a synchronized trace.", _M0FP38404_2d3212griddiagnose8analysis24group__information__gain(quality_targets.len, quality.events.len + 1 | 0), 10 + 4 * (quality_targets.len + 0), quality_targets.len);
  if (_M0IP38404_2d3212griddiagnose5model11CausalClassPB2Eq5equal(arbitration.primary_class, 6)) {
    const targets = new _M0TPB5ArrayGsE([], 0);
    const _bind$10 = arbitration.causes;
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$11) {
        const cause = _bind$12[_];
        const _bind$13 = cause.subject_ids;
        const _bind$14 = _bind$13.len;
        const _bind$15 = _bind$13.buf;
        let _tmp$5 = 0;
        while (true) {
          const _$2 = _tmp$5;
          if (_$2 < _bind$14) {
            const subject = _bind$15[_$2];
            _M0FP38404_2d3212griddiagnose8analysis11add__unique(targets, subject);
            _tmp$5 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p = arbitration.causes;
    const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGdE(_p.len);
    const _p$3 = _p.len;
    const _p$4 = _p.buf;
    let _tmp$5 = 0;
    while (true) {
      const _p$5 = _tmp$5;
      if (_p$5 < _p$3) {
        const _p$6 = _p$4[_p$5];
        const _p$7 = _p$6.confidence;
        _p$2.buf[_p$5] = _p$7;
        _tmp$5 = _p$5 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const cause_confidences = _p$2;
    const gain = _M0FP38404_2d3212griddiagnose8analysis28candidate__information__gain(cause_confidences, 0);
    _M0FP38404_2d3212griddiagnose8analysis11add__action(actions, 1, "collect_discriminating_evidence", targets, new _M0TPB5ArrayGsE([], 0), "Current evidence cannot distinguish the competing physical explanations.", gain, 12 + 4 * (targets.len + 0), targets.len);
  }
  _M0MPC15array5Array8sort__byGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(actions, (left, right) => left.priority !== right.priority ? $compare_int(left.priority, right.priority) : left.decision_value !== right.decision_value ? $compare_float(right.decision_value, left.decision_value) : _M0IPC16string6StringPB7Compare7compare(left.kind, right.kind));
  let bounded;
  if (actions.len > 8) {
    const _bind$10 = actions.len;
    const _bind$11 = 8 > _bind$10 ? _bind$10 : 8;
    bounded = _M0MPC15array9ArrayView9to__ownedGRP38404_2d3212griddiagnose8analysis16InspectionActionE(new _M0TPB9ArrayViewGRP38404_2d3212griddiagnose8analysis16InspectionActionE(actions.buf, 0, _bind$11));
  } else {
    bounded = actions;
  }
  const _bind$10 = bounded.len;
  let _tmp$4 = 0;
  while (true) {
    const index = _tmp$4;
    if (index < _bind$10) {
      const _tmp$5 = index + 1 | 0;
      if (index < 0 || index >= bounded.len) {
        $panic();
      }
      const _tmp$6 = bounded.buf[index].priority;
      if (index < 0 || index >= bounded.len) {
        $panic();
      }
      const _tmp$7 = bounded.buf[index].kind;
      if (index < 0 || index >= bounded.len) {
        $panic();
      }
      const _tmp$8 = bounded.buf[index].target_ids;
      if (index < 0 || index >= bounded.len) {
        $panic();
      }
      const _tmp$9 = bounded.buf[index].target_channel_ids;
      if (index < 0 || index >= bounded.len) {
        $panic();
      }
      const _tmp$10 = bounded.buf[index].rationale;
      if (index < 0 || index >= bounded.len) {
        $panic();
      }
      const _tmp$11 = bounded.buf[index].expected_information_gain;
      if (index < 0 || index >= bounded.len) {
        $panic();
      }
      const _tmp$12 = bounded.buf[index].estimated_minutes;
      if (index < 0 || index >= bounded.len) {
        $panic();
      }
      const _tmp$13 = bounded.buf[index].affected_customer_count;
      if (index < 0 || index >= bounded.len) {
        $panic();
      }
      const _bind$11 = new _M0TP38404_2d3212griddiagnose8analysis16InspectionAction(_tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, bounded.buf[index].decision_value);
      if (index < 0 || index >= bounded.len) {
        $panic();
      }
      bounded.buf[index] = _bind$11;
      _tmp$4 = index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let summary;
  if (bounded.len === 0) {
    summary = "No additional evidence acquisition is required.";
  } else {
    if (0 >= bounded.len) {
      $panic();
    }
    const _tmp$5 = bounded.buf[0].kind;
    if (0 >= bounded.len) {
      $panic();
    }
    summary = `Start with ${_tmp$5} on ${_M0MPC15array5Array4joinGsE(bounded.buf[0].target_ids, _M0FP38404_2d3212griddiagnose8analysis25plan__inspection__actionsN6recordS5957)}.`;
  }
  return new _M0TP38404_2d3212griddiagnose8analysis20DiagnosticActionPlan(bounded, summary);
}
function _M0FP38404_2d3212griddiagnose8analysis13notify__stage(control, stage) {
  const _func = control.on_stage_fn;
  _func(stage);
}
function _M0FP38404_2d3212griddiagnose8analysis20progress__checkpoint(control, on_progress, progress) {
  _M0FP38404_2d3212griddiagnose8analysis13notify__stage(control, progress.phase);
  on_progress(progress);
  return _M0FP38404_2d3212griddiagnose8analysis14should__cancel(control) ? new _M0DTPB6ResultGuRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE3Err(new _M0DTP38404_2d3212griddiagnose8analysis19DiagnosticCancelled9Cancelled(progress.phase)) : new _M0DTPB6ResultGuRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE2Ok(undefined);
}
function _M0FP38404_2d3212griddiagnose8analysis31run__diagnostic__with__progress(input, multi_fault_strategy, profile, weights, control, on_progress) {
  let control$2;
  if (control === undefined) {
    control$2 = _M0MP38404_2d3212griddiagnose8analysis17DiagnosticControl3new(undefined, undefined);
  } else {
    const _Some = control;
    control$2 = _Some;
  }
  let on_progress$2;
  if (on_progress === undefined) {
    on_progress$2 = (_progress) => {
    };
  } else {
    const _Some = on_progress;
    on_progress$2 = _Some;
  }
  const _bind = input.network;
  let total_nodes;
  if (_bind === undefined) {
    total_nodes = 0;
  } else {
    const _Some = _bind;
    const _network = _Some;
    total_nodes = _network.nodes.len;
  }
  const total_observations = input.outage_observations.len;
  const phase_sample_count = input.phase_readings.len;
  const _p = input.voltage_series;
  const _p$2 = _p.len;
  const _p$3 = _p.buf;
  let voltage_sample_count;
  let _tmp = 0;
  let _tmp$2 = 0;
  while (true) {
    const _p$4 = _tmp;
    const _p$5 = _tmp$2;
    if (_p$4 < _p$2) {
      const _p$6 = _p$3[_p$4];
      _tmp = _p$4 + 1 | 0;
      _tmp$2 = _p$5 + _p$6.samples.len | 0;
      continue;
    } else {
      voltage_sample_count = _p$5;
      break;
    }
  }
  const _p$4 = input.telemetry_series;
  const _p$5 = _p$4.len;
  const _p$6 = _p$4.buf;
  let telemetry_sample_count;
  let _tmp$3 = 0;
  let _tmp$4 = 0;
  while (true) {
    const _p$7 = _tmp$3;
    const _p$8 = _tmp$4;
    if (_p$7 < _p$5) {
      const _p$9 = _p$6[_p$7];
      _tmp$3 = _p$7 + 1 | 0;
      _tmp$4 = _p$8 + _p$9.samples.len | 0;
      continue;
    } else {
      telemetry_sample_count = _p$8;
      break;
    }
  }
  const total_samples = (phase_sample_count + voltage_sample_count | 0) + telemetry_sample_count | 0;
  const input_progress = new _M0TP38404_2d3212griddiagnose8analysis18DiagnosticProgress("input", "all", "", 1, 10, 0, total_nodes, 0, total_observations, 0, total_samples, 9);
  const _bind$2 = _M0FP38404_2d3212griddiagnose8analysis20progress__checkpoint(control$2, on_progress$2, input_progress);
  if (_bind$2.$tag === 0) {
    const _Err = _bind$2;
    const _error = _Err._0;
    return new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16DiagnosticReportRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE3Err(_error);
  }
  let strategy;
  if (multi_fault_strategy === undefined) {
    strategy = 0;
  } else {
    const _Some = multi_fault_strategy;
    strategy = _Some;
  }
  let profile$2;
  if (profile === undefined) {
    profile$2 = _M0MP38404_2d3212griddiagnose5model17DiagnosticProfile7defaultN6recordS4592;
  } else {
    const _Some = profile;
    profile$2 = _Some;
  }
  let weights$2;
  if (weights === undefined) {
    weights$2 = _M0MP38404_2d3212griddiagnose8analysis18ArbitrationWeights7defaultN6recordS5749;
  } else {
    const _Some = weights;
    weights$2 = _Some;
  }
  const warnings = new _M0TPB5ArrayGsE([], 0);
  const _bind$3 = input.network;
  let topology;
  if (_bind$3 === undefined) {
    topology = undefined;
  } else {
    const _Some = _bind$3;
    const _network = _Some;
    topology = _M0FP38404_2d3212griddiagnose8analysis16assess__topology(_network, input.unknown_topology_edge_ids);
  }
  const _bind$4 = input.network;
  let _tmp$5;
  if (_bind$4 === undefined) {
    _tmp$5 = "";
  } else {
    const _Some = _bind$4;
    const _network = _Some;
    _tmp$5 = _network.root_id;
  }
  const topology_progress = new _M0TP38404_2d3212griddiagnose8analysis18DiagnosticProgress("topology", "topology", _tmp$5, 2, 10, total_nodes, total_nodes, 0, total_observations, 0, total_samples, 8);
  const _bind$5 = _M0FP38404_2d3212griddiagnose8analysis20progress__checkpoint(control$2, on_progress$2, topology_progress);
  if (_bind$5.$tag === 0) {
    const _Err = _bind$5;
    const _error = _Err._0;
    return new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16DiagnosticReportRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE3Err(_error);
  }
  let outage;
  _L: {
    _L$2: {
      const _bind$6 = input.network;
      if (_bind$6 === undefined) {
        break _L$2;
      } else {
        const _Some = _bind$6;
        const _network = _Some;
        if (input.outage_observations.len > 0) {
          let outcome;
          let _try_err;
          _L$3: {
            _L$4: {
              let _tmp$6;
              if (strategy === 0) {
                const _bind$7 = _M0FP38404_2d3212griddiagnose8analysis23infer__multiple__faults(_network, input.outage_observations, input.analysis_time, _M0FP38404_2d3212griddiagnose8analysis31run__diagnostic__with__progressN6constrS6096, _M0DTPC16option6OptionGdE4None__, control$2, (object_id, processed, _total) => {
                  on_progress$2(new _M0TP38404_2d3212griddiagnose8analysis18DiagnosticProgress("outage", "multi_fault", object_id, 3, 10, total_nodes, total_nodes, processed, total_observations, 0, total_samples, 7));
                });
                if (_bind$7.$tag === 1) {
                  const _ok = _bind$7;
                  _tmp$6 = _ok._0;
                } else {
                  const _err = _bind$7;
                  _try_err = _err._0;
                  break _L$4;
                }
              } else {
                const _bind$7 = _M0FP38404_2d3212griddiagnose8analysis35infer__multiple__faults__set__cover(_network, input.outage_observations, input.analysis_time, _M0FP38404_2d3212griddiagnose8analysis31run__diagnostic__with__progressN6constrS6097, _M0DTPC16option6OptionGdE4None__, control$2, (object_id, processed, _total) => {
                  on_progress$2(new _M0TP38404_2d3212griddiagnose8analysis18DiagnosticProgress("outage", "set_cover", object_id, 3, 10, total_nodes, total_nodes, processed, total_observations, 0, total_samples, 7));
                });
                if (_bind$7.$tag === 1) {
                  const _ok = _bind$7;
                  _tmp$6 = _ok._0;
                } else {
                  const _err = _bind$7;
                  _try_err = _err._0;
                  break _L$4;
                }
              }
              outcome = new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16MultiFaultReportRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_tmp$6);
              break _L$3;
            }
            outcome = new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16MultiFaultReportRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(_try_err);
          }
          if (outcome.$tag === 1) {
            const _Ok = outcome;
            const _value = _Ok._0;
            outage = _value;
          } else {
            const _Err = outcome;
            const _error = _Err._0;
            _M0MPC15array5Array4pushGUiiEE(warnings, `outage diagnosis skipped: ${_M0MP38404_2d3212griddiagnose5model13AnalysisError8describe(_error)}`);
            outage = undefined;
          }
        } else {
          break _L$2;
        }
      }
      break _L;
    }
    outage = undefined;
  }
  let _tmp$6;
  if (outage === undefined) {
    _tmp$6 = "";
  } else {
    const _Some = outage;
    const _report = _Some;
    const _bind$6 = _M0MPC15array5Array3getGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(_report.faults, 0);
    if (_bind$6 === undefined) {
      _tmp$6 = "";
    } else {
      const _Some$2 = _bind$6;
      const _fault = _Some$2;
      _tmp$6 = _fault.candidate.edge_id;
    }
  }
  const outage_progress = new _M0TP38404_2d3212griddiagnose8analysis18DiagnosticProgress("outage", "outage", _tmp$6, 3, 10, total_nodes, total_nodes, total_observations, total_observations, 0, total_samples, 7);
  const _bind$6 = _M0FP38404_2d3212griddiagnose8analysis20progress__checkpoint(control$2, on_progress$2, outage_progress);
  if (_bind$6.$tag === 0) {
    const _Err = _bind$6;
    const _error = _Err._0;
    return new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16DiagnosticReportRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE3Err(_error);
  }
  const phase = _M0FP38404_2d3212griddiagnose8analysis15diagnose__phase(input.phase_readings, _M0DTPC16option6OptionGdE4None__, profile$2, control$2, (item) => {
    on_progress$2(new _M0TP38404_2d3212griddiagnose8analysis18DiagnosticProgress("phase", "phase_snapshot", item.current_object_id, 3, 10, total_nodes, total_nodes, total_observations, total_observations, item.processed_items, total_samples, 7));
  });
  const _bind$7 = _M0MPC15array5Array3getGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(phase.findings, 0);
  let _tmp$7;
  if (_bind$7 === undefined) {
    const _bind$8 = _M0MPC15array5Array3getGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(input.phase_readings, 0);
    if (_bind$8 === undefined) {
      _tmp$7 = "";
    } else {
      const _Some = _bind$8;
      const _reading = _Some;
      _tmp$7 = _reading.node_id;
    }
  } else {
    const _Some = _bind$7;
    const _finding = _Some;
    _tmp$7 = _finding.node_id;
  }
  const phase_progress = new _M0TP38404_2d3212griddiagnose8analysis18DiagnosticProgress("phase", "phase", _tmp$7, 4, 10, total_nodes, total_nodes, total_observations, total_observations, phase_sample_count, total_samples, 6);
  const _bind$8 = _M0FP38404_2d3212griddiagnose8analysis20progress__checkpoint(control$2, on_progress$2, phase_progress);
  if (_bind$8.$tag === 0) {
    const _Err = _bind$8;
    const _error = _Err._0;
    return new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16DiagnosticReportRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE3Err(_error);
  }
  const power_quality = _M0FP38404_2d3212griddiagnose8analysis24diagnose__power__quality(input.voltage_series, _M0DTPC16option6OptionGdE4None__, profile$2, control$2, (item) => {
    on_progress$2(new _M0TP38404_2d3212griddiagnose8analysis18DiagnosticProgress("power_quality", "voltage_series", item.current_object_id, 4, 10, total_nodes, total_nodes, total_observations, total_observations, phase_sample_count + item.processed_items | 0, total_samples, 6));
  });
  const _bind$9 = _M0MPC15array5Array3getGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(power_quality.events, 0);
  let _tmp$8;
  if (_bind$9 === undefined) {
    const _bind$10 = _M0MPC15array5Array3getGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(input.voltage_series, 0);
    if (_bind$10 === undefined) {
      _tmp$8 = "";
    } else {
      const _Some = _bind$10;
      const _series = _Some;
      _tmp$8 = _series.source_id;
    }
  } else {
    const _Some = _bind$9;
    const _event = _Some;
    _tmp$8 = _event.source_id;
  }
  const power_quality_progress = new _M0TP38404_2d3212griddiagnose8analysis18DiagnosticProgress("power_quality", "power_quality", _tmp$8, 5, 10, total_nodes, total_nodes, total_observations, total_observations, phase_sample_count + voltage_sample_count | 0, total_samples, 5);
  const _bind$10 = _M0FP38404_2d3212griddiagnose8analysis20progress__checkpoint(control$2, on_progress$2, power_quality_progress);
  if (_bind$10.$tag === 0) {
    const _Err = _bind$10;
    const _error = _Err._0;
    return new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16DiagnosticReportRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE3Err(_error);
  }
  const telemetry = _M0FP38404_2d3212griddiagnose8analysis19diagnose__telemetry(input.telemetry_series, input.topology_links, input.analysis_time, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, profile$2, control$2, (item) => {
    const telemetry_done = item.processed_items > telemetry_sample_count ? telemetry_sample_count : item.processed_items;
    on_progress$2(new _M0TP38404_2d3212griddiagnose8analysis18DiagnosticProgress("telemetry", "telemetry_integrity", item.current_object_id, 5, 10, total_nodes, total_nodes, total_observations, total_observations, (phase_sample_count + voltage_sample_count | 0) + telemetry_done | 0, total_samples, 5));
  });
  const _bind$11 = _M0MPC15array5Array3getGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(telemetry.findings, 0);
  let _tmp$9;
  if (_bind$11 === undefined) {
    const _bind$12 = _M0MPC15array5Array3getGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(input.telemetry_series, 0);
    if (_bind$12 === undefined) {
      const _bind$13 = _M0MPC15array5Array3getGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(input.topology_links, 0);
      if (_bind$13 === undefined) {
        _tmp$9 = "";
      } else {
        const _Some = _bind$13;
        const _link = _Some;
        _tmp$9 = _link.node_id;
      }
    } else {
      const _Some = _bind$12;
      const _series = _Some;
      _tmp$9 = _series.node_id;
    }
  } else {
    const _Some = _bind$11;
    const _finding = _Some;
    _tmp$9 = _finding.node_id;
  }
  const telemetry_progress = new _M0TP38404_2d3212griddiagnose8analysis18DiagnosticProgress("telemetry", "telemetry", _tmp$9, 6, 10, total_nodes, total_nodes, total_observations, total_observations, total_samples, total_samples, 4);
  const _bind$12 = _M0FP38404_2d3212griddiagnose8analysis20progress__checkpoint(control$2, on_progress$2, telemetry_progress);
  if (_bind$12.$tag === 0) {
    const _Err = _bind$12;
    const _error = _Err._0;
    return new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16DiagnosticReportRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE3Err(_error);
  }
  const arbitration = _M0FP38404_2d3212griddiagnose8analysis17arbitrate__causes(topology, outage, phase, power_quality, telemetry, input.phase_readings, input.voltage_series, weights$2);
  const _bind$13 = _M0MPC15array5Array3getGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(arbitration.causes, 0);
  let _tmp$10;
  if (_bind$13 === undefined) {
    _tmp$10 = "";
  } else {
    const _Some = _bind$13;
    const _cause = _Some;
    const _bind$14 = _M0MPC15array5Array3getGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(_cause.subject_ids, 0);
    if (_bind$14 === undefined) {
      _tmp$10 = "";
    } else {
      const _Some$2 = _bind$14;
      _tmp$10 = _Some$2;
    }
  }
  const arbitration_progress = new _M0TP38404_2d3212griddiagnose8analysis18DiagnosticProgress("arbitration", "joint_arbitration", _tmp$10, 7, 10, total_nodes, total_nodes, total_observations, total_observations, total_samples, total_samples, 3);
  const _bind$14 = _M0FP38404_2d3212griddiagnose8analysis20progress__checkpoint(control$2, on_progress$2, arbitration_progress);
  if (_bind$14.$tag === 0) {
    const _Err = _bind$14;
    const _error = _Err._0;
    return new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16DiagnosticReportRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE3Err(_error);
  }
  const _bind$15 = phase.warnings;
  const _bind$16 = _bind$15.len;
  const _bind$17 = _bind$15.buf;
  let _tmp$11 = 0;
  while (true) {
    const _ = _tmp$11;
    if (_ < _bind$16) {
      const warning = _bind$17[_];
      _M0MPC15array5Array4pushGUiiEE(warnings, warning);
      _tmp$11 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$18 = power_quality.warnings;
  const _bind$19 = _bind$18.len;
  const _bind$20 = _bind$18.buf;
  let _tmp$12 = 0;
  while (true) {
    const _ = _tmp$12;
    if (_ < _bind$19) {
      const warning = _bind$20[_];
      _M0MPC15array5Array4pushGUiiEE(warnings, warning);
      _tmp$12 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$21 = telemetry.warnings;
  const _bind$22 = _bind$21.len;
  const _bind$23 = _bind$21.buf;
  let _tmp$13 = 0;
  while (true) {
    const _ = _tmp$13;
    if (_ < _bind$22) {
      const warning = _bind$23[_];
      _M0MPC15array5Array4pushGUiiEE(warnings, warning);
      _tmp$13 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const critical_count = (_M0FP38404_2d3212griddiagnose8analysis25severity__count__findings(phase.findings, 1) + _M0FP38404_2d3212griddiagnose8analysis26severity__count__telemetry(telemetry.findings, 1) | 0) + _M0FP38404_2d3212griddiagnose8analysis31severity__count__power__quality(power_quality.events, 1) | 0;
  const warning_count = (_M0FP38404_2d3212griddiagnose8analysis25severity__count__findings(phase.findings, 0) + _M0FP38404_2d3212griddiagnose8analysis26severity__count__telemetry(telemetry.findings, 0) | 0) + _M0FP38404_2d3212griddiagnose8analysis31severity__count__power__quality(power_quality.events, 0) | 0;
  let critical_count$2;
  if (outage === undefined) {
    critical_count$2 = critical_count;
  } else {
    const _Some = outage;
    const _value = _Some;
    critical_count$2 = critical_count + _value.faults.len | 0;
  }
  let critical_count$3;
  _L$2: {
    _L$3: {
      if (topology === undefined) {
        break _L$3;
      } else {
        const _Some = topology;
        const _value = _Some;
        if (_value.status === "disconnected" || _value.status === "empty") {
          critical_count$3 = critical_count$2 + 1 | 0;
        } else {
          break _L$3;
        }
      }
      break _L$2;
    }
    critical_count$3 = critical_count$2;
  }
  let warning_count$2;
  _L$3: {
    _L$4: {
      if (topology === undefined) {
        break _L$4;
      } else {
        const _Some = topology;
        const _value = _Some;
        if (_value.status === "partial" || _value.status === "weakly_meshed") {
          warning_count$2 = warning_count + 1 | 0;
        } else {
          break _L$4;
        }
      }
      break _L$3;
    }
    warning_count$2 = warning_count;
  }
  const action_plan = _M0FP38404_2d3212griddiagnose8analysis25plan__inspection__actions(topology, outage, phase, power_quality, telemetry, input.phase_readings, arbitration);
  const _bind$24 = _M0MPC15array5Array3getGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(action_plan.actions, 0);
  let _tmp$14;
  if (_bind$24 === undefined) {
    _tmp$14 = "";
  } else {
    const _Some = _bind$24;
    const _action = _Some;
    const _bind$25 = _M0MPC15array5Array3getGRP38404_2d3212griddiagnose8analysis12PhaseReadingE(_action.target_ids, 0);
    if (_bind$25 === undefined) {
      _tmp$14 = "";
    } else {
      const _Some$2 = _bind$25;
      _tmp$14 = _Some$2;
    }
  }
  const action_progress = new _M0TP38404_2d3212griddiagnose8analysis18DiagnosticProgress("action_plan", "action_optimization", _tmp$14, 8, 10, total_nodes, total_nodes, total_observations, total_observations, total_samples, total_samples, 2);
  const _bind$25 = _M0FP38404_2d3212griddiagnose8analysis20progress__checkpoint(control$2, on_progress$2, action_progress);
  if (_bind$25.$tag === 0) {
    const _Err = _bind$25;
    const _error = _Err._0;
    return new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16DiagnosticReportRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE3Err(_error);
  }
  const input_sha256 = _M0FP38404_2d3212griddiagnose8analysis11sha256__hex(_M0FP38404_2d3212griddiagnose8analysis36diagnostic__input__fingerprint__text(input));
  const config_text = `contract=griddiagnose.diagnosis.v2;schema=griddiagnose.input.v1;engine=${_M0FP38404_2d3212griddiagnose8analysis15engine__version};strategy=${_M0MP38404_2d3212griddiagnose8analysis18MultiFaultStrategy10to__string(strategy)};input_limit=${_M0MPC13int3Int18to__string_2einner(2097152, 10)};profile=${_M0MP38404_2d3212griddiagnose5model17DiagnosticProfile17fingerprint__text(profile$2)};weights=${String(weights$2.supply_scale)},${String(weights$2.measurement_scale)},${String(weights$2.topology_scale)},${String(weights$2.model_scale)}`;
  const config_sha256 = _M0FP38404_2d3212griddiagnose8analysis11sha256__hex(config_text);
  const profile_sha256 = _M0FP38404_2d3212griddiagnose8analysis11sha256__hex(_M0MP38404_2d3212griddiagnose5model17DiagnosticProfile17fingerprint__text(profile$2));
  const weights_sha256 = _M0FP38404_2d3212griddiagnose8analysis11sha256__hex(`${String(weights$2.supply_scale)},${String(weights$2.measurement_scale)},${String(weights$2.topology_scale)},${String(weights$2.model_scale)}`);
  const provenance_progress = new _M0TP38404_2d3212griddiagnose8analysis18DiagnosticProgress("provenance", "provenance", `gd-${_M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(input_sha256, 0, _M0FP38404_2d3212griddiagnose8analysis31run__diagnostic__with__progressN6constrS6098))}`, 9, 10, total_nodes, total_nodes, total_observations, total_observations, total_samples, total_samples, 1);
  const _bind$26 = _M0FP38404_2d3212griddiagnose8analysis20progress__checkpoint(control$2, on_progress$2, provenance_progress);
  if (_bind$26.$tag === 0) {
    const _Err = _bind$26;
    const _error = _Err._0;
    return new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16DiagnosticReportRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE3Err(_error);
  }
  const completed_progress = new _M0TP38404_2d3212griddiagnose8analysis18DiagnosticProgress("analysis_complete", "all", "", 10, 10, total_nodes, total_nodes, total_observations, total_observations, total_samples, total_samples, 0);
  const _bind$27 = _M0FP38404_2d3212griddiagnose8analysis20progress__checkpoint(control$2, on_progress$2, completed_progress);
  if (_bind$27.$tag === 0) {
    const _Err = _bind$27;
    const _error = _Err._0;
    return new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16DiagnosticReportRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE3Err(_error);
  }
  const _bind$28 = input.analysis_time;
  const _bind$29 = new _M0TP38404_2d3212griddiagnose8analysis20DiagnosticProvenance("griddiagnose.diagnosis.v2", "griddiagnose.input.v1", _M0FP38404_2d3212griddiagnose8analysis15engine__version, strategy, 2097152, input_sha256, config_sha256, profile$2.version, profile_sha256, weights_sha256, `gd-${_M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(input_sha256, 0, _M0FP38404_2d3212griddiagnose8analysis31run__diagnostic__with__progressN6constrS6099))}`);
  return new _M0DTPB6ResultGRP38404_2d3212griddiagnose8analysis16DiagnosticReportRP38404_2d3212griddiagnose8analysis19DiagnosticCancelledE2Ok(new _M0TP38404_2d3212griddiagnose8analysis16DiagnosticReport(_M0FP38404_2d3212griddiagnose8analysis15engine__version, _bind$28, topology, outage, phase, power_quality, telemetry, arbitration, warnings, critical_count$3, warning_count$2, _bind$29, action_plan));
}
function _M0FP38404_2d3212griddiagnose8analysis30run__diagnostic__with__control(input, multi_fault_strategy, profile, weights, control) {
  let strategy;
  if (multi_fault_strategy === undefined) {
    strategy = 0;
  } else {
    const _Some = multi_fault_strategy;
    strategy = _Some;
  }
  let profile$2;
  if (profile === undefined) {
    profile$2 = _M0MP38404_2d3212griddiagnose5model17DiagnosticProfile7defaultN6recordS4592;
  } else {
    const _Some = profile;
    profile$2 = _Some;
  }
  let weights$2;
  if (weights === undefined) {
    weights$2 = _M0MP38404_2d3212griddiagnose8analysis18ArbitrationWeights7defaultN6recordS5749;
  } else {
    const _Some = weights;
    weights$2 = _Some;
  }
  let control$2;
  if (control === undefined) {
    control$2 = _M0MP38404_2d3212griddiagnose8analysis17DiagnosticControl3new(undefined, undefined);
  } else {
    const _Some = control;
    control$2 = _Some;
  }
  return _M0FP38404_2d3212griddiagnose8analysis31run__diagnostic__with__progress(input, strategy, profile$2, weights$2, control$2, (_progress) => {
  });
}
function _M0FP38404_2d3212griddiagnose8analysis15run__diagnostic(input, multi_fault_strategy, profile, weights) {
  let strategy;
  if (multi_fault_strategy === undefined) {
    strategy = 0;
  } else {
    const _Some = multi_fault_strategy;
    strategy = _Some;
  }
  let profile$2;
  if (profile === undefined) {
    profile$2 = _M0MP38404_2d3212griddiagnose5model17DiagnosticProfile7defaultN6recordS4592;
  } else {
    const _Some = profile;
    profile$2 = _Some;
  }
  let weights$2;
  if (weights === undefined) {
    weights$2 = _M0MP38404_2d3212griddiagnose8analysis18ArbitrationWeights7defaultN6recordS5749;
  } else {
    const _Some = weights;
    weights$2 = _Some;
  }
  const _bind = _M0FP38404_2d3212griddiagnose8analysis30run__diagnostic__with__control(input, strategy, profile$2, weights$2, undefined);
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    return _Ok._0;
  } else {
    return $panic("the default diagnostic control cannot cancel");
  }
}
function _M0FP38404_2d3212griddiagnose2io10object__of(value) {
  if (value.$tag === 6) {
    const _Object = value;
    const _object = _Object._0;
    return new _M0DTPC16result6ResultGRPB3MapGsRPC14json4JsonERP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_object);
  } else {
    return new _M0DTPC16result6ResultGRPB3MapGsRPC14json4JsonERP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput("expected a JSON object"));
  }
}
function _M0FP38404_2d3212griddiagnose2io14ensure__fields(object, allowed, context) {
  const _it = _M0MPB3Map4keysGsRPC14json4JsonE(object);
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsRP38404_2d3212griddiagnose8analysis12PhaseReadingEE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _key = _Some;
      if (!_M0MPC15array5Array8containsGsE(allowed, _key)) {
        return new _M0DTPC16result6ResultGuRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput(`unknown field '${context}.${_key}'`));
      }
      continue;
    }
  }
  return new _M0DTPC16result6ResultGuRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(undefined);
}
function _M0FP38404_2d3212griddiagnose2io9array__of(value) {
  if (value.$tag === 5) {
    const _Array = value;
    const _array = _Array._0;
    return new _M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_array);
  } else {
    return new _M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput("expected a JSON array"));
  }
}
function _M0FP38404_2d3212griddiagnose2io14bounded__array(value, limit, field) {
  const _bind = _M0FP38404_2d3212griddiagnose2io9array__of(value);
  let values;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    values = _ok._0;
  } else {
    return _bind;
  }
  if (values.len > limit) {
    return new _M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput(`field '${field}' exceeds its item limit`));
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(values);
}
function _M0FP38404_2d3212griddiagnose2io10string__of(value) {
  if (value.$tag === 4) {
    const _String = value;
    const _value = _String._0;
    if (_value.length > 512) {
      return new _M0DTPC16result6ResultGsRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput("JSON string exceeds its limit"));
    }
    return new _M0DTPC16result6ResultGsRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_value);
  } else {
    return new _M0DTPC16result6ResultGsRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput("expected a JSON string"));
  }
}
function _M0FP38404_2d3212griddiagnose2io10number__of(value) {
  if (value.$tag === 3) {
    const _Number = value;
    const _value = _Number._0;
    if (_value - _value !== 0) {
      return new _M0DTPC16result6ResultGdRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput("expected a finite JSON number"));
    }
    return new _M0DTPC16result6ResultGdRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_value);
  } else {
    return new _M0DTPC16result6ResultGdRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput("expected a JSON number"));
  }
}
function _M0FP38404_2d3212griddiagnose2io25non__negative__number__of(value) {
  const _bind = _M0FP38404_2d3212griddiagnose2io10number__of(value);
  let number;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    number = _ok._0;
  } else {
    return _bind;
  }
  if (number < 0) {
    return new _M0DTPC16result6ResultGdRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput("expected a non-negative JSON number"));
  }
  return new _M0DTPC16result6ResultGdRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(number);
}
function _M0FP38404_2d3212griddiagnose2io20positive__number__of(value) {
  const _bind = _M0FP38404_2d3212griddiagnose2io10number__of(value);
  let number;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    number = _ok._0;
  } else {
    return _bind;
  }
  if (number <= 0) {
    return new _M0DTPC16result6ResultGdRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput("expected a positive JSON number"));
  }
  return new _M0DTPC16result6ResultGdRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(number);
}
function _M0FP38404_2d3212griddiagnose2io19require__identifier(value, context) {
  if (value === "" || value.length > 512) {
    return new _M0DTPC16result6ResultGuRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput(`${context} must be a non-empty bounded string`));
  } else {
    return new _M0DTPC16result6ResultGuRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(undefined);
  }
}
function _M0FP38404_2d3212griddiagnose2io8required(object, key) {
  const _bind = _M0MPB3Map3getGsRPC14json4JsonE(object, key);
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput(`missing field '${key}'`));
  } else {
    const _Some = _bind;
    const _value = _Some;
    return new _M0DTPC16result6ResultGRPC14json4JsonRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_value);
  }
}
function _M0FP38404_2d3212griddiagnose2io16required__string(object, key) {
  const _bind = _M0FP38404_2d3212griddiagnose2io8required(object, key);
  let _tmp;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _tmp = _ok._0;
  } else {
    return _bind;
  }
  return _M0FP38404_2d3212griddiagnose2io10string__of(_tmp);
}
function _M0FP38404_2d3212griddiagnose2io16optional__string(object, key) {
  const _bind = _M0MPB3Map3getGsRPC14json4JsonE(object, key);
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGOsRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(undefined);
  } else {
    const _Some = _bind;
    const _value = _Some;
    const _bind$2 = _M0FP38404_2d3212griddiagnose2io10string__of(_value);
    let _tmp;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _tmp = _ok._0;
    } else {
      return _bind$2;
    }
    return new _M0DTPC16result6ResultGOsRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_tmp);
  }
}
function _M0FP38404_2d3212griddiagnose2io16required__number(object, key) {
  const _bind = _M0FP38404_2d3212griddiagnose2io8required(object, key);
  let _tmp;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _tmp = _ok._0;
  } else {
    return _bind;
  }
  return _M0FP38404_2d3212griddiagnose2io10number__of(_tmp);
}
function _M0FP38404_2d3212griddiagnose2io31required__non__negative__number(object, key) {
  const _bind = _M0FP38404_2d3212griddiagnose2io8required(object, key);
  let _tmp;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _tmp = _ok._0;
  } else {
    return _bind;
  }
  return _M0FP38404_2d3212griddiagnose2io25non__negative__number__of(_tmp);
}
function _M0FP38404_2d3212griddiagnose2io16optional__number(object, key, default$$) {
  const _bind = _M0MPB3Map3getGsRPC14json4JsonE(object, key);
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGdRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(default$$);
  } else {
    const _Some = _bind;
    const _value = _Some;
    return _M0FP38404_2d3212griddiagnose2io10number__of(_value);
  }
}
function _M0FP38404_2d3212griddiagnose2io23optional__number__value(object, key) {
  const _bind = _M0MPB3Map3getGsRPC14json4JsonE(object, key);
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGOdRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_M0DTPC16option6OptionGdE4None__);
  } else {
    const _Some = _bind;
    const _value = _Some;
    const _bind$2 = _M0FP38404_2d3212griddiagnose2io10number__of(_value);
    let _tmp;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _tmp = _ok._0;
    } else {
      return _bind$2;
    }
    return new _M0DTPC16result6ResultGOdRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(new _M0DTPC16option6OptionGdE4Some(_tmp));
  }
}
function _M0FP38404_2d3212griddiagnose2io17parse__node__kind(value) {
  switch (value) {
    case "source": {
      return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model8NodeKindRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(0);
    }
    case "junction": {
      return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model8NodeKindRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(1);
    }
    case "meter": {
      return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model8NodeKindRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(2);
    }
    default: {
      return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model8NodeKindRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput(`unknown node kind '${value}'`));
    }
  }
}
function _M0FP38404_2d3212griddiagnose2io11parse__node(value) {
  const _bind = _M0FP38404_2d3212griddiagnose2io10object__of(value);
  let object;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    object = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0FP38404_2d3212griddiagnose2io14ensure__fields(object, new _M0TPB5ArrayGsE(["id", "kind", "label", "asset_id", "longitude", "latitude"], 6), "network.nodes[]");
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = _M0FP38404_2d3212griddiagnose2io16required__string(object, "id");
  let id;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    id = _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP38404_2d3212griddiagnose2io19require__identifier(id, "node id");
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP38404_2d3212griddiagnose2io16required__string(object, "kind");
  let _tmp;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP38404_2d3212griddiagnose2io17parse__node__kind(_tmp);
  let kind;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    kind = _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$7 = _M0FP38404_2d3212griddiagnose2io16optional__string(object, "label");
  let label;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    label = _ok._0;
  } else {
    return _bind$7;
  }
  const _bind$8 = _M0FP38404_2d3212griddiagnose2io16optional__string(object, "asset_id");
  let asset_id;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    asset_id = _ok._0;
  } else {
    return _bind$8;
  }
  const _bind$9 = _M0FP38404_2d3212griddiagnose2io23optional__number__value(object, "longitude");
  let longitude;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    longitude = _ok._0;
  } else {
    return _bind$9;
  }
  const _bind$10 = _M0FP38404_2d3212griddiagnose2io23optional__number__value(object, "latitude");
  let latitude;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    latitude = _ok._0;
  } else {
    return _bind$10;
  }
  _L: {
    if (longitude.$tag === 1) {
      const _Some = longitude;
      const _lon = _Some._0;
      if (latitude.$tag === 1) {
        const _Some$2 = latitude;
        const _lat = _Some$2._0;
        if (_lon >= -180 && (_lon <= 180 && (_lat >= -90 && _lat <= 90))) {
          return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model4NodeRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_M0MP38404_2d3212griddiagnose5model4Node3new(id, kind, label, asset_id, new _M0DTPC16option6OptionGdE4Some(_lon), new _M0DTPC16option6OptionGdE4Some(_lat)));
        } else {
          break _L;
        }
      } else {
        break _L;
      }
    } else {
      if (latitude.$tag === 0) {
        return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model4NodeRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_M0MP38404_2d3212griddiagnose5model4Node3new(id, kind, label, asset_id, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__));
      } else {
        break _L;
      }
    }
  }
  return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model4NodeRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput(`node '${id}' requires paired finite longitude/latitude in range`));
}
function _M0FP38404_2d3212griddiagnose2io11parse__edge(value) {
  const _bind = _M0FP38404_2d3212griddiagnose2io10object__of(value);
  let object;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    object = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0FP38404_2d3212griddiagnose2io14ensure__fields(object, new _M0TPB5ArrayGsE(["id", "from", "to", "section", "asset_id", "cable_id", "cabinet_id"], 7), "network.edges[]");
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = _M0FP38404_2d3212griddiagnose2io16required__string(object, "id");
  let id;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    id = _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP38404_2d3212griddiagnose2io19require__identifier(id, "edge id");
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP38404_2d3212griddiagnose2io16required__string(object, "from");
  let from_id;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    from_id = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP38404_2d3212griddiagnose2io16required__string(object, "to");
  let to_id;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    to_id = _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$7 = _M0FP38404_2d3212griddiagnose2io19require__identifier(from_id, "edge source");
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _bind$8 = _M0FP38404_2d3212griddiagnose2io19require__identifier(to_id, "edge target");
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  const _bind$9 = _M0FP38404_2d3212griddiagnose2io16optional__string(object, "section");
  let section;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    section = _ok._0;
  } else {
    return _bind$9;
  }
  const _bind$10 = _M0FP38404_2d3212griddiagnose2io16optional__string(object, "asset_id");
  let asset_id;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    asset_id = _ok._0;
  } else {
    return _bind$10;
  }
  const _bind$11 = _M0FP38404_2d3212griddiagnose2io16optional__string(object, "cable_id");
  let cable_id;
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    cable_id = _ok._0;
  } else {
    return _bind$11;
  }
  const _bind$12 = _M0FP38404_2d3212griddiagnose2io16optional__string(object, "cabinet_id");
  let cabinet_id;
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    cabinet_id = _ok._0;
  } else {
    return _bind$12;
  }
  if (section === undefined) {
    return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model4EdgeRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_M0MP38404_2d3212griddiagnose5model4Edge3new(id, from_id, to_id, undefined, asset_id, cable_id, cabinet_id));
  } else {
    const _Some = section;
    const _value = _Some;
    return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model4EdgeRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_M0MP38404_2d3212griddiagnose5model4Edge3new(id, from_id, to_id, _value, asset_id, cable_id, cabinet_id));
  }
}
function _M0FP38404_2d3212griddiagnose2io19parse__power__state(value) {
  _L: {
    _L$2: {
      _L$3: {
        switch (value) {
          case "energized": {
            break _L$3;
          }
          case "powered": {
            break _L$3;
          }
          case "on": {
            break _L$3;
          }
          case "outage": {
            break _L$2;
          }
          case "off": {
            break _L$2;
          }
          case "lost": {
            break _L$2;
          }
          case "unknown": {
            break _L;
          }
          case "blind": {
            break _L;
          }
          default: {
            return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model10PowerStateRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput(`unknown observation state '${value}'`));
          }
        }
      }
      return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model10PowerStateRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(0);
    }
    return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model10PowerStateRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(1);
  }
  return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model10PowerStateRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(2);
}
function _M0FP38404_2d3212griddiagnose2io18parse__observation(value, analysis_time) {
  const _bind = _M0FP38404_2d3212griddiagnose2io10object__of(value);
  let object;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    object = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0FP38404_2d3212griddiagnose2io14ensure__fields(object, new _M0TPB5ArrayGsE(["node_id", "state", "confidence", "observed_at"], 4), "observations[]");
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = _M0FP38404_2d3212griddiagnose2io16required__string(object, "node_id");
  let node_id;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    node_id = _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP38404_2d3212griddiagnose2io19require__identifier(node_id, "observation node id");
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP38404_2d3212griddiagnose2io16required__string(object, "state");
  let _tmp;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP38404_2d3212griddiagnose2io19parse__power__state(_tmp);
  let state;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    state = _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$7 = _M0FP38404_2d3212griddiagnose2io16optional__number(object, "confidence", 1);
  let confidence;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    confidence = _ok._0;
  } else {
    return _bind$7;
  }
  if (confidence < 0 || confidence > 1) {
    return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model11ObservationRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput("observation confidence must be between 0 and 1"));
  }
  const _bind$8 = _M0FP38404_2d3212griddiagnose2io16optional__number(object, "observed_at", analysis_time);
  let observed_at;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    observed_at = _ok._0;
  } else {
    return _bind$8;
  }
  return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model11ObservationRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_M0MP38404_2d3212griddiagnose5model11Observation3new(node_id, state, confidence, observed_at));
}
function _M0FP38404_2d3212griddiagnose2io14parse__network(value) {
  const _bind = _M0FP38404_2d3212griddiagnose2io10object__of(value);
  let object;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    object = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0FP38404_2d3212griddiagnose2io14ensure__fields(object, new _M0TPB5ArrayGsE(["root", "nodes", "edges"], 3), "network");
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = _M0FP38404_2d3212griddiagnose2io16required__string(object, "root");
  let root_id;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    root_id = _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP38404_2d3212griddiagnose2io19require__identifier(root_id, "network root");
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP38404_2d3212griddiagnose2io8required(object, "nodes");
  let _tmp;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP38404_2d3212griddiagnose2io14bounded__array(_tmp, 10000, "network.nodes");
  let node_values;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    node_values = _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$7 = _M0FP38404_2d3212griddiagnose2io8required(object, "edges");
  let _tmp$2;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$2 = _ok._0;
  } else {
    return _bind$7;
  }
  const _bind$8 = _M0FP38404_2d3212griddiagnose2io14bounded__array(_tmp$2, 20000, "network.edges");
  let edge_values;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    edge_values = _ok._0;
  } else {
    return _bind$8;
  }
  const nodes = new _M0TPB5ArrayGRP38404_2d3212griddiagnose5model4NodeE([], 0);
  const _bind$9 = node_values.len;
  const _bind$10 = node_values.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$9) {
      const node_value = _bind$10[_];
      const _bind$11 = _M0FP38404_2d3212griddiagnose2io11parse__node(node_value);
      let _tmp$4;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$4 = _ok._0;
      } else {
        return _bind$11;
      }
      _M0MPC15array5Array4pushGUiiEE(nodes, _tmp$4);
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const edges = new _M0TPB5ArrayGRP38404_2d3212griddiagnose5model4EdgeE([], 0);
  const _bind$11 = edge_values.len;
  const _bind$12 = edge_values.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$11) {
      const edge_value = _bind$12[_];
      const _bind$13 = _M0FP38404_2d3212griddiagnose2io11parse__edge(edge_value);
      let _tmp$5;
      if (_bind$13.$tag === 1) {
        const _ok = _bind$13;
        _tmp$5 = _ok._0;
      } else {
        return _bind$13;
      }
      _M0MPC15array5Array4pushGUiiEE(edges, _tmp$5);
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose5model7NetworkRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_M0MP38404_2d3212griddiagnose5model7Network3new(root_id, nodes, edges));
}
function _M0FP38404_2d3212griddiagnose2io13strings__json(values) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(values.len);
  const _p$2 = values.len;
  const _p$3 = values.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = new _M0DTPC14json4Json6String(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$4 = _p;
  return new _M0DTPC14json4Json5Array(_p$4);
}
function _M0FP38404_2d3212griddiagnose2io10node__json(node) {
  const _p = node.id;
  const _tmp = { _0: "id", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = node.label;
  const _tmp$2 = { _0: "label", _1: new _M0DTPC14json4Json6String(_p$2) };
  const _p$3 = _M0MP38404_2d3212griddiagnose5model8NodeKind10to__string(node.kind);
  const _tmp$3 = { _0: "kind", _1: new _M0DTPC14json4Json6String(_p$3) };
  const _p$4 = node.asset_id;
  const _bind = [_tmp, _tmp$2, _tmp$3, { _0: "asset_id", _1: new _M0DTPC14json4Json6String(_p$4) }];
  const object = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 4), undefined);
  const _bind$2 = node.longitude;
  const _bind$3 = node.latitude;
  if (_bind$2.$tag === 1) {
    const _Some = _bind$2;
    const _longitude = _Some._0;
    if (_bind$3.$tag === 1) {
      const _Some$2 = _bind$3;
      const _latitude = _Some$2._0;
      const _p$5 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(object, "longitude", new _M0DTPC14json4Json6Number(_longitude, _p$5));
      const _p$6 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(object, "latitude", new _M0DTPC14json4Json6Number(_latitude, _p$6));
    }
  }
  return new _M0DTPC14json4Json6Object(object);
}
function _M0FP38404_2d3212griddiagnose2io10edge__json(edge) {
  const _p = edge.id;
  const _tmp = { _0: "id", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = edge.from_id;
  const _tmp$2 = { _0: "from", _1: new _M0DTPC14json4Json6String(_p$2) };
  const _p$3 = edge.to_id;
  const _tmp$3 = { _0: "to", _1: new _M0DTPC14json4Json6String(_p$3) };
  const _p$4 = edge.section;
  const _tmp$4 = { _0: "section", _1: new _M0DTPC14json4Json6String(_p$4) };
  const _p$5 = edge.asset_id;
  const _tmp$5 = { _0: "asset_id", _1: new _M0DTPC14json4Json6String(_p$5) };
  const _p$6 = edge.cable_id;
  const _tmp$6 = { _0: "cable_id", _1: new _M0DTPC14json4Json6String(_p$6) };
  const _p$7 = edge.cabinet_id;
  const _bind = [_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, { _0: "cabinet_id", _1: new _M0DTPC14json4Json6String(_p$7) }];
  const _p$8 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 7), undefined);
  return new _M0DTPC14json4Json6Object(_p$8);
}
function _M0FP38404_2d3212griddiagnose2io17observation__json(observation) {
  const _p = observation.node_id;
  const _tmp = { _0: "node_id", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = _M0MP38404_2d3212griddiagnose5model10PowerState10to__string(observation.state);
  const _tmp$2 = { _0: "state", _1: new _M0DTPC14json4Json6String(_p$2) };
  const _p$3 = observation.confidence;
  const _p$4 = undefined;
  const _tmp$3 = { _0: "confidence", _1: new _M0DTPC14json4Json6Number(_p$3, _p$4) };
  const _p$5 = observation.observed_at;
  const _p$6 = undefined;
  const _bind = [_tmp, _tmp$2, _tmp$3, { _0: "observed_at", _1: new _M0DTPC14json4Json6Number(_p$5, _p$6) }];
  const _p$7 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 4), undefined);
  return new _M0DTPC14json4Json6Object(_p$7);
}
function _M0FP38404_2d3212griddiagnose2io17network__to__json(network) {
  const _p = network.root_id;
  const _tmp = { _0: "root", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = network.nodes;
  const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p$2.len);
  const _p$4 = _p$2.len;
  const _p$5 = _p$2.buf;
  let _tmp$2 = 0;
  while (true) {
    const _p$6 = _tmp$2;
    if (_p$6 < _p$4) {
      const _p$7 = _p$5[_p$6];
      const _p$8 = _M0FP38404_2d3212griddiagnose2io10node__json(_p$7);
      _p$3.buf[_p$6] = _p$8;
      _tmp$2 = _p$6 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$6 = _p$3;
  const _tmp$3 = { _0: "nodes", _1: new _M0DTPC14json4Json5Array(_p$6) };
  const _p$7 = network.edges;
  const _p$8 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p$7.len);
  const _p$9 = _p$7.len;
  const _p$10 = _p$7.buf;
  let _tmp$4 = 0;
  while (true) {
    const _p$11 = _tmp$4;
    if (_p$11 < _p$9) {
      const _p$12 = _p$10[_p$11];
      const _p$13 = _M0FP38404_2d3212griddiagnose2io10edge__json(_p$12);
      _p$8.buf[_p$11] = _p$13;
      _tmp$4 = _p$11 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$11 = _p$8;
  const _bind = [_tmp, _tmp$3, { _0: "edges", _1: new _M0DTPC14json4Json5Array(_p$11) }];
  const _p$12 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 3), undefined);
  return new _M0DTPC14json4Json6Object(_p$12);
}
function _M0FP38404_2d3212griddiagnose2io22observations__to__json(observations) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(observations.len);
  const _p$2 = observations.len;
  const _p$3 = observations.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0FP38404_2d3212griddiagnose2io17observation__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$4 = _p;
  return new _M0DTPC14json4Json5Array(_p$4);
}
function _M0FP38404_2d3212griddiagnose2io15candidate__json(candidate) {
  const _p = candidate.edge_id;
  const _tmp = { _0: "edge_id", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = candidate.fault_node_id;
  const _tmp$2 = { _0: "fault_node_id", _1: new _M0DTPC14json4Json6String(_p$2) };
  const _p$3 = candidate.section;
  const _tmp$3 = { _0: "section", _1: new _M0DTPC14json4Json6String(_p$3) };
  const _p$4 = candidate.asset_id;
  const _tmp$4 = { _0: "asset_id", _1: new _M0DTPC14json4Json6String(_p$4) };
  const _p$5 = candidate.cable_id;
  const _tmp$5 = { _0: "cable_id", _1: new _M0DTPC14json4Json6String(_p$5) };
  const _p$6 = candidate.cabinet_id;
  const _tmp$6 = { _0: "cabinet_id", _1: new _M0DTPC14json4Json6String(_p$6) };
  const _p$7 = candidate.raw_score;
  const _p$8 = undefined;
  const _tmp$7 = { _0: "raw_score", _1: new _M0DTPC14json4Json6Number(_p$7, _p$8) };
  const _p$9 = candidate.confidence;
  const _p$10 = undefined;
  const _bind = [_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, { _0: "confidence", _1: new _M0DTPC14json4Json6Number(_p$9, _p$10) }, { _0: "affected_meter_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(candidate.affected_meter_ids) }, { _0: "supporting_node_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(candidate.supporting_node_ids) }, { _0: "contradicting_node_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(candidate.contradicting_node_ids) }, { _0: "blind_node_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(candidate.blind_node_ids) }, { _0: "topology_assumption_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(candidate.topology_assumption_ids) }];
  const _p$11 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 13), undefined);
  return new _M0DTPC14json4Json6Object(_p$11);
}
function _M0FP38404_2d3212griddiagnose2io24inspection__action__json(action) {
  const _p = action.rank + 0;
  const _p$2 = undefined;
  const _tmp = { _0: "rank", _1: new _M0DTPC14json4Json6Number(_p, _p$2) };
  const _p$3 = action.priority + 0;
  const _p$4 = undefined;
  const _tmp$2 = { _0: "priority", _1: new _M0DTPC14json4Json6Number(_p$3, _p$4) };
  const _p$5 = action.kind;
  const _tmp$3 = { _0: "kind", _1: new _M0DTPC14json4Json6String(_p$5) };
  const _tmp$4 = { _0: "target_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(action.target_ids) };
  const _tmp$5 = { _0: "target_channel_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(action.target_channel_ids) };
  const _p$6 = action.rationale;
  const _tmp$6 = { _0: "rationale", _1: new _M0DTPC14json4Json6String(_p$6) };
  const _p$7 = action.expected_information_gain;
  const _p$8 = undefined;
  const _tmp$7 = { _0: "expected_information_gain", _1: new _M0DTPC14json4Json6Number(_p$7, _p$8) };
  const _p$9 = action.estimated_minutes;
  const _p$10 = undefined;
  const _tmp$8 = { _0: "estimated_minutes", _1: new _M0DTPC14json4Json6Number(_p$9, _p$10) };
  const _p$11 = action.affected_customer_count + 0;
  const _p$12 = undefined;
  const _tmp$9 = { _0: "affected_customer_count", _1: new _M0DTPC14json4Json6Number(_p$11, _p$12) };
  const _p$13 = action.decision_value;
  const _p$14 = undefined;
  const _bind = [_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, { _0: "decision_value", _1: new _M0DTPC14json4Json6Number(_p$13, _p$14) }];
  const _p$15 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 10), undefined);
  return new _M0DTPC14json4Json6Object(_p$15);
}
function _M0FP38404_2d3212griddiagnose2io18action__plan__json(plan) {
  const _p = plan.summary;
  const _tmp = { _0: "summary", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = plan.actions;
  const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p$2.len);
  const _p$4 = _p$2.len;
  const _p$5 = _p$2.buf;
  let _tmp$2 = 0;
  while (true) {
    const _p$6 = _tmp$2;
    if (_p$6 < _p$4) {
      const _p$7 = _p$5[_p$6];
      const _p$8 = _M0FP38404_2d3212griddiagnose2io24inspection__action__json(_p$7);
      _p$3.buf[_p$6] = _p$8;
      _tmp$2 = _p$6 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$6 = _p$3;
  const _bind = [_tmp, { _0: "actions", _1: new _M0DTPC14json4Json5Array(_p$6) }];
  const _p$7 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 2), undefined);
  return new _M0DTPC14json4Json6Object(_p$7);
}
function _M0FP38404_2d3212griddiagnose2io23cause__hypothesis__json(cause) {
  const _p = _M0MP38404_2d3212griddiagnose5model11CausalClass10to__string(cause.class);
  const _tmp = { _0: "class", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = cause.raw_score;
  const _p$3 = undefined;
  const _tmp$2 = { _0: "raw_score", _1: new _M0DTPC14json4Json6Number(_p$2, _p$3) };
  const _p$4 = cause.confidence;
  const _p$5 = undefined;
  const _tmp$3 = { _0: "confidence", _1: new _M0DTPC14json4Json6Number(_p$4, _p$5) };
  const _tmp$4 = { _0: "subject_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(cause.subject_ids) };
  const _tmp$5 = { _0: "supporting_models", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(cause.supporting_models) };
  const _tmp$6 = { _0: "evidence", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(cause.evidence) };
  const _p$6 = cause.recommended_action;
  const _bind = [_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, { _0: "recommended_action", _1: new _M0DTPC14json4Json6String(_p$6) }];
  const _p$7 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 7), undefined);
  return new _M0DTPC14json4Json6Object(_p$7);
}
function _M0FP38404_2d3212griddiagnose2io28evidence__contribution__json(contribution) {
  const _p = _M0MP38404_2d3212griddiagnose5model11CausalClass10to__string(contribution.cause_class);
  const _tmp = { _0: "cause_class", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = contribution.feature;
  const _tmp$2 = { _0: "feature", _1: new _M0DTPC14json4Json6String(_p$2) };
  const _p$3 = contribution.weight;
  const _p$4 = undefined;
  const _tmp$3 = { _0: "weight", _1: new _M0DTPC14json4Json6Number(_p$3, _p$4) };
  const _p$5 = contribution.detail;
  const _bind = [_tmp, _tmp$2, _tmp$3, { _0: "detail", _1: new _M0DTPC14json4Json6String(_p$5) }];
  const _p$6 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 4), undefined);
  return new _M0DTPC14json4Json6Object(_p$6);
}
function _M0FP38404_2d3212griddiagnose2io17arbitration__json(arbitration) {
  const _p = _M0MP38404_2d3212griddiagnose5model11CausalClass10to__string(arbitration.primary_class);
  const _tmp = { _0: "primary_class", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = arbitration.overall_confidence;
  const _p$3 = undefined;
  const _tmp$2 = { _0: "overall_confidence", _1: new _M0DTPC14json4Json6Number(_p$2, _p$3) };
  const _p$4 = arbitration.decision_margin;
  const _p$5 = undefined;
  const _tmp$3 = { _0: "decision_margin", _1: new _M0DTPC14json4Json6Number(_p$4, _p$5) };
  const _p$6 = arbitration.causes;
  const _p$7 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p$6.len);
  const _p$8 = _p$6.len;
  const _p$9 = _p$6.buf;
  let _tmp$4 = 0;
  while (true) {
    const _p$10 = _tmp$4;
    if (_p$10 < _p$8) {
      const _p$11 = _p$9[_p$10];
      const _p$12 = _M0FP38404_2d3212griddiagnose2io23cause__hypothesis__json(_p$11);
      _p$7.buf[_p$10] = _p$12;
      _tmp$4 = _p$10 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$10 = _p$7;
  const _tmp$5 = { _0: "causes", _1: new _M0DTPC14json4Json5Array(_p$10) };
  const _p$11 = arbitration.contributions;
  const _p$12 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p$11.len);
  const _p$13 = _p$11.len;
  const _p$14 = _p$11.buf;
  let _tmp$6 = 0;
  while (true) {
    const _p$15 = _tmp$6;
    if (_p$15 < _p$13) {
      const _p$16 = _p$14[_p$15];
      const _p$17 = _M0FP38404_2d3212griddiagnose2io28evidence__contribution__json(_p$16);
      _p$12.buf[_p$15] = _p$17;
      _tmp$6 = _p$15 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$15 = _p$12;
  const _bind = [_tmp, _tmp$2, _tmp$3, _tmp$5, { _0: "contributions", _1: new _M0DTPC14json4Json5Array(_p$15) }, { _0: "conflicts", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(arbitration.conflicts) }, { _0: "independent_evidence_sources", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(arbitration.independent_evidence_sources) }, { _0: "undetermined_reasons", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(arbitration.undetermined_reasons) }];
  const _p$16 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 8), undefined);
  return new _M0DTPC14json4Json6Object(_p$16);
}
function _M0FP38404_2d3212griddiagnose2io29candidate__relationship__json(relationship) {
  const _p = relationship.left_edge_id;
  const _tmp = { _0: "left_edge_id", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = relationship.right_edge_id;
  const _bind = [_tmp, { _0: "right_edge_id", _1: new _M0DTPC14json4Json6String(_p$2) }, { _0: "shared_affected_meter_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(relationship.shared_affected_meter_ids) }, { _0: "left_only_affected_meter_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(relationship.left_only_affected_meter_ids) }, { _0: "right_only_affected_meter_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(relationship.right_only_affected_meter_ids) }, { _0: "shared_topology_assumption_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(relationship.shared_topology_assumption_ids) }, { _0: "left_only_topology_assumption_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(relationship.left_only_topology_assumption_ids) }, { _0: "right_only_topology_assumption_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(relationship.right_only_topology_assumption_ids) }];
  const _p$3 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 8), undefined);
  return new _M0DTPC14json4Json6Object(_p$3);
}
function _M0FP38404_2d3212griddiagnose2io23fault__hypothesis__json(hypothesis) {
  const _p = hypothesis.rank + 0;
  const _p$2 = undefined;
  const _bind = [{ _0: "rank", _1: new _M0DTPC14json4Json6Number(_p, _p$2) }, { _0: "candidate", _1: _M0FP38404_2d3212griddiagnose2io15candidate__json(hypothesis.candidate) }, { _0: "newly_explained_meter_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(hypothesis.newly_explained_meter_ids) }];
  const _p$3 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 3), undefined);
  return new _M0DTPC14json4Json6Object(_p$3);
}
function _M0FP38404_2d3212griddiagnose2io18multi__fault__json(report) {
  const _p = report.faults;
  const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p.len);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
  let _tmp = 0;
  while (true) {
    const _p$5 = _tmp;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      const _p$7 = _M0FP38404_2d3212griddiagnose2io23fault__hypothesis__json(_p$6);
      _p$2.buf[_p$5] = _p$7;
      _tmp = _p$5 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$5 = _p$2;
  const _tmp$2 = { _0: "faults", _1: new _M0DTPC14json4Json5Array(_p$5) };
  const _tmp$3 = { _0: "residual_outage_meter_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(report.residual_outage_meter_ids) };
  const _p$6 = report.iterations + 0;
  const _p$7 = undefined;
  const _tmp$4 = { _0: "iterations", _1: new _M0DTPC14json4Json6Number(_p$6, _p$7) };
  const _tmp$5 = { _0: "warnings", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(report.warnings) };
  const _p$8 = report.candidate_relationships;
  const _p$9 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p$8.len);
  const _p$10 = _p$8.len;
  const _p$11 = _p$8.buf;
  let _tmp$6 = 0;
  while (true) {
    const _p$12 = _tmp$6;
    if (_p$12 < _p$10) {
      const _p$13 = _p$11[_p$12];
      const _p$14 = _M0FP38404_2d3212griddiagnose2io29candidate__relationship__json(_p$13);
      _p$9.buf[_p$12] = _p$14;
      _tmp$6 = _p$12 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$12 = _p$9;
  const _bind = [_tmp$2, _tmp$3, _tmp$4, _tmp$5, { _0: "candidate_relationships", _1: new _M0DTPC14json4Json5Array(_p$12) }];
  const _p$13 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 5), undefined);
  return new _M0DTPC14json4Json6Object(_p$13);
}
function _M0FP38404_2d3212griddiagnose2io20phase__finding__json(finding) {
  const _p = finding.node_id;
  const _tmp = { _0: "node_id", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = _M0MP38404_2d3212griddiagnose5model11FindingKind10to__string(finding.kind);
  const _tmp$2 = { _0: "kind", _1: new _M0DTPC14json4Json6String(_p$2) };
  const _p$3 = _M0MP38404_2d3212griddiagnose5model8Severity10to__string(finding.severity);
  const _tmp$3 = { _0: "severity", _1: new _M0DTPC14json4Json6String(_p$3) };
  const _p$4 = finding.metric;
  const _p$5 = undefined;
  const _tmp$4 = { _0: "metric", _1: new _M0DTPC14json4Json6Number(_p$4, _p$5) };
  const _tmp$5 = { _0: "affected_phases", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(finding.affected_phases) };
  const _p$6 = finding.summary;
  const _tmp$6 = { _0: "summary", _1: new _M0DTPC14json4Json6String(_p$6) };
  const _p$7 = finding.scope.measurement_source_id;
  const _tmp$7 = { _0: "measurement_source_id", _1: new _M0DTPC14json4Json6String(_p$7) };
  const _tmp$8 = { _0: "channel_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(finding.scope.channel_ids) };
  const _tmp$9 = { _0: "affected_asset_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(finding.scope.affected_asset_ids) };
  const _p$8 = finding.scope.start_time;
  const _p$9 = undefined;
  const _tmp$10 = { _0: "start_time", _1: new _M0DTPC14json4Json6Number(_p$8, _p$9) };
  const _p$10 = finding.scope.end_time;
  const _p$11 = undefined;
  const _bind = [_tmp$7, _tmp$8, _tmp$9, _tmp$10, { _0: "end_time", _1: new _M0DTPC14json4Json6Number(_p$10, _p$11) }, { _0: "topology_assumption_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(finding.scope.topology_assumption_ids) }];
  const _p$12 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 6), undefined);
  const _bind$2 = [_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, { _0: "evidence_scope", _1: new _M0DTPC14json4Json6Object(_p$12) }];
  const _p$13 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$2, 0, 7), undefined);
  return new _M0DTPC14json4Json6Object(_p$13);
}
function _M0FP38404_2d3212griddiagnose2io27power__quality__event__json(event) {
  const _p = event.node_id;
  const _tmp = { _0: "node_id", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = event.source_id;
  const _tmp$2 = { _0: "source_id", _1: new _M0DTPC14json4Json6String(_p$2) };
  const _p$3 = event.phase;
  const _tmp$3 = { _0: "phase", _1: new _M0DTPC14json4Json6String(_p$3) };
  const _p$4 = _M0MP38404_2d3212griddiagnose5model11FindingKind10to__string(event.kind);
  const _tmp$4 = { _0: "kind", _1: new _M0DTPC14json4Json6String(_p$4) };
  const _p$5 = _M0MP38404_2d3212griddiagnose5model8Severity10to__string(event.severity);
  const _tmp$5 = { _0: "severity", _1: new _M0DTPC14json4Json6String(_p$5) };
  const _p$6 = event.start_time;
  const _p$7 = undefined;
  const _tmp$6 = { _0: "start_time", _1: new _M0DTPC14json4Json6Number(_p$6, _p$7) };
  const _p$8 = event.end_time;
  const _p$9 = undefined;
  const _tmp$7 = { _0: "end_time", _1: new _M0DTPC14json4Json6Number(_p$8, _p$9) };
  const _p$10 = event.duration_sec;
  const _p$11 = undefined;
  const _tmp$8 = { _0: "duration_sec", _1: new _M0DTPC14json4Json6Number(_p$10, _p$11) };
  const _p$12 = event.extreme_voltage;
  const _p$13 = undefined;
  const _tmp$9 = { _0: "extreme_voltage", _1: new _M0DTPC14json4Json6Number(_p$12, _p$13) };
  const _p$14 = event.deviation_percent;
  const _p$15 = undefined;
  const _tmp$10 = { _0: "deviation_percent", _1: new _M0DTPC14json4Json6Number(_p$14, _p$15) };
  const _p$16 = event.minimum_voltage;
  const _p$17 = undefined;
  const _tmp$11 = { _0: "minimum_voltage", _1: new _M0DTPC14json4Json6Number(_p$16, _p$17) };
  const _p$18 = event.maximum_voltage;
  const _p$19 = undefined;
  const _tmp$12 = { _0: "maximum_voltage", _1: new _M0DTPC14json4Json6Number(_p$18, _p$19) };
  const _p$20 = event.variation_percent;
  const _p$21 = undefined;
  const _tmp$13 = { _0: "variation_percent", _1: new _M0DTPC14json4Json6Number(_p$20, _p$21) };
  const _p$22 = event.scope.measurement_source_id;
  const _tmp$14 = { _0: "measurement_source_id", _1: new _M0DTPC14json4Json6String(_p$22) };
  const _tmp$15 = { _0: "channel_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(event.scope.channel_ids) };
  const _tmp$16 = { _0: "affected_asset_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(event.scope.affected_asset_ids) };
  const _p$23 = event.scope.start_time;
  const _p$24 = undefined;
  const _tmp$17 = { _0: "start_time", _1: new _M0DTPC14json4Json6Number(_p$23, _p$24) };
  const _p$25 = event.scope.end_time;
  const _p$26 = undefined;
  const _bind = [_tmp$14, _tmp$15, _tmp$16, _tmp$17, { _0: "end_time", _1: new _M0DTPC14json4Json6Number(_p$25, _p$26) }, { _0: "topology_assumption_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(event.scope.topology_assumption_ids) }];
  const _p$27 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 6), undefined);
  const _bind$2 = [_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, { _0: "evidence_scope", _1: new _M0DTPC14json4Json6Object(_p$27) }];
  const _p$28 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$2, 0, 14), undefined);
  return new _M0DTPC14json4Json6Object(_p$28);
}
function _M0FP38404_2d3212griddiagnose2io16provenance__json(provenance) {
  const _p = provenance.contract_version;
  const _tmp = { _0: "contract_version", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = provenance.input_schema;
  const _tmp$2 = { _0: "input_schema", _1: new _M0DTPC14json4Json6String(_p$2) };
  const _p$3 = provenance.engine_version;
  const _tmp$3 = { _0: "engine_version", _1: new _M0DTPC14json4Json6String(_p$3) };
  const _p$4 = _M0MP38404_2d3212griddiagnose8analysis18MultiFaultStrategy10to__string(provenance.multi_fault_strategy);
  const _tmp$4 = { _0: "multi_fault_strategy", _1: new _M0DTPC14json4Json6String(_p$4) };
  const _p$5 = provenance.input_limit_bytes + 0;
  const _p$6 = undefined;
  const _tmp$5 = { _0: "input_limit_bytes", _1: new _M0DTPC14json4Json6Number(_p$5, _p$6) };
  const _p$7 = provenance.input_sha256;
  const _tmp$6 = { _0: "input_sha256", _1: new _M0DTPC14json4Json6String(_p$7) };
  const _p$8 = provenance.config_sha256;
  const _tmp$7 = { _0: "config_sha256", _1: new _M0DTPC14json4Json6String(_p$8) };
  const _p$9 = provenance.profile_version;
  const _tmp$8 = { _0: "profile_version", _1: new _M0DTPC14json4Json6String(_p$9) };
  const _p$10 = provenance.profile_sha256;
  const _tmp$9 = { _0: "profile_sha256", _1: new _M0DTPC14json4Json6String(_p$10) };
  const _p$11 = provenance.weights_sha256;
  const _tmp$10 = { _0: "weights_sha256", _1: new _M0DTPC14json4Json6String(_p$11) };
  const _p$12 = provenance.trace_id;
  const _bind = [_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, { _0: "trace_id", _1: new _M0DTPC14json4Json6String(_p$12) }];
  const _p$13 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 11), undefined);
  return new _M0DTPC14json4Json6Object(_p$13);
}
function _M0FP38404_2d3212griddiagnose2io24telemetry__finding__json(finding) {
  const _p = finding.node_id;
  const _tmp = { _0: "node_id", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = _M0MP38404_2d3212griddiagnose5model11FindingKind10to__string(finding.kind);
  const _tmp$2 = { _0: "kind", _1: new _M0DTPC14json4Json6String(_p$2) };
  const _p$3 = _M0MP38404_2d3212griddiagnose5model8Severity10to__string(finding.severity);
  const _tmp$3 = { _0: "severity", _1: new _M0DTPC14json4Json6String(_p$3) };
  const _p$4 = finding.summary;
  const _tmp$4 = { _0: "summary", _1: new _M0DTPC14json4Json6String(_p$4) };
  const _p$5 = finding.metric;
  const _p$6 = undefined;
  const _tmp$5 = { _0: "metric", _1: new _M0DTPC14json4Json6Number(_p$5, _p$6) };
  const _p$7 = finding.scope.measurement_source_id;
  const _tmp$6 = { _0: "measurement_source_id", _1: new _M0DTPC14json4Json6String(_p$7) };
  const _tmp$7 = { _0: "channel_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(finding.scope.channel_ids) };
  const _tmp$8 = { _0: "affected_asset_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(finding.scope.affected_asset_ids) };
  const _p$8 = finding.scope.start_time;
  const _p$9 = undefined;
  const _tmp$9 = { _0: "start_time", _1: new _M0DTPC14json4Json6Number(_p$8, _p$9) };
  const _p$10 = finding.scope.end_time;
  const _p$11 = undefined;
  const _bind = [_tmp$6, _tmp$7, _tmp$8, _tmp$9, { _0: "end_time", _1: new _M0DTPC14json4Json6Number(_p$10, _p$11) }, { _0: "topology_assumption_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(finding.scope.topology_assumption_ids) }];
  const _p$12 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 6), undefined);
  const _bind$2 = [_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, { _0: "evidence_scope", _1: new _M0DTPC14json4Json6Object(_p$12) }];
  const _p$13 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$2, 0, 6), undefined);
  return new _M0DTPC14json4Json6Object(_p$13);
}
function _M0FP38404_2d3212griddiagnose2io14topology__json(topology) {
  const _p = topology.status;
  const _tmp = { _0: "status", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = topology.node_count + 0;
  const _p$3 = undefined;
  const _tmp$2 = { _0: "node_count", _1: new _M0DTPC14json4Json6Number(_p$2, _p$3) };
  const _p$4 = topology.edge_count + 0;
  const _p$5 = undefined;
  const _tmp$3 = { _0: "edge_count", _1: new _M0DTPC14json4Json6Number(_p$4, _p$5) };
  const _p$6 = topology.connected_components + 0;
  const _p$7 = undefined;
  const _tmp$4 = { _0: "connected_components", _1: new _M0DTPC14json4Json6Number(_p$6, _p$7) };
  const _p$8 = topology.cycle_rank + 0;
  const _p$9 = undefined;
  const _bind = [_tmp, _tmp$2, _tmp$3, _tmp$4, { _0: "cycle_rank", _1: new _M0DTPC14json4Json6Number(_p$8, _p$9) }, { _0: "unknown_edge_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(topology.unknown_edge_ids) }, { _0: "isolated_node_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(topology.isolated_node_ids) }, { _0: "warnings", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(topology.warnings) }];
  const _p$10 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 8), undefined);
  return new _M0DTPC14json4Json6Object(_p$10);
}
function _M0FP38404_2d3212griddiagnose2io20diagnostic__to__json(report) {
  const _tmp = { _0: "schema", _1: new _M0DTPC14json4Json6String(_M0FP38404_2d3212griddiagnose2io17diagnosis__schema) };
  const _p = report.version;
  const _tmp$2 = { _0: "version", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = report.analysis_time;
  const _p$3 = undefined;
  const _tmp$3 = { _0: "analysis_time", _1: new _M0DTPC14json4Json6Number(_p$2, _p$3) };
  const _p$4 = report.critical_count + 0;
  const _p$5 = undefined;
  const _tmp$4 = { _0: "critical_count", _1: new _M0DTPC14json4Json6Number(_p$4, _p$5) };
  const _p$6 = report.warning_count + 0;
  const _p$7 = undefined;
  const _tmp$5 = { _0: "warning_count", _1: new _M0DTPC14json4Json6Number(_p$6, _p$7) };
  const _tmp$6 = { _0: "warnings", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(report.warnings) };
  const _p$8 = report.phase.findings;
  const _p$9 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p$8.len);
  const _p$10 = _p$8.len;
  const _p$11 = _p$8.buf;
  let _tmp$7 = 0;
  while (true) {
    const _p$12 = _tmp$7;
    if (_p$12 < _p$10) {
      const _p$13 = _p$11[_p$12];
      const _p$14 = _M0FP38404_2d3212griddiagnose2io20phase__finding__json(_p$13);
      _p$9.buf[_p$12] = _p$14;
      _tmp$7 = _p$12 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$12 = _p$9;
  const _bind = [{ _0: "findings", _1: new _M0DTPC14json4Json5Array(_p$12) }, { _0: "warnings", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(report.phase.warnings) }];
  const _p$13 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 2), undefined);
  const _tmp$8 = { _0: "phase", _1: new _M0DTPC14json4Json6Object(_p$13) };
  const _p$14 = report.power_quality.events;
  const _p$15 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p$14.len);
  const _p$16 = _p$14.len;
  const _p$17 = _p$14.buf;
  let _tmp$9 = 0;
  while (true) {
    const _p$18 = _tmp$9;
    if (_p$18 < _p$16) {
      const _p$19 = _p$17[_p$18];
      const _p$20 = _M0FP38404_2d3212griddiagnose2io27power__quality__event__json(_p$19);
      _p$15.buf[_p$18] = _p$20;
      _tmp$9 = _p$18 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$18 = _p$15;
  const _bind$2 = [{ _0: "events", _1: new _M0DTPC14json4Json5Array(_p$18) }, { _0: "warnings", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(report.power_quality.warnings) }];
  const _p$19 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$2, 0, 2), undefined);
  const _tmp$10 = { _0: "power_quality", _1: new _M0DTPC14json4Json6Object(_p$19) };
  const _p$20 = report.telemetry.findings;
  const _p$21 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p$20.len);
  const _p$22 = _p$20.len;
  const _p$23 = _p$20.buf;
  let _tmp$11 = 0;
  while (true) {
    const _p$24 = _tmp$11;
    if (_p$24 < _p$22) {
      const _p$25 = _p$23[_p$24];
      const _p$26 = _M0FP38404_2d3212griddiagnose2io24telemetry__finding__json(_p$25);
      _p$21.buf[_p$24] = _p$26;
      _tmp$11 = _p$24 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$24 = _p$21;
  const _bind$3 = [{ _0: "findings", _1: new _M0DTPC14json4Json5Array(_p$24) }, { _0: "warnings", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(report.telemetry.warnings) }];
  const _p$25 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 2), undefined);
  const _bind$4 = [_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$8, _tmp$10, { _0: "telemetry", _1: new _M0DTPC14json4Json6Object(_p$25) }, { _0: "arbitration", _1: _M0FP38404_2d3212griddiagnose2io17arbitration__json(report.arbitration) }, { _0: "action_plan", _1: _M0FP38404_2d3212griddiagnose2io18action__plan__json(report.action_plan) }, { _0: "provenance", _1: _M0FP38404_2d3212griddiagnose2io16provenance__json(report.provenance) }];
  const object = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 12), undefined);
  const _bind$5 = report.topology;
  if (_bind$5 === undefined) {
  } else {
    const _Some = _bind$5;
    const _value = _Some;
    _M0MPB3Map3setGsRPC14json4JsonE(object, "topology", _M0FP38404_2d3212griddiagnose2io14topology__json(_value));
  }
  const _bind$6 = report.outage;
  if (_bind$6 === undefined) {
  } else {
    const _Some = _bind$6;
    const _value = _Some;
    _M0MPB3Map3setGsRPC14json4JsonE(object, "outage", _M0FP38404_2d3212griddiagnose2io18multi__fault__json(_value));
  }
  return new _M0DTPC14json4Json6Object(object);
}
function _M0FP38404_2d3212griddiagnose2io24diagnostic__json__string(report) {
  return _M0MPC14json4Json17stringify_2einner(_M0FP38404_2d3212griddiagnose2io20diagnostic__to__json(report), false, 2, undefined);
}
function _M0FP38404_2d3212griddiagnose2io15optional__array(object, key, limit) {
  const _bind = _M0MPB3Map3getGsRPC14json4JsonE(object, key);
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(new _M0TPB5ArrayGRPC14json4JsonE([], 0));
  } else {
    const _Some = _bind;
    const _value = _Some;
    return _M0FP38404_2d3212griddiagnose2io14bounded__array(_value, limit, key);
  }
}
function _M0FP38404_2d3212griddiagnose2io21parse__voltage__point(value) {
  const _bind = _M0FP38404_2d3212griddiagnose2io10object__of(value);
  let object;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    object = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0FP38404_2d3212griddiagnose2io14ensure__fields(object, new _M0TPB5ArrayGsE(["timestamp", "voltage"], 2), "voltage_series[].samples[]");
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = _M0FP38404_2d3212griddiagnose2io16required__number(object, "timestamp");
  let _tmp;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = _tmp;
  const _bind$4 = _M0FP38404_2d3212griddiagnose2io31required__non__negative__number(object, "voltage");
  let _tmp$3;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$3 = _ok._0;
  } else {
    return _bind$4;
  }
  return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis12VoltagePointRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_M0MP38404_2d3212griddiagnose8analysis12VoltagePoint3new(_tmp$2, _tmp$3));
}
function _M0FP38404_2d3212griddiagnose2io22parse__voltage__series(value) {
  const _bind = _M0FP38404_2d3212griddiagnose2io10object__of(value);
  let object;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    object = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0FP38404_2d3212griddiagnose2io14ensure__fields(object, new _M0TPB5ArrayGsE(["node_id", "source_id", "phase", "nominal_voltage", "samples"], 5), "voltage_series[]");
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _ok._0;
  } else {
    return _bind$2;
  }
  const samples = new _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis12VoltagePointE([], 0);
  const _bind$3 = _M0FP38404_2d3212griddiagnose2io8required(object, "samples");
  let _tmp;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp = _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP38404_2d3212griddiagnose2io14bounded__array(_tmp, 100000, "voltage_series[].samples");
  let _bind$5;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _bind$5 = _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$6 = _bind$5.len;
  const _bind$7 = _bind$5.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$6) {
      const sample = _bind$7[_];
      const _bind$8 = _M0FP38404_2d3212griddiagnose2io21parse__voltage__point(sample);
      let _tmp$3;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$3 = _ok._0;
      } else {
        return _bind$8;
      }
      _M0MPC15array5Array4pushGUiiEE(samples, _tmp$3);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$8 = _M0FP38404_2d3212griddiagnose2io16required__string(object, "node_id");
  let node_id;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    node_id = _ok._0;
  } else {
    return _bind$8;
  }
  const _bind$9 = _M0FP38404_2d3212griddiagnose2io19require__identifier(node_id, "voltage-series node id");
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  const _bind$10 = _M0MPB3Map3getGsRPC14json4JsonE(object, "nominal_voltage");
  let nominal;
  if (_bind$10 === undefined) {
    nominal = 230;
  } else {
    const _Some = _bind$10;
    const _value = _Some;
    const _bind$11 = _M0FP38404_2d3212griddiagnose2io20positive__number__of(_value);
    if (_bind$11.$tag === 1) {
      const _ok = _bind$11;
      nominal = _ok._0;
    } else {
      return _bind$11;
    }
  }
  const _bind$11 = _M0FP38404_2d3212griddiagnose2io16optional__string(object, "source_id");
  let source_id;
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    source_id = _ok._0;
  } else {
    return _bind$11;
  }
  const _bind$12 = _M0FP38404_2d3212griddiagnose2io16optional__string(object, "phase");
  let phase;
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    phase = _ok._0;
  } else {
    return _bind$12;
  }
  if (phase === undefined) {
  } else {
    const _Some = phase;
    const _value = _Some;
    let _tmp$3;
    const _p = "A";
    if (!(_value === _p)) {
      let _tmp$4;
      const _p$2 = "B";
      if (!(_value === _p$2)) {
        const _p$3 = "C";
        _tmp$4 = !(_value === _p$3);
      } else {
        _tmp$4 = false;
      }
      _tmp$3 = _tmp$4;
    } else {
      _tmp$3 = false;
    }
    if (_tmp$3) {
      return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis13VoltageSeriesRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput("voltage phase must be A, B, or C"));
    }
  }
  if (source_id === undefined) {
    if (phase === undefined) {
      return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis13VoltageSeriesRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_M0MP38404_2d3212griddiagnose8analysis13VoltageSeries3new(node_id, nominal, samples, undefined, undefined));
    } else {
      const _Some = phase;
      const _phase_value = _Some;
      return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis13VoltageSeriesRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_M0MP38404_2d3212griddiagnose8analysis13VoltageSeries3new(node_id, nominal, samples, undefined, _phase_value));
    }
  } else {
    const _Some = source_id;
    const _source = _Some;
    if (phase === undefined) {
      return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis13VoltageSeriesRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_M0MP38404_2d3212griddiagnose8analysis13VoltageSeries3new(node_id, nominal, samples, _source, undefined));
    } else {
      const _Some$2 = phase;
      const _phase_value = _Some$2;
      return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis13VoltageSeriesRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_M0MP38404_2d3212griddiagnose8analysis13VoltageSeries3new(node_id, nominal, samples, _source, _phase_value));
    }
  }
}
function _M0FP38404_2d3212griddiagnose2io23parse__telemetry__point(value) {
  const _bind = _M0FP38404_2d3212griddiagnose2io10object__of(value);
  let object;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    object = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0FP38404_2d3212griddiagnose2io14ensure__fields(object, new _M0TPB5ArrayGsE(["timestamp", "value"], 2), "telemetry_series[].samples[]");
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = _M0FP38404_2d3212griddiagnose2io16required__number(object, "timestamp");
  let _tmp;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = _tmp;
  const _bind$4 = _M0FP38404_2d3212griddiagnose2io16required__number(object, "value");
  let _tmp$3;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$3 = _ok._0;
  } else {
    return _bind$4;
  }
  return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis14TelemetryPointRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_M0MP38404_2d3212griddiagnose8analysis14TelemetryPoint3new(_tmp$2, _tmp$3));
}
function _M0FP38404_2d3212griddiagnose2io24parse__telemetry__series(value) {
  const _bind = _M0FP38404_2d3212griddiagnose2io10object__of(value);
  let object;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    object = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0FP38404_2d3212griddiagnose2io14ensure__fields(object, new _M0TPB5ArrayGsE(["node_id", "source_id", "channel_id", "asset_id", "samples"], 5), "telemetry_series[]");
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _ok._0;
  } else {
    return _bind$2;
  }
  const samples = new _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis14TelemetryPointE([], 0);
  const _bind$3 = _M0FP38404_2d3212griddiagnose2io8required(object, "samples");
  let _tmp;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp = _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP38404_2d3212griddiagnose2io14bounded__array(_tmp, 100000, "telemetry_series[].samples");
  let _bind$5;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _bind$5 = _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$6 = _bind$5.len;
  const _bind$7 = _bind$5.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$6) {
      const sample = _bind$7[_];
      const _bind$8 = _M0FP38404_2d3212griddiagnose2io23parse__telemetry__point(sample);
      let _tmp$3;
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        _tmp$3 = _ok._0;
      } else {
        return _bind$8;
      }
      _M0MPC15array5Array4pushGUiiEE(samples, _tmp$3);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$8 = _M0FP38404_2d3212griddiagnose2io16required__string(object, "node_id");
  let node_id;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    node_id = _ok._0;
  } else {
    return _bind$8;
  }
  const _bind$9 = _M0FP38404_2d3212griddiagnose2io19require__identifier(node_id, "telemetry-series node id");
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _ok._0;
  } else {
    return _bind$9;
  }
  const _bind$10 = _M0FP38404_2d3212griddiagnose2io16optional__string(object, "source_id");
  let source_id;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    source_id = _ok._0;
  } else {
    return _bind$10;
  }
  const _bind$11 = _M0FP38404_2d3212griddiagnose2io16optional__string(object, "channel_id");
  let channel_id;
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    channel_id = _ok._0;
  } else {
    return _bind$11;
  }
  const _bind$12 = _M0FP38404_2d3212griddiagnose2io16optional__string(object, "asset_id");
  let asset_id;
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    asset_id = _ok._0;
  } else {
    return _bind$12;
  }
  return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis15TelemetrySeriesRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_M0MP38404_2d3212griddiagnose8analysis15TelemetrySeries3new(node_id, samples, source_id, channel_id, asset_id));
}
function _M0FP38404_2d3212griddiagnose2io27optional__optional__current(object, key) {
  const _bind = _M0MPB3Map3getGsRPC14json4JsonE(object, key);
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGdRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(-1);
  } else {
    const _Some = _bind;
    const _value = _Some;
    return _M0FP38404_2d3212griddiagnose2io25non__negative__number__of(_value);
  }
}
function _M0FP38404_2d3212griddiagnose2io21parse__phase__reading(value) {
  const _bind = _M0FP38404_2d3212griddiagnose2io10object__of(value);
  let object;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    object = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0FP38404_2d3212griddiagnose2io14ensure__fields(object, new _M0TPB5ArrayGsE(["node_id", "timestamp", "a_voltage", "b_voltage", "c_voltage", "a_current", "b_current", "c_current", "source_id", "asset_id"], 10), "phase_readings[]");
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = _M0FP38404_2d3212griddiagnose2io16required__string(object, "node_id");
  let node_id;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    node_id = _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP38404_2d3212griddiagnose2io19require__identifier(node_id, "phase-reading node id");
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP38404_2d3212griddiagnose2io16optional__string(object, "source_id");
  let source_id;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    source_id = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP38404_2d3212griddiagnose2io16optional__string(object, "asset_id");
  let asset_id;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    asset_id = _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$7 = _M0FP38404_2d3212griddiagnose2io16required__number(object, "timestamp");
  let _tmp;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp = _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$2 = _tmp;
  const _bind$8 = _M0FP38404_2d3212griddiagnose2io31required__non__negative__number(object, "a_voltage");
  let _tmp$3;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$3 = _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$4 = _tmp$3;
  const _bind$9 = _M0FP38404_2d3212griddiagnose2io31required__non__negative__number(object, "b_voltage");
  let _tmp$5;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _tmp$5 = _ok._0;
  } else {
    return _bind$9;
  }
  const _tmp$6 = _tmp$5;
  const _bind$10 = _M0FP38404_2d3212griddiagnose2io31required__non__negative__number(object, "c_voltage");
  let _tmp$7;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _tmp$7 = _ok._0;
  } else {
    return _bind$10;
  }
  const _tmp$8 = _tmp$7;
  const _bind$11 = _M0FP38404_2d3212griddiagnose2io27optional__optional__current(object, "a_current");
  let _tmp$9;
  if (_bind$11.$tag === 1) {
    const _ok = _bind$11;
    _tmp$9 = _ok._0;
  } else {
    return _bind$11;
  }
  const _tmp$10 = new _M0DTPC16option6OptionGdE4Some(_tmp$9);
  const _bind$12 = _M0FP38404_2d3212griddiagnose2io27optional__optional__current(object, "b_current");
  let _tmp$11;
  if (_bind$12.$tag === 1) {
    const _ok = _bind$12;
    _tmp$11 = _ok._0;
  } else {
    return _bind$12;
  }
  const _tmp$12 = new _M0DTPC16option6OptionGdE4Some(_tmp$11);
  const _bind$13 = _M0FP38404_2d3212griddiagnose2io27optional__optional__current(object, "c_current");
  let _tmp$13;
  if (_bind$13.$tag === 1) {
    const _ok = _bind$13;
    _tmp$13 = _ok._0;
  } else {
    return _bind$13;
  }
  return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis12PhaseReadingRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_M0MP38404_2d3212griddiagnose8analysis12PhaseReading3new(node_id, _tmp$2, _tmp$4, _tmp$6, _tmp$8, source_id, asset_id, _tmp$10, _tmp$12, new _M0DTPC16option6OptionGdE4Some(_tmp$13)));
}
function _M0FP38404_2d3212griddiagnose2io21parse__topology__link(value) {
  const _bind = _M0FP38404_2d3212griddiagnose2io10object__of(value);
  let object;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    object = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0FP38404_2d3212griddiagnose2io14ensure__fields(object, new _M0TPB5ArrayGsE(["node_id", "declared_parent", "observed_parent"], 3), "topology_links[]");
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = _M0FP38404_2d3212griddiagnose2io16required__string(object, "node_id");
  let node_id;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    node_id = _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0FP38404_2d3212griddiagnose2io16required__string(object, "declared_parent");
  let declared;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    declared = _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0FP38404_2d3212griddiagnose2io16required__string(object, "observed_parent");
  let observed;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    observed = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = _M0FP38404_2d3212griddiagnose2io19require__identifier(node_id, "topology-link node id");
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$7 = _M0FP38404_2d3212griddiagnose2io19require__identifier(declared, "declared parent id");
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _ok._0;
  } else {
    return _bind$7;
  }
  const _bind$8 = _M0FP38404_2d3212griddiagnose2io19require__identifier(observed, "observed parent id");
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _ok._0;
  } else {
    return _bind$8;
  }
  return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis23TopologyLinkObservationRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(_M0MP38404_2d3212griddiagnose8analysis23TopologyLinkObservation3new(node_id, declared, observed));
}
function _M0FP38404_2d3212griddiagnose2io27parse__diagnostic__document(source) {
  if (_M0FPC28encoding4utf814encode_2einner(new _M0TPC16string10StringView(source, 0, source.length), false).length > _M0FP38404_2d3212griddiagnose8analysis19input__limit__bytes) {
    return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis15DiagnosticInputRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput("input JSON exceeds its byte limit"));
  }
  let json;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(source, 0, source.length), 128, true, false);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        json = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis15DiagnosticInputRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error55404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eParse(_M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE(_try_err)));
  }
  const _bind = _M0FP38404_2d3212griddiagnose2io10object__of(json);
  let object;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    object = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0FP38404_2d3212griddiagnose2io14ensure__fields(object, new _M0TPB5ArrayGsE(["schema", "analysis_time", "network", "observations", "phase_readings", "voltage_series", "telemetry_series", "topology_links", "unknown_topology_edge_ids"], 9), "document");
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = _M0FP38404_2d3212griddiagnose2io16required__string(object, "schema");
  let _p;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _p = _ok._0;
  } else {
    return _bind$3;
  }
  if (!(_p === _M0FP38404_2d3212griddiagnose2io13input__schema)) {
    return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis15DiagnosticInputRP38404_2d3212griddiagnose5model13AnalysisErrorE3Err(new _M0DTPC15error5Error62404_2d32_2fgriddiagnose_2fmodel_2eAnalysisError_2eInvalidInput(`document schema must be ${_M0FP38404_2d3212griddiagnose2io13input__schema}`));
  }
  const _bind$4 = _M0FP38404_2d3212griddiagnose2io16required__number(object, "analysis_time");
  let analysis_time;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    analysis_time = _ok._0;
  } else {
    return _bind$4;
  }
  const _bind$5 = _M0MPB3Map3getGsRPC14json4JsonE(object, "network");
  let network;
  if (_bind$5 === undefined) {
    network = undefined;
  } else {
    const _Some = _bind$5;
    const _value = _Some;
    const _bind$6 = _M0FP38404_2d3212griddiagnose2io14parse__network(_value);
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      network = _ok._0;
    } else {
      return _bind$6;
    }
  }
  const observations = new _M0TPB5ArrayGRP38404_2d3212griddiagnose5model11ObservationE([], 0);
  const _bind$6 = _M0FP38404_2d3212griddiagnose2io15optional__array(object, "observations", 100000);
  let _bind$7;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _bind$7 = _ok._0;
  } else {
    return _bind$6;
  }
  const _bind$8 = _bind$7.len;
  const _bind$9 = _bind$7.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$8) {
      const value = _bind$9[_];
      const _bind$10 = _M0FP38404_2d3212griddiagnose2io18parse__observation(value, analysis_time);
      let _tmp$2;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$2 = _ok._0;
      } else {
        return _bind$10;
      }
      _M0MPC15array5Array4pushGUiiEE(observations, _tmp$2);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const phase_readings = new _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis12PhaseReadingE([], 0);
  const _bind$10 = _M0FP38404_2d3212griddiagnose2io15optional__array(object, "phase_readings", 100000);
  let _bind$11;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    _bind$11 = _ok._0;
  } else {
    return _bind$10;
  }
  const _bind$12 = _bind$11.len;
  const _bind$13 = _bind$11.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$12) {
      const value = _bind$13[_];
      const _bind$14 = _M0FP38404_2d3212griddiagnose2io21parse__phase__reading(value);
      let _tmp$3;
      if (_bind$14.$tag === 1) {
        const _ok = _bind$14;
        _tmp$3 = _ok._0;
      } else {
        return _bind$14;
      }
      _M0MPC15array5Array4pushGUiiEE(phase_readings, _tmp$3);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const voltage_series = new _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis13VoltageSeriesE([], 0);
  const _bind$14 = _M0FP38404_2d3212griddiagnose2io15optional__array(object, "voltage_series", 10000);
  let _bind$15;
  if (_bind$14.$tag === 1) {
    const _ok = _bind$14;
    _bind$15 = _ok._0;
  } else {
    return _bind$14;
  }
  const _bind$16 = _bind$15.len;
  const _bind$17 = _bind$15.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$16) {
      const value = _bind$17[_];
      const _bind$18 = _M0FP38404_2d3212griddiagnose2io22parse__voltage__series(value);
      let _tmp$4;
      if (_bind$18.$tag === 1) {
        const _ok = _bind$18;
        _tmp$4 = _ok._0;
      } else {
        return _bind$18;
      }
      _M0MPC15array5Array4pushGUiiEE(voltage_series, _tmp$4);
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const telemetry_series = new _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis15TelemetrySeriesE([], 0);
  const _bind$18 = _M0FP38404_2d3212griddiagnose2io15optional__array(object, "telemetry_series", 10000);
  let _bind$19;
  if (_bind$18.$tag === 1) {
    const _ok = _bind$18;
    _bind$19 = _ok._0;
  } else {
    return _bind$18;
  }
  const _bind$20 = _bind$19.len;
  const _bind$21 = _bind$19.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$20) {
      const value = _bind$21[_];
      const _bind$22 = _M0FP38404_2d3212griddiagnose2io24parse__telemetry__series(value);
      let _tmp$5;
      if (_bind$22.$tag === 1) {
        const _ok = _bind$22;
        _tmp$5 = _ok._0;
      } else {
        return _bind$22;
      }
      _M0MPC15array5Array4pushGUiiEE(telemetry_series, _tmp$5);
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const topology_links = new _M0TPB5ArrayGRP38404_2d3212griddiagnose8analysis23TopologyLinkObservationE([], 0);
  const _bind$22 = _M0FP38404_2d3212griddiagnose2io15optional__array(object, "topology_links", 100000);
  let _bind$23;
  if (_bind$22.$tag === 1) {
    const _ok = _bind$22;
    _bind$23 = _ok._0;
  } else {
    return _bind$22;
  }
  const _bind$24 = _bind$23.len;
  const _bind$25 = _bind$23.buf;
  let _tmp$5 = 0;
  while (true) {
    const _ = _tmp$5;
    if (_ < _bind$24) {
      const value = _bind$25[_];
      const _bind$26 = _M0FP38404_2d3212griddiagnose2io21parse__topology__link(value);
      let _tmp$6;
      if (_bind$26.$tag === 1) {
        const _ok = _bind$26;
        _tmp$6 = _ok._0;
      } else {
        return _bind$26;
      }
      _M0MPC15array5Array4pushGUiiEE(topology_links, _tmp$6);
      _tmp$5 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const unknown_edges = new _M0TPB5ArrayGsE([], 0);
  const _bind$26 = _M0FP38404_2d3212griddiagnose2io15optional__array(object, "unknown_topology_edge_ids", 20000);
  let _bind$27;
  if (_bind$26.$tag === 1) {
    const _ok = _bind$26;
    _bind$27 = _ok._0;
  } else {
    return _bind$26;
  }
  const _bind$28 = _bind$27.len;
  const _bind$29 = _bind$27.buf;
  let _tmp$6 = 0;
  while (true) {
    const _ = _tmp$6;
    if (_ < _bind$28) {
      const value = _bind$29[_];
      const _bind$30 = _M0FP38404_2d3212griddiagnose2io10string__of(value);
      let edge_id;
      if (_bind$30.$tag === 1) {
        const _ok = _bind$30;
        edge_id = _ok._0;
      } else {
        return _bind$30;
      }
      const _bind$31 = _M0FP38404_2d3212griddiagnose2io19require__identifier(edge_id, "unknown topology edge id");
      if (_bind$31.$tag === 1) {
        const _ok = _bind$31;
        _ok._0;
      } else {
        return _bind$31;
      }
      _M0MPC15array5Array4pushGUiiEE(unknown_edges, edge_id);
      _tmp$6 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP38404_2d3212griddiagnose8analysis15DiagnosticInputRP38404_2d3212griddiagnose5model13AnalysisErrorE2Ok(new _M0TP38404_2d3212griddiagnose8analysis15DiagnosticInput(analysis_time, network, observations, phase_readings, voltage_series, telemetry_series, topology_links, unknown_edges));
}
function _M0FP38404_2d3212griddiagnose2io24parse__diagnostic__input(source) {
  return _M0FP38404_2d3212griddiagnose2io27parse__diagnostic__document(source);
}
function _M0FP38404_2d3212griddiagnose2io20phase__reading__json(reading) {
  const _p = reading.node_id;
  const _tmp = { _0: "node_id", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = reading.source_id;
  const _tmp$2 = { _0: "source_id", _1: new _M0DTPC14json4Json6String(_p$2) };
  const _p$3 = reading.asset_id;
  const _tmp$3 = { _0: "asset_id", _1: new _M0DTPC14json4Json6String(_p$3) };
  const _p$4 = reading.timestamp;
  const _p$5 = undefined;
  const _tmp$4 = { _0: "timestamp", _1: new _M0DTPC14json4Json6Number(_p$4, _p$5) };
  const _p$6 = reading.a_voltage;
  const _p$7 = undefined;
  const _tmp$5 = { _0: "a_voltage", _1: new _M0DTPC14json4Json6Number(_p$6, _p$7) };
  const _p$8 = reading.b_voltage;
  const _p$9 = undefined;
  const _tmp$6 = { _0: "b_voltage", _1: new _M0DTPC14json4Json6Number(_p$8, _p$9) };
  const _p$10 = reading.c_voltage;
  const _p$11 = undefined;
  const _tmp$7 = { _0: "c_voltage", _1: new _M0DTPC14json4Json6Number(_p$10, _p$11) };
  const _p$12 = reading.a_current;
  const _p$13 = undefined;
  const _tmp$8 = { _0: "a_current", _1: new _M0DTPC14json4Json6Number(_p$12, _p$13) };
  const _p$14 = reading.b_current;
  const _p$15 = undefined;
  const _tmp$9 = { _0: "b_current", _1: new _M0DTPC14json4Json6Number(_p$14, _p$15) };
  const _p$16 = reading.c_current;
  const _p$17 = undefined;
  const _bind = [_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, { _0: "c_current", _1: new _M0DTPC14json4Json6Number(_p$16, _p$17) }];
  const _p$18 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 10), undefined);
  return new _M0DTPC14json4Json6Object(_p$18);
}
function _M0FP38404_2d3212griddiagnose2io21voltage__series__json(series) {
  const _p = series.node_id;
  const _tmp = { _0: "node_id", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = series.source_id;
  const _tmp$2 = { _0: "source_id", _1: new _M0DTPC14json4Json6String(_p$2) };
  const _p$3 = series.phase;
  const _tmp$3 = { _0: "phase", _1: new _M0DTPC14json4Json6String(_p$3) };
  const _p$4 = series.nominal_voltage;
  const _p$5 = undefined;
  const _tmp$4 = { _0: "nominal_voltage", _1: new _M0DTPC14json4Json6Number(_p$4, _p$5) };
  const _p$6 = series.samples;
  const _p$7 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p$6.len);
  const _p$8 = _p$6.len;
  const _p$9 = _p$6.buf;
  let _tmp$5 = 0;
  while (true) {
    const _p$10 = _tmp$5;
    if (_p$10 < _p$8) {
      const _p$11 = _p$9[_p$10];
      const _p$12 = _p$11.timestamp;
      const _p$13 = undefined;
      const _tmp$6 = { _0: "timestamp", _1: new _M0DTPC14json4Json6Number(_p$12, _p$13) };
      const _p$14 = _p$11.voltage;
      const _p$15 = undefined;
      const _p$16 = [_tmp$6, { _0: "voltage", _1: new _M0DTPC14json4Json6Number(_p$14, _p$15) }];
      const _p$17 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_p$16, 0, 2), undefined);
      const _p$18 = new _M0DTPC14json4Json6Object(_p$17);
      _p$7.buf[_p$10] = _p$18;
      _tmp$5 = _p$10 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$10 = _p$7;
  const _bind = [_tmp, _tmp$2, _tmp$3, _tmp$4, { _0: "samples", _1: new _M0DTPC14json4Json5Array(_p$10) }];
  const _p$11 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 5), undefined);
  return new _M0DTPC14json4Json6Object(_p$11);
}
function _M0FP38404_2d3212griddiagnose2io23telemetry__series__json(series) {
  const _p = series.node_id;
  const _tmp = { _0: "node_id", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = series.source_id;
  const _tmp$2 = { _0: "source_id", _1: new _M0DTPC14json4Json6String(_p$2) };
  const _p$3 = series.channel_id;
  const _tmp$3 = { _0: "channel_id", _1: new _M0DTPC14json4Json6String(_p$3) };
  const _p$4 = series.asset_id;
  const _tmp$4 = { _0: "asset_id", _1: new _M0DTPC14json4Json6String(_p$4) };
  const _p$5 = series.samples;
  const _p$6 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p$5.len);
  const _p$7 = _p$5.len;
  const _p$8 = _p$5.buf;
  let _tmp$5 = 0;
  while (true) {
    const _p$9 = _tmp$5;
    if (_p$9 < _p$7) {
      const _p$10 = _p$8[_p$9];
      const _p$11 = _p$10.timestamp;
      const _p$12 = undefined;
      const _tmp$6 = { _0: "timestamp", _1: new _M0DTPC14json4Json6Number(_p$11, _p$12) };
      const _p$13 = _p$10.value;
      const _p$14 = undefined;
      const _p$15 = [_tmp$6, { _0: "value", _1: new _M0DTPC14json4Json6Number(_p$13, _p$14) }];
      const _p$16 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_p$15, 0, 2), undefined);
      const _p$17 = new _M0DTPC14json4Json6Object(_p$16);
      _p$6.buf[_p$9] = _p$17;
      _tmp$5 = _p$9 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$9 = _p$6;
  const _bind = [_tmp, _tmp$2, _tmp$3, _tmp$4, { _0: "samples", _1: new _M0DTPC14json4Json5Array(_p$9) }];
  const _p$10 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 5), undefined);
  return new _M0DTPC14json4Json6Object(_p$10);
}
function _M0FP38404_2d3212griddiagnose2io20topology__link__json(link) {
  const _p = link.node_id;
  const _tmp = { _0: "node_id", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = link.declared_parent_id;
  const _tmp$2 = { _0: "declared_parent", _1: new _M0DTPC14json4Json6String(_p$2) };
  const _p$3 = link.observed_parent_id;
  const _bind = [_tmp, _tmp$2, { _0: "observed_parent", _1: new _M0DTPC14json4Json6String(_p$3) }];
  const _p$4 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 3), undefined);
  return new _M0DTPC14json4Json6Object(_p$4);
}
function _M0FP38404_2d3212griddiagnose2io27diagnostic__input__to__json(input) {
  const _tmp = { _0: "schema", _1: new _M0DTPC14json4Json6String(_M0FP38404_2d3212griddiagnose2io13input__schema) };
  const _p = input.analysis_time;
  const _p$2 = undefined;
  const _tmp$2 = { _0: "analysis_time", _1: new _M0DTPC14json4Json6Number(_p, _p$2) };
  const _tmp$3 = { _0: "observations", _1: _M0FP38404_2d3212griddiagnose2io22observations__to__json(input.outage_observations) };
  const _p$3 = input.phase_readings;
  const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p$3.len);
  const _p$5 = _p$3.len;
  const _p$6 = _p$3.buf;
  let _tmp$4 = 0;
  while (true) {
    const _p$7 = _tmp$4;
    if (_p$7 < _p$5) {
      const _p$8 = _p$6[_p$7];
      const _p$9 = _M0FP38404_2d3212griddiagnose2io20phase__reading__json(_p$8);
      _p$4.buf[_p$7] = _p$9;
      _tmp$4 = _p$7 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$7 = _p$4;
  const _tmp$5 = { _0: "phase_readings", _1: new _M0DTPC14json4Json5Array(_p$7) };
  const _p$8 = input.voltage_series;
  const _p$9 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p$8.len);
  const _p$10 = _p$8.len;
  const _p$11 = _p$8.buf;
  let _tmp$6 = 0;
  while (true) {
    const _p$12 = _tmp$6;
    if (_p$12 < _p$10) {
      const _p$13 = _p$11[_p$12];
      const _p$14 = _M0FP38404_2d3212griddiagnose2io21voltage__series__json(_p$13);
      _p$9.buf[_p$12] = _p$14;
      _tmp$6 = _p$12 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$12 = _p$9;
  const _tmp$7 = { _0: "voltage_series", _1: new _M0DTPC14json4Json5Array(_p$12) };
  const _p$13 = input.telemetry_series;
  const _p$14 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p$13.len);
  const _p$15 = _p$13.len;
  const _p$16 = _p$13.buf;
  let _tmp$8 = 0;
  while (true) {
    const _p$17 = _tmp$8;
    if (_p$17 < _p$15) {
      const _p$18 = _p$16[_p$17];
      const _p$19 = _M0FP38404_2d3212griddiagnose2io23telemetry__series__json(_p$18);
      _p$14.buf[_p$17] = _p$19;
      _tmp$8 = _p$17 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$17 = _p$14;
  const _tmp$9 = { _0: "telemetry_series", _1: new _M0DTPC14json4Json5Array(_p$17) };
  const _p$18 = input.topology_links;
  const _p$19 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p$18.len);
  const _p$20 = _p$18.len;
  const _p$21 = _p$18.buf;
  let _tmp$10 = 0;
  while (true) {
    const _p$22 = _tmp$10;
    if (_p$22 < _p$20) {
      const _p$23 = _p$21[_p$22];
      const _p$24 = _M0FP38404_2d3212griddiagnose2io20topology__link__json(_p$23);
      _p$19.buf[_p$22] = _p$24;
      _tmp$10 = _p$22 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$22 = _p$19;
  const _bind = [_tmp, _tmp$2, _tmp$3, _tmp$5, _tmp$7, _tmp$9, { _0: "topology_links", _1: new _M0DTPC14json4Json5Array(_p$22) }, { _0: "unknown_topology_edge_ids", _1: _M0FP38404_2d3212griddiagnose2io13strings__json(input.unknown_topology_edge_ids) }];
  const object = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 8), undefined);
  const _bind$2 = input.network;
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _network = _Some;
    _M0MPB3Map3setGsRPC14json4JsonE(object, "network", _M0FP38404_2d3212griddiagnose2io17network__to__json(_network));
  }
  return new _M0DTPC14json4Json6Object(object);
}
function _M0FP38404_2d3212griddiagnose2io12html__escape(value) {
  return _M0MPC16string6String7replace(_M0MPC16string6String7replace(_M0MPC16string6String7replace(_M0MPC16string6String7replace(value, _M0FP38404_2d3212griddiagnose2io12html__escapeN6recordS6611, _M0FP38404_2d3212griddiagnose2io12html__escapeN6recordS6612), _M0FP38404_2d3212griddiagnose2io12html__escapeN6recordS6613, _M0FP38404_2d3212griddiagnose2io12html__escapeN6recordS6614), _M0FP38404_2d3212griddiagnose2io12html__escapeN6recordS6615, _M0FP38404_2d3212griddiagnose2io12html__escapeN6recordS6616), _M0FP38404_2d3212griddiagnose2io12html__escapeN6recordS6617, _M0FP38404_2d3212griddiagnose2io12html__escapeN6recordS6618);
}
function _M0FP38404_2d3212griddiagnose2io11csv__escape(value) {
  return _M0MPC16string6String8contains(value, _M0FP38404_2d3212griddiagnose2io11csv__escapeN6recordS6620) || (_M0MPC16string6String8contains(value, _M0FP38404_2d3212griddiagnose2io11csv__escapeN6recordS6621) || _M0MPC16string6String8contains(value, _M0FP38404_2d3212griddiagnose2io11csv__escapeN6recordS6622)) ? `\"${_M0MPC16string6String7replace(value, _M0FP38404_2d3212griddiagnose2io11csv__escapeN6recordS6623, _M0FP38404_2d3212griddiagnose2io11csv__escapeN6recordS6624)}\"` : value;
}
function _M0FP38404_2d3212griddiagnose2io11html__scope(scope) {
  return _M0FP38404_2d3212griddiagnose2io12html__escape(`${scope.measurement_source_id} / ${_M0MPC15array5Array4joinGsE(scope.channel_ids, _M0FP38404_2d3212griddiagnose2io11html__scopeN6recordS6626)} / ${_M0MPC15array5Array4joinGsE(scope.affected_asset_ids, _M0FP38404_2d3212griddiagnose2io11html__scopeN6recordS6627)} / ${String(scope.start_time)}-${String(scope.end_time)} s / ${_M0MPC15array5Array4joinGsE(scope.topology_assumption_ids, _M0FP38404_2d3212griddiagnose2io11html__scopeN6recordS6628)}`);
}
function _M0FP38404_2d3212griddiagnose2io18csv__scope__fields(scope) {
  return `,${_M0FP38404_2d3212griddiagnose2io11csv__escape(scope.measurement_source_id)},${_M0FP38404_2d3212griddiagnose2io11csv__escape(_M0MPC15array5Array4joinGsE(scope.channel_ids, _M0FP38404_2d3212griddiagnose2io18csv__scope__fieldsN6recordS6630))},${_M0FP38404_2d3212griddiagnose2io11csv__escape(_M0MPC15array5Array4joinGsE(scope.affected_asset_ids, _M0FP38404_2d3212griddiagnose2io18csv__scope__fieldsN6recordS6631))},${String(scope.start_time)},${String(scope.end_time)},${_M0FP38404_2d3212griddiagnose2io11csv__escape(_M0MPC15array5Array4joinGsE(scope.topology_assumption_ids, _M0FP38404_2d3212griddiagnose2io18csv__scope__fieldsN6recordS6632))}`;
}
function _M0FP38404_2d3212griddiagnose2io24diagnostic__report__html(report) {
  const _p = report.action_plan.actions;
  const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p.len);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
  let _tmp = 0;
  while (true) {
    const _p$5 = _tmp;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      const _p$7 = `<tr><td>${_M0MPC13int3Int18to__string_2einner(_p$6.rank, 10)}</td><td>${_M0FP38404_2d3212griddiagnose2io12html__escape(_p$6.kind)}</td><td>${_M0FP38404_2d3212griddiagnose2io12html__escape(_M0MPC15array5Array4joinGsE(_p$6.target_ids, _M0FP38404_2d3212griddiagnose2io24diagnostic__report__htmlN6recordS6634))}</td><td>${_M0FP38404_2d3212griddiagnose2io12html__escape(_p$6.rationale)}${_p$6.target_channel_ids.len > 0 ? `；通道：${_M0FP38404_2d3212griddiagnose2io12html__escape(_M0MPC15array5Array4joinGsE(_p$6.target_channel_ids, _M0FP38404_2d3212griddiagnose2io24diagnostic__report__htmlN6recordS6635))}` : ""}</td><td>${String(_p$6.expected_information_gain)}</td></tr>`;
      _p$2.buf[_p$5] = _p$7;
      _tmp = _p$5 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const action_rows = _p$2;
  const _p$5 = report.phase.findings;
  const _p$6 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p$5.len);
  const _p$7 = _p$5.len;
  const _p$8 = _p$5.buf;
  let _tmp$2 = 0;
  while (true) {
    const _p$9 = _tmp$2;
    if (_p$9 < _p$7) {
      const _p$10 = _p$8[_p$9];
      const _p$11 = `<tr><td>phase</td><td>${_M0FP38404_2d3212griddiagnose2io12html__escape(_p$10.node_id)}</td><td>${_M0FP38404_2d3212griddiagnose2io12html__escape(_M0MP38404_2d3212griddiagnose5model11FindingKind10to__string(_p$10.kind))}</td><td>${_M0FP38404_2d3212griddiagnose2io12html__escape(_p$10.summary)}</td><td>${_M0FP38404_2d3212griddiagnose2io11html__scope(_p$10.scope)}</td></tr>`;
      _p$6.buf[_p$9] = _p$11;
      _tmp$2 = _p$9 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const phase_rows = _p$6;
  const _p$9 = report.power_quality.events;
  const _p$10 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p$9.len);
  const _p$11 = _p$9.len;
  const _p$12 = _p$9.buf;
  let _tmp$3 = 0;
  while (true) {
    const _p$13 = _tmp$3;
    if (_p$13 < _p$11) {
      const _p$14 = _p$12[_p$13];
      const _p$15 = `<tr><td>power_quality</td><td>${_M0FP38404_2d3212griddiagnose2io12html__escape(_p$14.node_id)}</td><td>${_M0FP38404_2d3212griddiagnose2io12html__escape(_M0MP38404_2d3212griddiagnose5model11FindingKind10to__string(_p$14.kind))}</td><td>${String(_p$14.duration_sec)} s</td><td>${_M0FP38404_2d3212griddiagnose2io11html__scope(_p$14.scope)}</td></tr>`;
      _p$10.buf[_p$13] = _p$15;
      _tmp$3 = _p$13 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const quality_rows = _p$10;
  const _p$13 = report.telemetry.findings;
  const _p$14 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p$13.len);
  const _p$15 = _p$13.len;
  const _p$16 = _p$13.buf;
  let _tmp$4 = 0;
  while (true) {
    const _p$17 = _tmp$4;
    if (_p$17 < _p$15) {
      const _p$18 = _p$16[_p$17];
      const _p$19 = `<tr><td>telemetry</td><td>${_M0FP38404_2d3212griddiagnose2io12html__escape(_p$18.node_id)}</td><td>${_M0FP38404_2d3212griddiagnose2io12html__escape(_M0MP38404_2d3212griddiagnose5model11FindingKind10to__string(_p$18.kind))}</td><td>${_M0FP38404_2d3212griddiagnose2io12html__escape(_p$18.summary)}</td><td>${_M0FP38404_2d3212griddiagnose2io11html__scope(_p$18.scope)}</td></tr>`;
      _p$14.buf[_p$17] = _p$19;
      _tmp$4 = _p$17 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const telemetry_rows = _p$14;
  return `<!doctype html><html><head><meta charset=\"utf-8\"><title>GridDiagnose ${_M0FP38404_2d3212griddiagnose2io12html__escape(report.provenance.trace_id)}</title><style>body{font-family:system-ui,sans-serif;max-width:1100px;margin:32px auto;padding:0 24px;color:#17222c}h1,h2{color:#0d526f}table{width:100%;border-collapse:collapse;margin:12px 0 24px}th,td{border:1px solid #ccd8de;padding:8px;text-align:left;vertical-align:top}th{background:#eef6f8}.meta{color:#5d7380;font-size:13px}</style></head><body><h1>配电网联合诊断报告</h1><p class=\"meta\">trace ${_M0FP38404_2d3212griddiagnose2io12html__escape(report.provenance.trace_id)} · engine ${_M0FP38404_2d3212griddiagnose2io12html__escape(report.provenance.engine_version)} · input ${_M0FP38404_2d3212griddiagnose2io12html__escape(report.provenance.input_sha256)}</p><h2>结论</h2><p>主因：<strong>${_M0FP38404_2d3212griddiagnose2io12html__escape(_M0MP38404_2d3212griddiagnose5model11CausalClass10to__string(report.arbitration.primary_class))}</strong>，综合置信度 ${String(report.arbitration.overall_confidence)}。</p><p>${_M0FP38404_2d3212griddiagnose2io12html__escape(report.action_plan.summary)}</p><h2>建议行动</h2><table><thead><tr><th>顺序</th><th>动作</th><th>对象</th><th>原因</th><th>期望信息增益</th></tr></thead><tbody>${_M0MPC15array5Array4joinGsE(action_rows, _M0FP38404_2d3212griddiagnose2io24diagnostic__report__htmlN6recordS6636)}</tbody></table><h2>诊断证据</h2><table><thead><tr><th>模型</th><th>对象</th><th>类型</th><th>说明</th><th>证据范围</th></tr></thead><tbody>${_M0MPC15array5Array4joinGsE(phase_rows, _M0FP38404_2d3212griddiagnose2io24diagnostic__report__htmlN6recordS6637)}${_M0MPC15array5Array4joinGsE(quality_rows, _M0FP38404_2d3212griddiagnose2io24diagnostic__report__htmlN6recordS6638)}${_M0MPC15array5Array4joinGsE(telemetry_rows, _M0FP38404_2d3212griddiagnose2io24diagnostic__report__htmlN6recordS6639)}</tbody></table><p class=\"meta\">本报告是运维决策支持，不执行保护或自动控制。</p></body></html>`;
}
function _M0FP38404_2d3212griddiagnose2io23diagnostic__report__csv(report) {
  const rows = new _M0TPB5ArrayGsE(["model,rank,node,kind,severity,summary,metric,measurement_source,channels,assets,start_time,end_time,topology_assumptions"], 1);
  const _bind = report.phase.findings;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const finding = _bind$3[_];
      _M0MPC15array5Array4pushGUiiEE(rows, `phase,0,${_M0FP38404_2d3212griddiagnose2io11csv__escape(finding.node_id)},${_M0FP38404_2d3212griddiagnose2io11csv__escape(_M0MP38404_2d3212griddiagnose5model11FindingKind10to__string(finding.kind))},${_M0MP38404_2d3212griddiagnose5model8Severity10to__string(finding.severity)},${_M0FP38404_2d3212griddiagnose2io11csv__escape(finding.summary)},${String(finding.metric)}${_M0FP38404_2d3212griddiagnose2io18csv__scope__fields(finding.scope)}`);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = report.power_quality.events;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const event = _bind$6[_];
      _M0MPC15array5Array4pushGUiiEE(rows, `power_quality,0,${_M0FP38404_2d3212griddiagnose2io11csv__escape(event.node_id)},${_M0MP38404_2d3212griddiagnose5model11FindingKind10to__string(event.kind)},${_M0MP38404_2d3212griddiagnose5model8Severity10to__string(event.severity)},${_M0FP38404_2d3212griddiagnose2io11csv__escape(`${String(event.start_time)}-${String(event.end_time)}s`)},${String(event.deviation_percent)}${_M0FP38404_2d3212griddiagnose2io18csv__scope__fields(event.scope)}`);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$7 = report.telemetry.findings;
  const _bind$8 = _bind$7.len;
  const _bind$9 = _bind$7.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$8) {
      const finding = _bind$9[_];
      _M0MPC15array5Array4pushGUiiEE(rows, `telemetry,0,${_M0FP38404_2d3212griddiagnose2io11csv__escape(finding.node_id)},${_M0MP38404_2d3212griddiagnose5model11FindingKind10to__string(finding.kind)},${_M0MP38404_2d3212griddiagnose5model8Severity10to__string(finding.severity)},${_M0FP38404_2d3212griddiagnose2io11csv__escape(finding.summary)},${String(finding.metric)}${_M0FP38404_2d3212griddiagnose2io18csv__scope__fields(finding.scope)}`);
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$10 = report.action_plan.actions;
  const _bind$11 = _bind$10.len;
  const _bind$12 = _bind$10.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$11) {
      const action = _bind$12[_];
      _M0MPC15array5Array4pushGUiiEE(rows, `action,${_M0MPC13int3Int18to__string_2einner(action.rank, 10)},${_M0FP38404_2d3212griddiagnose2io11csv__escape(_M0MPC15array5Array4joinGsE(action.target_ids, _M0FP38404_2d3212griddiagnose2io23diagnostic__report__csvN6recordS6649))},${_M0FP38404_2d3212griddiagnose2io11csv__escape(action.kind)},info,${_M0FP38404_2d3212griddiagnose2io11csv__escape(`${action.rationale}${action.target_channel_ids.len > 0 ? ` | channels=${_M0MPC15array5Array4joinGsE(action.target_channel_ids, _M0FP38404_2d3212griddiagnose2io23diagnostic__report__csvN6recordS6650)}` : ""}`)},${String(action.expected_information_gain)},,,,,,`);
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MPC15array5Array4joinGsE(rows, _M0FP38404_2d3212griddiagnose2io23diagnostic__report__csvN6recordS6651);
}
function _M0FP38404_2d3212griddiagnose2io23diagnostic__report__svg(report, network) {
  const _bind = _M0FP38404_2d3212griddiagnose8analysis11build__tree(network);
  let tree;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    tree = _Ok._0;
  } else {
    return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"640\" height=\"120\"><text x=\"20\" y=\"50\">Topology is not a radial tree; SVG export unavailable.</text></svg>";
  }
  const depth = _M0MPC15array5Array4makeGiE(tree.parent.len, 0);
  const _bind$2 = tree.order;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const node = _bind$4[_];
      const _bind$5 = tree.children;
      if (node < 0 || node >= _bind$5.len) {
        $panic();
      }
      const _bind$6 = _bind$5.buf[node];
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$7) {
          const child = _bind$8[_$2];
          if (node < 0 || node >= depth.len) {
            $panic();
          }
          const _bind$9 = depth.buf[node] + 1 | 0;
          if (child < 0 || child >= depth.len) {
            $panic();
          }
          depth.buf[child] = _bind$9;
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const positions_x = _M0MPC15array5Array4makeGdE(tree.parent.len, 0);
  const _bind$5 = tree.parent.len;
  let _tmp$2 = 0;
  while (true) {
    const index = _tmp$2;
    if (index < _bind$5) {
      const _bind$6 = 90 + (index + 0) * 115;
      if (index < 0 || index >= positions_x.len) {
        $panic();
      }
      positions_x.buf[index] = _bind$6;
      _tmp$2 = index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const affected = new _M0TPB5ArrayGsE([], 0);
  const fault_edges = new _M0TPB5ArrayGsE([], 0);
  const _bind$6 = report.outage;
  if (_bind$6 === undefined) {
  } else {
    const _Some = _bind$6;
    const _outage = _Some;
    const _bind$7 = _outage.faults;
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$8) {
        const fault = _bind$9[_];
        _M0MPC15array5Array4pushGUiiEE(fault_edges, fault.candidate.edge_id);
        const _bind$10 = fault.candidate.affected_meter_ids;
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$4 = 0;
        while (true) {
          const _$2 = _tmp$4;
          if (_$2 < _bind$11) {
            const meter_id = _bind$12[_$2];
            if (!_M0MPC15array5Array8containsGsE(affected, meter_id)) {
              _M0MPC15array5Array4pushGUiiEE(affected, meter_id);
            }
            _tmp$4 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const _p = network.edges;
  const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p.len);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
  let _tmp$3 = 0;
  while (true) {
    const _p$5 = _tmp$3;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      const _p$7 = _M0MP38404_2d3212griddiagnose5model7Network10find__node(network, _p$6.from_id);
      let _p$8;
      if (_p$7 === undefined) {
        _p$8 = $panic();
      } else {
        const _p$9 = _p$7;
        _p$8 = _p$9;
      }
      const _p$9 = _M0MP38404_2d3212griddiagnose5model7Network10find__node(network, _p$6.to_id);
      let _p$10;
      if (_p$9 === undefined) {
        _p$10 = $panic();
      } else {
        const _p$11 = _p$9;
        _p$10 = _p$11;
      }
      const _p$11 = _M0MPC15array5Array8containsGsE(fault_edges, _p$6.id) ? "#e23650" : "#8aa6b5";
      if (_p$8 < 0 || _p$8 >= positions_x.len) {
        $panic();
      }
      const _tmp$4 = String(positions_x.buf[_p$8]);
      if (_p$8 < 0 || _p$8 >= depth.len) {
        $panic();
      }
      const _tmp$5 = _M0MPC13int3Int18to__string_2einner(70 + (Math.imul(depth.buf[_p$8], 105) | 0) | 0, 10);
      if (_p$10 < 0 || _p$10 >= positions_x.len) {
        $panic();
      }
      const _tmp$6 = String(positions_x.buf[_p$10]);
      if (_p$10 < 0 || _p$10 >= depth.len) {
        $panic();
      }
      const _p$12 = `<line x1=\"${_tmp$4}\" y1=\"${_tmp$5}\" x2=\"${_tmp$6}\" y2=\"${_M0MPC13int3Int18to__string_2einner(70 + (Math.imul(depth.buf[_p$10], 105) | 0) | 0, 10)}\" stroke=\"${_p$11}\" stroke-width=\"3\"/>`;
      _p$2.buf[_p$5] = _p$12;
      _tmp$3 = _p$5 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const edge_markup = _p$2;
  const _p$5 = network.nodes;
  const _p$6 = _M0MPC15array5Array20unsafe__make__uninitGRP38404_2d3212griddiagnose5model9CandidateE(_p$5.len);
  const _p$7 = _p$5.len;
  const _p$8 = _p$5.buf;
  let _tmp$4 = 0;
  while (true) {
    const _p$9 = _tmp$4;
    if (_p$9 < _p$7) {
      const _p$10 = _p$8[_p$9];
      const _p$11 = _M0MP38404_2d3212griddiagnose5model7Network10find__node(network, _p$10.id);
      let _p$12;
      if (_p$11 === undefined) {
        _p$12 = $panic();
      } else {
        const _p$13 = _p$11;
        _p$12 = _p$13;
      }
      let _p$13;
      if (_M0MPC15array5Array8containsGsE(affected, _p$10.id)) {
        _p$13 = "#e23650";
      } else {
        const _p$14 = _p$10.kind;
        switch (_p$14) {
          case 0: {
            _p$13 = "#207fa8";
            break;
          }
          case 1: {
            _p$13 = "#5b7180";
            break;
          }
          default: {
            _p$13 = "#2a9d72";
          }
        }
      }
      if (_p$12 < 0 || _p$12 >= positions_x.len) {
        $panic();
      }
      const _tmp$5 = String(positions_x.buf[_p$12]);
      if (_p$12 < 0 || _p$12 >= depth.len) {
        $panic();
      }
      const _tmp$6 = _M0MPC13int3Int18to__string_2einner(70 + (Math.imul(depth.buf[_p$12], 105) | 0) | 0, 10);
      if (_p$12 < 0 || _p$12 >= positions_x.len) {
        $panic();
      }
      const _tmp$7 = String(positions_x.buf[_p$12]);
      if (_p$12 < 0 || _p$12 >= depth.len) {
        $panic();
      }
      const _p$14 = `<circle cx=\"${_tmp$5}\" cy=\"${_tmp$6}\" r=\"18\" fill=\"${_p$13}\"/><text x=\"${_tmp$7}\" y=\"${_M0MPC13int3Int18to__string_2einner(100 + (Math.imul(depth.buf[_p$12], 105) | 0) | 0, 10)}\" text-anchor=\"middle\" font-size=\"12\">${_M0FP38404_2d3212griddiagnose2io12html__escape(_p$10.id)}</text>`;
      _p$6.buf[_p$9] = _p$14;
      _tmp$4 = _p$9 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const node_markup = _p$6;
  let max_depth = 0;
  const _bind$7 = tree.order;
  const _bind$8 = _bind$7.len;
  const _bind$9 = _bind$7.buf;
  let _tmp$5 = 0;
  while (true) {
    const _ = _tmp$5;
    if (_ < _bind$8) {
      const node = _bind$9[_];
      if (node < 0 || node >= depth.len) {
        $panic();
      }
      if (depth.buf[node] > max_depth) {
        if (node < 0 || node >= depth.len) {
          $panic();
        }
        max_depth = depth.buf[node];
      }
      _tmp$5 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const height = 150 + (Math.imul(max_depth + 1 | 0, 105) | 0) | 0;
  return `<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"${String(150 + (tree.parent.len + 0) * 115)}\" height=\"${_M0MPC13int3Int18to__string_2einner(height, 10)}\" viewBox=\"0 0 ${String(150 + (tree.parent.len + 0) * 115)} ${_M0MPC13int3Int18to__string_2einner(height, 10)}\"><rect width=\"100%\" height=\"100%\" fill=\"#f5f9fb\"/><text x=\"24\" y=\"34\" font-size=\"18\" font-family=\"sans-serif\">GridDiagnose ${_M0FP38404_2d3212griddiagnose2io12html__escape(report.provenance.trace_id)}</text>${_M0MPC15array5Array4joinGsE(edge_markup, _M0FP38404_2d3212griddiagnose2io23diagnostic__report__svgN6recordS6678)}${_M0MPC15array5Array4joinGsE(node_markup, _M0FP38404_2d3212griddiagnose2io23diagnostic__report__svgN6recordS6679)}</svg>`;
}
function _M0FP38404_2d3212griddiagnose2io27diagnostic__report__geojson(report, network) {
  const affected = new _M0TPB5ArrayGsE([], 0);
  const fault_edges = new _M0TPB5ArrayGsE([], 0);
  const _bind = report.outage;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _outage = _Some;
    const _bind$2 = _outage.faults;
    const _bind$3 = _bind$2.len;
    const _bind$4 = _bind$2.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$3) {
        const fault = _bind$4[_];
        _M0MPC15array5Array4pushGUiiEE(fault_edges, fault.candidate.edge_id);
        const _bind$5 = fault.candidate.affected_meter_ids;
        const _bind$6 = _bind$5.len;
        const _bind$7 = _bind$5.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$6) {
            const meter_id = _bind$7[_$2];
            if (!_M0MPC15array5Array8containsGsE(affected, meter_id)) {
              _M0MPC15array5Array4pushGUiiEE(affected, meter_id);
            }
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const features = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  let coordinate_nodes = 0;
  const _bind$2 = network.nodes;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const node = _bind$4[_];
      const _bind$5 = node.longitude;
      const _bind$6 = node.latitude;
      if (_bind$5.$tag === 1) {
        const _Some = _bind$5;
        const _longitude = _Some._0;
        if (_bind$6.$tag === 1) {
          const _Some$2 = _bind$6;
          const _latitude = _Some$2._0;
          coordinate_nodes = coordinate_nodes + 1 | 0;
          const _p = "Feature";
          const _tmp$2 = { _0: "type", _1: new _M0DTPC14json4Json6String(_p) };
          const _p$2 = "Point";
          const _tmp$3 = { _0: "type", _1: new _M0DTPC14json4Json6String(_p$2) };
          const _p$3 = undefined;
          const _tmp$4 = new _M0DTPC14json4Json6Number(_longitude, _p$3);
          const _p$4 = undefined;
          const _p$5 = new _M0TPB5ArrayGRPC14json4JsonE([_tmp$4, new _M0DTPC14json4Json6Number(_latitude, _p$4)], 2);
          const _bind$7 = [_tmp$3, { _0: "coordinates", _1: new _M0DTPC14json4Json5Array(_p$5) }];
          const _p$6 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$7, 0, 2), undefined);
          const _tmp$5 = { _0: "geometry", _1: new _M0DTPC14json4Json6Object(_p$6) };
          const _p$7 = node.id;
          const _tmp$6 = { _0: "id", _1: new _M0DTPC14json4Json6String(_p$7) };
          const _p$8 = node.label;
          const _tmp$7 = { _0: "label", _1: new _M0DTPC14json4Json6String(_p$8) };
          const _p$9 = _M0MP38404_2d3212griddiagnose5model8NodeKind10to__string(node.kind);
          const _tmp$8 = { _0: "kind", _1: new _M0DTPC14json4Json6String(_p$9) };
          const _p$10 = _M0MPC15array5Array8containsGsE(affected, node.id);
          const _bind$8 = [_tmp$6, _tmp$7, _tmp$8, { _0: "affected", _1: _p$10 ? _M0DTPC14json4Json4True__ : _M0DTPC14json4Json5False__ }];
          const _p$11 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$8, 0, 4), undefined);
          const _bind$9 = [_tmp$2, _tmp$5, { _0: "properties", _1: new _M0DTPC14json4Json6Object(_p$11) }];
          const _p$12 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$9, 0, 3), undefined);
          _M0MPC15array5Array4pushGUiiEE(features, new _M0DTPC14json4Json6Object(_p$12));
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$5 = network.edges;
  const _bind$6 = _bind$5.len;
  const _bind$7 = _bind$5.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$6) {
      const edge = _bind$7[_];
      const _bind$8 = _M0MP38404_2d3212griddiagnose5model7Network10find__node(network, edge.from_id);
      if (_bind$8 === undefined) {
      } else {
        const _Some = _bind$8;
        const _from = _Some;
        const _bind$9 = _M0MP38404_2d3212griddiagnose5model7Network10find__node(network, edge.to_id);
        if (_bind$9 === undefined) {
        } else {
          const _Some$2 = _bind$9;
          const _to = _Some$2;
          const _bind$10 = network.nodes;
          if (_from < 0 || _from >= _bind$10.len) {
            $panic();
          }
          const _bind$11 = _bind$10.buf[_from].longitude;
          const _bind$12 = network.nodes;
          if (_from < 0 || _from >= _bind$12.len) {
            $panic();
          }
          const _bind$13 = _bind$12.buf[_from].latitude;
          const _bind$14 = network.nodes;
          if (_to < 0 || _to >= _bind$14.len) {
            $panic();
          }
          const _bind$15 = _bind$14.buf[_to].longitude;
          const _bind$16 = network.nodes;
          if (_to < 0 || _to >= _bind$16.len) {
            $panic();
          }
          const _bind$17 = _bind$16.buf[_to].latitude;
          if (_bind$11.$tag === 1) {
            const _Some$3 = _bind$11;
            const _from_lon = _Some$3._0;
            if (_bind$13.$tag === 1) {
              const _Some$4 = _bind$13;
              const _from_lat = _Some$4._0;
              if (_bind$15.$tag === 1) {
                const _Some$5 = _bind$15;
                const _to_lon = _Some$5._0;
                if (_bind$17.$tag === 1) {
                  const _Some$6 = _bind$17;
                  const _to_lat = _Some$6._0;
                  const _p = "Feature";
                  const _tmp$3 = { _0: "type", _1: new _M0DTPC14json4Json6String(_p) };
                  const _p$2 = "LineString";
                  const _tmp$4 = { _0: "type", _1: new _M0DTPC14json4Json6String(_p$2) };
                  const _p$3 = undefined;
                  const _tmp$5 = new _M0DTPC14json4Json6Number(_from_lon, _p$3);
                  const _p$4 = undefined;
                  const _p$5 = new _M0TPB5ArrayGRPC14json4JsonE([_tmp$5, new _M0DTPC14json4Json6Number(_from_lat, _p$4)], 2);
                  const _tmp$6 = new _M0DTPC14json4Json5Array(_p$5);
                  const _p$6 = undefined;
                  const _tmp$7 = new _M0DTPC14json4Json6Number(_to_lon, _p$6);
                  const _p$7 = undefined;
                  const _p$8 = new _M0TPB5ArrayGRPC14json4JsonE([_tmp$7, new _M0DTPC14json4Json6Number(_to_lat, _p$7)], 2);
                  const _p$9 = new _M0TPB5ArrayGRPC14json4JsonE([_tmp$6, new _M0DTPC14json4Json5Array(_p$8)], 2);
                  const _bind$18 = [_tmp$4, { _0: "coordinates", _1: new _M0DTPC14json4Json5Array(_p$9) }];
                  const _p$10 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$18, 0, 2), undefined);
                  const _tmp$8 = { _0: "geometry", _1: new _M0DTPC14json4Json6Object(_p$10) };
                  const _p$11 = edge.id;
                  const _tmp$9 = { _0: "id", _1: new _M0DTPC14json4Json6String(_p$11) };
                  const _p$12 = edge.section;
                  const _tmp$10 = { _0: "section", _1: new _M0DTPC14json4Json6String(_p$12) };
                  const _p$13 = _M0MPC15array5Array8containsGsE(fault_edges, edge.id);
                  const _bind$19 = [_tmp$9, _tmp$10, { _0: "fault_candidate", _1: _p$13 ? _M0DTPC14json4Json4True__ : _M0DTPC14json4Json5False__ }];
                  const _p$14 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$19, 0, 3), undefined);
                  const _bind$20 = [_tmp$3, _tmp$8, { _0: "properties", _1: new _M0DTPC14json4Json6Object(_p$14) }];
                  const _p$15 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$20, 0, 3), undefined);
                  _M0MPC15array5Array4pushGUiiEE(features, new _M0DTPC14json4Json6Object(_p$15));
                }
              }
            }
          }
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p = "FeatureCollection";
  const _tmp$3 = { _0: "type", _1: new _M0DTPC14json4Json6String(_p) };
  const _tmp$4 = { _0: "features", _1: new _M0DTPC14json4Json5Array(features) };
  const _p$2 = report.provenance.trace_id;
  const _tmp$5 = { _0: "trace_id", _1: new _M0DTPC14json4Json6String(_p$2) };
  const _p$3 = coordinate_nodes + 0;
  const _p$4 = undefined;
  const _tmp$6 = { _0: "coordinate_nodes", _1: new _M0DTPC14json4Json6Number(_p$3, _p$4) };
  const _p$5 = network.nodes.len + 0;
  const _p$6 = undefined;
  const _tmp$7 = { _0: "total_nodes", _1: new _M0DTPC14json4Json6Number(_p$5, _p$6) };
  const _p$7 = coordinate_nodes === network.nodes.len;
  const _bind$8 = [_tmp$5, _tmp$6, _tmp$7, { _0: "complete", _1: _p$7 ? _M0DTPC14json4Json4True__ : _M0DTPC14json4Json5False__ }];
  const _p$8 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$8, 0, 4), undefined);
  const _bind$9 = [_tmp$3, _tmp$4, { _0: "properties", _1: new _M0DTPC14json4Json6Object(_p$8) }];
  const _p$9 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$9, 0, 3), undefined);
  return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(_p$9), false, 2, undefined);
}
function _M0FP48404_2d3212griddiagnose6bridge7browser7version() {
  return "0.15.0";
}
function _M0FP48404_2d3212griddiagnose6bridge7browser19input__limit__bytes() {
  return _M0FP38404_2d3212griddiagnose8analysis19input__limit__bytes;
}
function _M0FP48404_2d3212griddiagnose6bridge7browser8contract() {
  const _p = "griddiagnose.input.v1";
  const _tmp = { _0: "input_schema", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = "griddiagnose.diagnosis.v2";
  const _tmp$2 = { _0: "output_schema", _1: new _M0DTPC14json4Json6String(_p$2) };
  const _p$3 = _M0FP48404_2d3212griddiagnose6bridge7browser7version();
  const _tmp$3 = { _0: "engine_version", _1: new _M0DTPC14json4Json6String(_p$3) };
  const _p$4 = _M0FP38404_2d3212griddiagnose8analysis19input__limit__bytes + 0;
  const _p$5 = undefined;
  const _bind = [_tmp, _tmp$2, _tmp$3, { _0: "input_limit_bytes", _1: new _M0DTPC14json4Json6Number(_p$4, _p$5) }];
  const _p$6 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 4), undefined);
  return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(_p$6), false, 0, undefined);
}
function _M0FP48404_2d3212griddiagnose6bridge7browser8diagnose(source) {
  let input;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP38404_2d3212griddiagnose2io24parse__diagnostic__input(source);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        input = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    const _p = "error";
    const _tmp = { _0: "status", _1: new _M0DTPC14json4Json6String(_p) };
    const _p$2 = "input";
    const _tmp$2 = { _0: "category", _1: new _M0DTPC14json4Json6String(_p$2) };
    const _p$3 = _M0MP38404_2d3212griddiagnose5model13AnalysisError8describe(_try_err);
    const _bind = [_tmp, _tmp$2, { _0: "message", _1: new _M0DTPC14json4Json6String(_p$3) }];
    const _p$4 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 3), undefined);
    return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(_p$4), false, 0, undefined);
  }
  return _M0FP38404_2d3212griddiagnose2io24diagnostic__json__string(_M0FP38404_2d3212griddiagnose8analysis15run__diagnostic(input, undefined, undefined, undefined));
}
function _M0FP48404_2d3212griddiagnose6bridge7browser14export__report(source, format) {
  let input;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP38404_2d3212griddiagnose2io24parse__diagnostic__input(source);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        input = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    const _p = "error";
    const _tmp = { _0: "status", _1: new _M0DTPC14json4Json6String(_p) };
    const _p$2 = "input";
    const _tmp$2 = { _0: "category", _1: new _M0DTPC14json4Json6String(_p$2) };
    const _p$3 = _M0MP38404_2d3212griddiagnose5model13AnalysisError8describe(_try_err);
    const _bind = [_tmp, _tmp$2, { _0: "message", _1: new _M0DTPC14json4Json6String(_p$3) }];
    const _p$4 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 3), undefined);
    return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(_p$4), false, 0, undefined);
  }
  const report = _M0FP38404_2d3212griddiagnose8analysis15run__diagnostic(input, undefined, undefined, undefined);
  let content;
  switch (format) {
    case "json": {
      content = _M0FP38404_2d3212griddiagnose2io24diagnostic__json__string(report);
      break;
    }
    case "html": {
      content = _M0FP38404_2d3212griddiagnose2io24diagnostic__report__html(report);
      break;
    }
    case "csv": {
      content = _M0FP38404_2d3212griddiagnose2io23diagnostic__report__csv(report);
      break;
    }
    case "svg": {
      const _bind = input.network;
      if (_bind === undefined) {
        content = "";
      } else {
        const _Some = _bind;
        const _network = _Some;
        content = _M0FP38404_2d3212griddiagnose2io23diagnostic__report__svg(report, _network);
      }
      break;
    }
    case "geojson": {
      const _bind$2 = input.network;
      if (_bind$2 === undefined) {
        content = "";
      } else {
        const _Some = _bind$2;
        const _network = _Some;
        content = _M0FP38404_2d3212griddiagnose2io27diagnostic__report__geojson(report, _network);
      }
      break;
    }
    default: {
      const _p = "error";
      const _tmp = { _0: "status", _1: new _M0DTPC14json4Json6String(_p) };
      const _p$2 = "format";
      const _tmp$2 = { _0: "category", _1: new _M0DTPC14json4Json6String(_p$2) };
      const _p$3 = "unsupported report format";
      const _bind$3 = [_tmp, _tmp$2, { _0: "message", _1: new _M0DTPC14json4Json6String(_p$3) }];
      const _p$4 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 3), undefined);
      return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(_p$4), false, 0, undefined);
    }
  }
  const _p$5 = "ok";
  const _bind$4 = [{ _0: "status", _1: new _M0DTPC14json4Json6String(_p$5) }, { _0: "format", _1: new _M0DTPC14json4Json6String(format) }, { _0: "content", _1: new _M0DTPC14json4Json6String(content) }];
  const _p$6 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 3), undefined);
  return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(_p$6), false, 0, undefined);
}
function _M0FP48404_2d3212griddiagnose6bridge7browser16apply__candidate(source, edge_id) {
  let input;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP38404_2d3212griddiagnose2io24parse__diagnostic__input(source);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        input = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    const _p = "error";
    const _tmp = { _0: "status", _1: new _M0DTPC14json4Json6String(_p) };
    const _p$2 = "input";
    const _tmp$2 = { _0: "category", _1: new _M0DTPC14json4Json6String(_p$2) };
    const _p$3 = _M0MP38404_2d3212griddiagnose5model13AnalysisError8describe(_try_err);
    const _bind = [_tmp, _tmp$2, { _0: "message", _1: new _M0DTPC14json4Json6String(_p$3) }];
    const _p$4 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 3), undefined);
    return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(_p$4), false, 0, undefined);
  }
  let repaired;
  let _try_err$2;
  _L$2: {
    _L$3: {
      const _bind = _M0FP38404_2d3212griddiagnose8analysis24apply__candidate__repair(input, edge_id);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        repaired = _ok._0;
      } else {
        const _err = _bind;
        _try_err$2 = _err._0;
        break _L$3;
      }
      break _L$2;
    }
    const _p = "error";
    const _tmp = { _0: "status", _1: new _M0DTPC14json4Json6String(_p) };
    const _p$2 = "candidate";
    const _tmp$2 = { _0: "category", _1: new _M0DTPC14json4Json6String(_p$2) };
    const _p$3 = _M0MP38404_2d3212griddiagnose5model13AnalysisError8describe(_try_err$2);
    const _bind = [_tmp, _tmp$2, { _0: "message", _1: new _M0DTPC14json4Json6String(_p$3) }];
    const _p$4 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 3), undefined);
    return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(_p$4), false, 0, undefined);
  }
  const _bind = [{ _0: "input", _1: _M0FP38404_2d3212griddiagnose2io27diagnostic__input__to__json(repaired) }, { _0: "report", _1: _M0FP38404_2d3212griddiagnose2io20diagnostic__to__json(_M0FP38404_2d3212griddiagnose8analysis15run__diagnostic(repaired, undefined, undefined, undefined)) }];
  const _p = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 2), undefined);
  return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(_p), false, 0, undefined);
}
(() => {
})();
export { _M0FP48404_2d3212griddiagnose6bridge7browser7version as version, _M0FP48404_2d3212griddiagnose6bridge7browser19input__limit__bytes as input_limit_bytes, _M0FP48404_2d3212griddiagnose6bridge7browser8contract as contract, _M0FP48404_2d3212griddiagnose6bridge7browser8diagnose as diagnose, _M0FP48404_2d3212griddiagnose6bridge7browser14export__report as export_report, _M0FP48404_2d3212griddiagnose6bridge7browser16apply__candidate as apply_candidate }
