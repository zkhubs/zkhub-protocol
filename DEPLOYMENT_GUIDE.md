# zkHub SDK Monorepo — Deployment & Integration Guide

This guide explains how to build, test, and deploy the zkhub SDK monorepo, how to compile the example Noir circuit, and how to integrate the WASM prover.

1. Build the SDK

- Install pnpm (if not installed):

```bash
npm install -g pnpm
```

- Bootstrap and install dependencies:

```bash
pnpm -w install
```

- Build the entire monorepo:

```bash
pnpm -w run build
```

Artifacts: Each package outputs a `dist/` folder with CommonJS and ESM bundles (via `tsup`). The `prover-wasm` package will include `dist/wasm/*` containing the wasm assets.

2. Compile the Noir circuit (example)

The `packages/prover-wasm/wasm/verifier.nr` is a simple example Noir circuit. To compile to WASM with Noir toolchain:

```bash
# Example commands (may change across noir versions):
noir build packages/prover-wasm/wasm/verifier.nr --release
noir prove packages/prover-wasm/wasm/verifier.nr --input <input.json>
```

Place the resulting WASM artifact into `packages/prover-wasm/wasm/` and rebuild the package so the artifact is copied into `dist/wasm/`.

3. Integrate WASM Prover

The `WasmProver` class in `@zkhub/prover-wasm` exposes a `generateProof(input)` method which loads a wasm blob from `dist/wasm/` and returns a `Proof` object. You can swap in your own compilation output by placing the compiled wasm and helper files into the `wasm/` folder before building.

4. High-level Solana aggregator & verification steps

- Clients construct a `TransactionInstruction` (using `@zkhub/client.buildVerifyInstruction`) that embeds proof data and metadata into accounts or instruction data.
- On-chain programs should verify the proof using an on-chain verifier tailored to your ZK system (e.g., RISC-Zero verifier). The instruction payload layout is decided by your on-chain program.
- Off-chain aggregator collects multiple `Proof`s, computes an aggregated commitment via `@zkhub/aggregator.aggregateProofs`, and optionally produces a single proof that a verifier program can consume.

5. Security considerations

- Always validate inputs before generating proofs or aggregating — untrusted inputs may lead to incorrect proofs.
- Keep private keys and signing material out of repository and CI. Use secret managers for signing operations in CI/CD.
- Review your WASM artifacts and build provenance; only run wasm you trust.

6. CI/CD recommendations

- Use the provided GitHub Actions workflow to run tests and build on every PR.
- For releases, build artifacts inside a controlled environment (Node 18+, pnpm) and publish package bundles to your registry.
- Sign release artifacts and checksums; store them in a release asset repository.

7. Notes

- This monorepo targets Node 18+.
- Replace example circuits and proof generation logic with your real proving system; the API surface is designed to be replaced with real wasm or external provers.
