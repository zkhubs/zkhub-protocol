# wasm folder

This folder contains example artifacts for the WASM-based prover integration.

Place your compiled `verifier.wasm` here (for example produced by Noir). The build step copies this folder into `dist/wasm` so it is available at runtime.

Example Noir build (may vary by Noir version):

```bash
noir build verifier.nr --release
# then place resulting wasm in this folder as verifier.wasm
```
