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
