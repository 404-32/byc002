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

///|
#module("node:fs")
extern "js" fn write_file_sync(path : String, content : String) -> Unit = "writeFileSync"

///|
#module("node:fs")
extern "js" fn open_sync(path : String, flags : String) -> Int32 = "openSync"

///|
#module("node:fs")
extern "js" fn fsync_sync(fd : Int32) -> Unit = "fsyncSync"

///|
#module("node:fs")
extern "js" fn close_sync(fd : Int32) -> Unit = "closeSync"

///|
#module("node:fs")
extern "js" fn link_sync(existing_path : String, new_path : String) -> Unit = "linkSync"

///|
#module("node:fs")
extern "js" fn unlink_sync(path : String) -> Unit = "unlinkSync"

///|
extern "js" fn stage_path_ffi(path : String) -> String =
  #| function(path) {
  #|   return path + ".griddiagnose-stage-" + process.pid + "-" + Date.now() + "-" + Math.random().toString(16).slice(2);
  #| }

///|
extern "js" fn write_stage_ffi(
  write_file : (String, String) -> Unit,
  stage : String,
  content : String,
) -> Bool =
  #| function(writeFile, stage, content) {
  #|   try {
  #|     writeFile(stage, content);
  #|     return true;
  #|   } catch (_) { return false; }
  #| }

///|
extern "js" fn sync_stage_ffi(
  open_file : (String, String) -> Int32,
  fsync_file : (Int32) -> Unit,
  close_file : (Int32) -> Unit,
  stage : String,
) -> Bool =
  #| function(openFile, fsyncFile, closeFile, stage) {
  #|   let fd = null;
  #|   try {
  #|     fd = openFile(stage, "r+");
  #|     fsyncFile(fd);
  #|     closeFile(fd);
  #|     return true;
  #|   } catch (_) {
  #|     if (fd !== null) { try { closeFile(fd); } catch (_) {} }
  #|     return false;
  #|   }
  #| }

///|
extern "js" fn publish_stage_ffi(
  link_file : (String, String) -> Unit,
  stage : String,
  path : String,
) -> Bool =
  #| function(linkFile, stage, path) {
  #|   try {
  #|     linkFile(stage, path);
  #|     return true;
  #|   } catch (_) { return false; }
  #| }

///|
extern "js" fn unlink_ffi(
  unlink_file : (String) -> Unit,
  path : String,
) -> Unit =
  #| function(unlinkFile, path) { try { unlinkFile(path); } catch (_) {} }

///|
pub fn write_new_atomic_file(path : String, content : String) -> Bool {
  write_new_atomic_file_with_hook(path, content, fn() { () })
}

///|
/// Testable publication boundary. The hook runs after the staged bytes have
/// been synchronized and before the no-overwrite publish link.
pub fn write_new_atomic_file_with_hook(
  path : String,
  content : String,
  before_publish : () -> Unit,
) -> Bool {
  if @fs.path_exists(path) {
    return false
  }
  let stage = stage_path_ffi(path)
  if !write_stage_ffi(write_file_sync, stage, content) {
    unlink_ffi(unlink_sync, stage)
    return false
  }
  if !sync_stage_ffi(open_sync, fsync_sync, close_sync, stage) {
    unlink_ffi(unlink_sync, stage)
    return false
  }
  before_publish()
  if !publish_stage_ffi(link_sync, stage, path) {
    unlink_ffi(unlink_sync, stage)
    return false
  }
  unlink_ffi(unlink_sync, stage)
  true
}

///|
#module("node:fs")
extern "js" fn read_dir_sync(path : String) -> FixedArray[String] = "readdirSync"

///|
extern "js" fn recover_stages_ffi(
  read_dir : (String) -> FixedArray[String],
  unlink_file : (String) -> Unit,
  target_path : String,
) -> Bool =
  #| function(readDir, unlinkFile, targetPath) {
  #|   const slash = Math.max(targetPath.lastIndexOf("/"), targetPath.lastIndexOf("\\"));
  #|   const parent = slash < 0 ? "." : (slash === 0 ? "/" : targetPath.slice(0, slash));
  #|   const base = slash < 0 ? targetPath : targetPath.slice(slash + 1);
  #|   try {
  #|     for (const name of readDir(parent)) {
  #|       if (name.startsWith(base + ".griddiagnose-stage-")) {
  #|         unlinkFile(parent + "/" + name);
  #|       }
  #|     }
  #|     return true;
  #|   } catch (_) { return false; }
  #| }

///|
pub fn recover_abandoned_output_stages(target_path : String) -> Bool {
  recover_stages_ffi(read_dir_sync, unlink_sync, target_path)
}
