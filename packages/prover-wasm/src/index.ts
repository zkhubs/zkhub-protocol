import { Proof, computeCommitment } from '@zkhub/core';
import fs from 'fs/promises';
import path from 'path';

export class WasmProver {
  wasmDir: string;

  constructor(wasmDir?: string) {
    this.wasmDir = wasmDir || path.resolve(__dirname, '..', 'wasm');
  }

  private async loadWasm(): Promise<Uint8Array | null> {
    try {
      const file = path.join(this.wasmDir, 'verifier.wasm');
      const exists = await fs.stat(file).then(() => true).catch(() => false);
      if (!exists) return null;
      const b = await fs.readFile(file);
      return b;
    } catch (e) {
      return null;
    }
  }

  async generateProof(input: Record<string, any>): Promise<Proof> {
    const wasm = await this.loadWasm();
    const payload = JSON.stringify(input || {});
    const data = new TextEncoder().encode(payload + Date.now().toString());
    const id = computeCommitment(data);
    const proof: Proof = {
      id,
      proofData: wasm || data,
      publicSignals: { producedBy: 'WasmProver', inputLen: Object.keys(input || {}).length },
    };
    return proof;
  }
}

export default WasmProver;
