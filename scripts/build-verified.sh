#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [[ "${SITES_ENV_READY:-}" != "1" ]]; then
  exec "${script_dir}/sites-env.sh" -- "$0" "$@"
fi

command -v timeout >/dev/null || {
  echo "build-verified.sh requires GNU timeout." >&2
  exit 69
}

vinext="${SITES_PROJECT_ROOT}/node_modules/.bin/vinext"
if [[ ! -x "${vinext}" ]]; then
  echo "vinext is unavailable. Run npm run install:ci and wait for it to finish before building." >&2
  exit 69
fi

build_state_dir="${SITES_PROJECT_ROOT}/.sites-runtime"
build_fingerprint_file="${build_state_dir}/build-source.sha256"

source_fingerprint="$(
  git -C "${SITES_PROJECT_ROOT}" ls-files -co --exclude-standard -z \
    | LC_ALL=C sort -z \
    | xargs -0 sha256sum \
    | sha256sum \
    | awk '{print $1}'
)"

if [[ -f "${build_fingerprint_file}" ]] \
  && [[ "$(cat "${build_fingerprint_file}")" == "${source_fingerprint}" ]] \
  && [[ -f "${SITES_PROJECT_ROOT}/dist/server/index.js" ]] \
  && [[ -f "${SITES_PROJECT_ROOT}/dist/.openai/hosting.json" ]]; then
  echo "Reusing the validated build for the exact current source fingerprint."
  "${script_dir}/validate-artifact.sh"
  exit 0
fi

echo "Running bounded vinext build..."
timeout \
  --signal=TERM \
  --kill-after="${SITES_BUILD_KILL_AFTER:-10s}" \
  "${SITES_BUILD_TIMEOUT:-8m}" \
  "${vinext}" build

"${script_dir}/validate-artifact.sh"

mkdir -p "${build_state_dir}"
printf '%s\n' "${source_fingerprint}" > "${build_fingerprint_file}"
