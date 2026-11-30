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
/// Native fallback is protected by the CLI lock. The standard filesystem
/// package currently exposes no portable rename/link primitive for a stronger
/// crash-atomic publication contract.
pub fn write_new_atomic_file(path : String, content : String) -> Bool {
  if @fs.path_exists(path) {
    return false
  }
  @fs.write_string_to_file(path, content) catch {
    @fs.IOError::IOError(_) => return false
  }
  true
}

///|
pub fn recover_abandoned_output_stages(_target_path : String) -> Bool {
  true
}
