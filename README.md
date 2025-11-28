# **zkHub SDK Monorepo**
![ZkLabs banner](public/banner.jpg) 

- **Purpose:** A production-ready TypeScript pnpm monorepo for the zkHub SDK and tools.
- **Location:** Root workspace at `YOUR_DIRECTORY_PATH\zkHub`.

**Packages**
- **`@zkhub/core`:** Core types and utilities (proof models, hashing/commitments).
- **`@zkhub/client`:** Client helpers and instruction builders (Solana integration examples).
- **`@zkhub/prover-wasm`:** WASM-based prover loader and helpers, includes `wasm/` assets.
- **`@zkhub/aggregator`:** Utilities to aggregate multiple proofs.
- **`@zkhub/cli`:** Developer CLI that exposes `prove` and `aggregate` commands.
- **`@zkhub/examples`:** Small example scripts demonstrating usage.

**Quickstart**
- **Prerequisites:** `pnpm` (v7+ recommended) and Node.js (v18+ recommended).
- **Install dependencies (root workspace):**

```powershell
pnpm -w install
```

- **Build all packages:**

```powershell
pnpm -w run build
```

- **Run tests:**

```powershell
pnpm -w run test
```

**Development notes**
- **TypeScript:** Project references are used. Each package has its own `tsconfig.json` with `rootDir: ./src` and `outDir: ./dist`.
- **Build:** Packages use `tsup` to produce ESM/CJS builds and declaration files.
- **WASM:** `packages/prover-wasm/wasm` contains placeholder assets and a copy script to ensure `dist/wasm` contains the runtime `.wasm`.

**CI & Deployment**
- CI workflow: see `.github/workflows/ci.yml` for lint/build/test steps.
- Deployment guide: see `DEPLOYMENT_GUIDE.md` at the repository root for release and publishing instructions.

**Troubleshooting**
- If you see `File is not under 'rootDir'` errors, try removing stale `.tsbuildinfo` files and rebuilding:

```powershell
# from repository root
del /s /q "**\.tsbuildinfo"
pnpm -w run build
```

- If you prefer PowerShell-safe removal (Windows PowerShell):

```powershell
Get-ChildItem -Path . -Filter "*.tsbuildinfo" -Recurse | Remove-Item -Force
pnpm -w run build
```

**Next steps**
- Run the install/build commands above. If you hit errors, paste the terminal output here and I'll fix any remaining config or code issues.
- Optionally I can add per-package `README.md` files or remove the duplicate `zkhub-sdk` subtree if you want a single authoritative tree.

**References**
- `pnpm-workspace.yaml` — workspace manifest
- `tsconfig.base.json` and root `tsconfig.json` — project refs
- `DEPLOYMENT_GUIDE.md` — release and publishing
