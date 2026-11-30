///|
/// Remove a lock only after an operator explicitly confirms that its owner
/// was interrupted. This keeps normal acquisition from stealing live locks.
pub fn recover_stale_output_lock(path : String) -> Bool {
  if !@fs.path_exists(path) {
    return true
  }
  let is_directory = @fs.is_dir(path) catch {
    @fs.IOError::IOError(_) => return false
  }
  if !is_directory {
    return false
  }
  let entries = @fs.read_dir(path) catch {
    @fs.IOError::IOError(_) => return false
  }
  for name in entries {
    let child = path + "/" + name
    @fs.remove_file(child) catch {
      @fs.IOError::IOError(_) => return false
    }
  }
  @fs.remove_dir(path) catch {
    @fs.IOError::IOError(_) => return false
  }
  true
}
