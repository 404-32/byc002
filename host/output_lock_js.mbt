///|
#module("node:fs")
extern "js" fn mkdir_sync(path : String) -> Unit = "mkdirSync"

///|
extern "js" fn mkdir_exclusive_ffi(
  mkdir_sync : (String) -> Unit,
  path : String,
) -> Bool =
  #| function(mkdirSync, path) {
  #|   try { mkdirSync(path); return true; } catch (_) { return false; }
  #| }

///|
#module("node:fs")
extern "js" fn rmdir_sync(path : String) -> Unit = "rmdirSync"

///|
extern "js" fn rmdir_ffi(rmdir_sync : (String) -> Unit, path : String) -> Unit =
  #| function(rmdirSync, path) {
  #|   try { rmdirSync(path); } catch (_) {}
  #| }

///|
pub fn try_acquire_output_lock(path : String) -> Bool {
  mkdir_exclusive_ffi(mkdir_sync, path)
}

///|
pub fn release_output_lock(path : String) -> Unit {
  rmdir_ffi(rmdir_sync, path)
}
