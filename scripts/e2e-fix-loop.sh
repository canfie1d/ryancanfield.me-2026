#!/usr/bin/env bash
# E2E fix loop: run full suite or only last-failed tests.
# Usage:
#   ./scripts/e2e-fix-loop.sh           # Run full suite
#   E2E_LAST_FAILED=1 ./scripts/e2e-fix-loop.sh   # Run only tests that failed last time

set -e

cd "$(dirname "$0")/.."

if [ -n "${E2E_LAST_FAILED}" ]; then
  # Only use --last-failed if we have failed tests from a prior run.
  # .last-run.json with empty failedTests happens when webServer failed or all passed.
  LAST_RUN="test-results/.last-run.json"
  if [ -f "${LAST_RUN}" ] && [ -s "${LAST_RUN}" ] && grep -qE '"failedTests":\s*\[[^]]' "${LAST_RUN}" 2>/dev/null; then
    echo "Running last-failed tests..."
    npx playwright test --last-failed
    exit 0
  fi
  echo "No failed tests from last run; running full suite instead."
fi

echo "Running full e2e suite..."
npx playwright test
