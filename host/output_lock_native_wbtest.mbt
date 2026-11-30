///|
fn native_test_cleanup(path : String) -> Unit {
  @fs.remove_file(path) catch {
    @fs.IOError::IOError(_) => ()
  }
}

///|
test "native staged output is complete and never overwrites" {
  let root = "_build/griddiagnose-native-atomic-test"
  let target = root + "/report.json"
  let stage = target + ".griddiagnose-stage"
  @fs.create_dir(root) catch {
    @fs.IOError::IOError(_) => ()
  }
  native_test_cleanup(target)
  native_test_cleanup(stage)
  let first = "{\"complete\":true}\n"
  assert_true(write_new_atomic_file(target, first))
  assert_eq(
    @fs.read_file_to_string(target) catch {
      @fs.IOError::IOError(_) => ""
    },
    first,
  )
  assert_true(!@fs.path_exists(stage))
  assert_true(!write_new_atomic_file(target, "{\"replacement\":true}\n"))
  assert_eq(
    @fs.read_file_to_string(target) catch {
      @fs.IOError::IOError(_) => ""
    },
    first,
  )
  native_test_cleanup(target)
}

///|
test "native stage recovery removes only the owned staging name" {
  let root = "_build/griddiagnose-native-recovery-test"
  let target = root + "/report.json"
  let stage = target + ".griddiagnose-stage"
  let neighbor = root + "/report.json.other-stage"
  @fs.create_dir(root) catch {
    @fs.IOError::IOError(_) => ()
  }
  native_test_cleanup(stage)
  native_test_cleanup(neighbor)
  @fs.write_string_to_file(stage, "partial") catch {
    @fs.IOError::IOError(_) => ()
  }
  @fs.write_string_to_file(neighbor, "unowned") catch {
    @fs.IOError::IOError(_) => ()
  }
  assert_true(recover_abandoned_output_stages(target))
  assert_true(!@fs.path_exists(stage))
  assert_true(@fs.path_exists(neighbor))
  native_test_cleanup(neighbor)
}

///|
test "native publication hook sees a synchronized stage before target" {
  let root = "_build/griddiagnose-native-hook-test"
  let target = root + "/report.json"
  let stage = target + ".griddiagnose-stage"
  @fs.create_dir(root) catch {
    @fs.IOError::IOError(_) => ()
  }
  native_test_cleanup(target)
  native_test_cleanup(stage)
  let mut stage_seen = false
  let mut target_seen = false
  let content = "{\"hooked\":true}\n"
  assert_true(
    write_new_atomic_file_with_hook(target, content, fn() {
      stage_seen = @fs.path_exists(stage)
      target_seen = @fs.path_exists(target)
    }),
  )
  assert_true(stage_seen)
  assert_true(!target_seen)
  assert_eq(
    @fs.read_file_to_string(target) catch {
      @fs.IOError::IOError(_) => ""
    },
    content,
  )
  native_test_cleanup(target)
}
