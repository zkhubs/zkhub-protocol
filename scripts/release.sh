#!/usr/bin/env bash
set -euo pipefail

echo "Building monorepo..."
pnpm -w run build

echo "Running tests..."
pnpm -w run test

echo "Release prep completed. Review artifacts in each package's dist/ folder."
