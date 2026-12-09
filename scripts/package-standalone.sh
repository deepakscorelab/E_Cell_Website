#!/usr/bin/env bash
# Builds a self-contained server bundle: esummit27-build.tar.gz
# Run after `NEXT_OUTPUT=standalone npm run build`.
set -euo pipefail
OUT=esummit27-build
rm -rf "$OUT" "$OUT.tar.gz"
cp -r .next/standalone "$OUT"
mkdir -p "$OUT/.next"
cp -r .next/static "$OUT/.next/static"
cp -r public "$OUT/public"
mkdir -p "$OUT/generated" && cp -r generated/prisma "$OUT/generated/prisma"
cp -r prisma "$OUT/prisma"
# Prisma CLI + engines so `migrate deploy` works without downloading anything on the server.
mkdir -p "$OUT/node_modules/@prisma"
cp -r node_modules/prisma "$OUT/node_modules/prisma"
cp -r node_modules/@prisma/. "$OUT/node_modules/@prisma/"
cp -r node_modules/.prisma "$OUT/node_modules/.prisma" 2>/dev/null || true
tar czf "$OUT.tar.gz" "$OUT"
# Small update bundle: only what changes between releases (app code + E-Summit-27 files).
# node_modules, prisma and generated stay as installed from the full bundle.
rm -f esummit27-update.tar.gz
tar czf esummit27-update.tar.gz -C "$OUT" server.js package.json .next public/E-Summit-27
ls -lh "$OUT.tar.gz" esummit27-update.tar.gz
