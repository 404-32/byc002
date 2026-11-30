// Copyright 2026 GridDiagnose contributors
// SPDX-License-Identifier: Apache-2.0

#include "moonbit.h"

#include <errno.h>
#include <stdint.h>
#include <stdlib.h>
#include <string.h>

#ifdef _WIN32
#include <fcntl.h>
#include <io.h>
#include <windows.h>
#else
#include <fcntl.h>
#include <libgen.h>
#include <sys/stat.h>
#include <unistd.h>
#endif

enum {
  GRIDDIAGNOSE_PUBLISH_OK = 0,
  GRIDDIAGNOSE_PUBLISH_SYNC_FAILED = 1,
  GRIDDIAGNOSE_PUBLISH_EXISTS = 2,
  GRIDDIAGNOSE_PUBLISH_FAILED = 3,
};

#ifdef _WIN32

static wchar_t *griddiagnose_windows_string(moonbit_string_t value) {
  int32_t length = Moonbit_array_length(value);
  wchar_t *result = (wchar_t *)malloc(((size_t)length + 1) * sizeof(wchar_t));
  if (result == NULL) {
    return NULL;
  }
  memcpy(result, value, (size_t)length * sizeof(wchar_t));
  result[length] = L'\0';
  return result;
}

MOONBIT_FFI_EXPORT int32_t
griddiagnose_sync_staged_output(moonbit_string_t staged_path) {
  wchar_t *staged = griddiagnose_windows_string(staged_path);
  if (staged == NULL) {
    free(staged);
    return GRIDDIAGNOSE_PUBLISH_FAILED;
  }

  HANDLE staged_handle =
      CreateFileW(staged, GENERIC_READ | GENERIC_WRITE,
                  FILE_SHARE_READ | FILE_SHARE_WRITE | FILE_SHARE_DELETE, NULL,
                  OPEN_EXISTING, FILE_ATTRIBUTE_NORMAL, NULL);
  if (staged_handle == INVALID_HANDLE_VALUE) {
    free(staged);
    return GRIDDIAGNOSE_PUBLISH_SYNC_FAILED;
  }
  if (!FlushFileBuffers(staged_handle)) {
    CloseHandle(staged_handle);
    free(staged);
    return GRIDDIAGNOSE_PUBLISH_SYNC_FAILED;
  }
  CloseHandle(staged_handle);
  free(staged);
  return GRIDDIAGNOSE_PUBLISH_OK;
}

MOONBIT_FFI_EXPORT int32_t
griddiagnose_publish_synced_output(moonbit_string_t staged_path,
                                   moonbit_string_t target_path) {
  wchar_t *staged = griddiagnose_windows_string(staged_path);
  wchar_t *target = griddiagnose_windows_string(target_path);
  if (staged == NULL || target == NULL) {
    free(staged);
    free(target);
    return GRIDDIAGNOSE_PUBLISH_FAILED;
  }

  // MoveFileEx without REPLACE_EXISTING is the Windows no-overwrite publish.
  // WRITE_THROUGH waits for the directory update before returning.
  if (!MoveFileExW(staged, target, MOVEFILE_WRITE_THROUGH)) {
    DWORD error = GetLastError();
    free(staged);
    free(target);
    if (error == ERROR_FILE_EXISTS || error == ERROR_ALREADY_EXISTS) {
      return GRIDDIAGNOSE_PUBLISH_EXISTS;
    }
    return GRIDDIAGNOSE_PUBLISH_FAILED;
  }

  free(staged);
  free(target);
  return GRIDDIAGNOSE_PUBLISH_OK;
}

#else

static void griddiagnose_utf16_to_utf8_pair(const uint16_t *source,
                                            int32_t length, char *target) {
  int32_t input = 0;
  char *output = target;
  while (input < length) {
    uint32_t codepoint = source[input++];
    if (codepoint >= 0xD800 && codepoint <= 0xDBFF && input < length) {
      uint32_t low = source[input];
      if (low >= 0xDC00 && low <= 0xDFFF) {
        input += 1;
        codepoint = 0x10000 + ((codepoint - 0xD800) << 10) + (low - 0xDC00);
      }
    }
    if (codepoint <= 0x7F) {
      *output++ = (char)codepoint;
    } else if (codepoint <= 0x7FF) {
      *output++ = (char)(0xC0 | (codepoint >> 6));
      *output++ = (char)(0x80 | (codepoint & 0x3F));
    } else if (codepoint <= 0xFFFF) {
      *output++ = (char)(0xE0 | (codepoint >> 12));
      *output++ = (char)(0x80 | ((codepoint >> 6) & 0x3F));
      *output++ = (char)(0x80 | (codepoint & 0x3F));
    } else {
      *output++ = (char)(0xF0 | (codepoint >> 18));
      *output++ = (char)(0x80 | ((codepoint >> 12) & 0x3F));
      *output++ = (char)(0x80 | ((codepoint >> 6) & 0x3F));
      *output++ = (char)(0x80 | (codepoint & 0x3F));
    }
  }
  *output = '\0';
}

static char *griddiagnose_unix_string(moonbit_string_t value) {
  int32_t length = Moonbit_array_length(value);
  char *result = (char *)malloc(((size_t)length * 4 + 1) * sizeof(char));
  if (result == NULL) {
    return NULL;
  }
  griddiagnose_utf16_to_utf8_pair(value, length, result);
  return result;
}

static int griddiagnose_sync_file(const char *path) {
  int fd = open(path, O_RDONLY);
  if (fd < 0) {
    return -1;
  }
  int result = fsync(fd);
  close(fd);
  return result;
}

static void griddiagnose_sync_parent(const char *path) {
  char *copy = strdup(path);
  if (copy == NULL) {
    return;
  }
  char *parent = dirname(copy);
  int flags = O_RDONLY;
#ifdef O_DIRECTORY
  flags |= O_DIRECTORY;
#endif
  int fd = open(parent, flags);
  if (fd >= 0) {
    (void)fsync(fd);
    close(fd);
  }
  free(copy);
}

MOONBIT_FFI_EXPORT int32_t
griddiagnose_sync_staged_output(moonbit_string_t staged_path) {
  char *staged = griddiagnose_unix_string(staged_path);
  if (staged == NULL) {
    free(staged);
    return GRIDDIAGNOSE_PUBLISH_FAILED;
  }
  if (griddiagnose_sync_file(staged) != 0) {
    free(staged);
    return GRIDDIAGNOSE_PUBLISH_SYNC_FAILED;
  }
  free(staged);
  return GRIDDIAGNOSE_PUBLISH_OK;
}

MOONBIT_FFI_EXPORT int32_t
griddiagnose_publish_synced_output(moonbit_string_t staged_path,
                                   moonbit_string_t target_path) {
  char *staged = griddiagnose_unix_string(staged_path);
  char *target = griddiagnose_unix_string(target_path);
  if (staged == NULL || target == NULL) {
    free(staged);
    free(target);
    return GRIDDIAGNOSE_PUBLISH_FAILED;
  }
  if (link(staged, target) != 0) {
    int saved = errno;
    free(staged);
    free(target);
    if (saved == EEXIST) {
      return GRIDDIAGNOSE_PUBLISH_EXISTS;
    }
    return GRIDDIAGNOSE_PUBLISH_FAILED;
  }
  // The target already references the fully synchronized inode. A crash after
  // link() but before unlink() leaves only a harmless additional name.
  (void)unlink(staged);
  griddiagnose_sync_parent(target);
  free(staged);
  free(target);
  return GRIDDIAGNOSE_PUBLISH_OK;
}

#endif
