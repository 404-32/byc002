///|
pub fn try_acquire_output_lock(path : String) -> Bool {
  @fs.create_dir(path) catch {
    @fs.IOError::IOError(_) => return false
  }
  true
}

///|
pub fn release_output_lock(path : String) -> Unit {
  @fs.remove_dir(path) catch {
    @fs.IOError::IOError(_) => ()
  }
}

///|
/// Native publication uses a same-directory staging file followed by an
/// operating-system no-overwrite publish. The C stub synchronizes the staged
/// bytes and the containing directory before reporting success.
#borrow(staged_path)
extern "C" fn sync_staged_output_ffi(staged_path : String) -> Int32 = "griddiagnose_sync_staged_output"

///|
#borrow(staged_path, target_path)
extern "C" fn publish_synced_output_ffi(
  staged_path : String,
  target_path : String,
) -> Int32 = "griddiagnose_publish_synced_output"

///|
fn native_stage_path(path : String) -> String {
  path + ".griddiagnose-stage"
}

///|
pub fn write_new_atomic_file(path : String, content : String) -> Bool {
  write_new_atomic_file_with_hook(path, content, fn() { () })
}

///|
/// Testable publication boundary. The hook runs after the staged bytes have
/// been synchronized and before the operating-system publish operation.
pub fn write_new_atomic_file_with_hook(
  path : String,
  content : String,
  before_publish : () -> Unit,
) -> Bool {
  if @fs.path_exists(path) {
    return false
  }
  let staged_path = native_stage_path(path)
  @fs.write_string_to_file(staged_path, content) catch {
    @fs.IOError::IOError(_) => {
      @fs.remove_file(staged_path) catch {
        @fs.IOError::IOError(_) => ()
      }
      return false
    }
  }
  if sync_staged_output_ffi(staged_path) != 0 {
    @fs.remove_file(staged_path) catch {
      @fs.IOError::IOError(_) => ()
    }
    return false
  }
  before_publish()
  let published = publish_synced_output_ffi(staged_path, path) == 0
  if published {
    true
  } else {
    @fs.remove_file(staged_path) catch {
      @fs.IOError::IOError(_) => ()
    }
    false
  }
}

///|
/// Remove a staging file left by an interrupted process. It is safe to remove
/// only after the caller has explicitly reclaimed the target lock.
pub fn recover_abandoned_output_stages(target_path : String) -> Bool {
  let staged_path = native_stage_path(target_path)
  if !@fs.path_exists(staged_path) {
    return true
  }
  @fs.remove_file(staged_path) catch {
    @fs.IOError::IOError(_) => return false
  }
  true
}
