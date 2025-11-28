import { sha256 } from '@noble/hashes/sha256';

export const SDK_VERSION = '0.1.0';

export type Proof = {
  id: string;
  proofData: Uint8Array;
  publicSignals: Record<string, any>;
};

export type ProofMetadata = {
  createdAt: string; // ISO
  prover: string;
  network: 'devnet' | 'testnet' | 'mainnet' | string;
};

export function computeCommitment(data: Uint8Array | string): string {
  let buf: Uint8Array;
  if (typeof data === 'string') {
    buf = new TextEncoder().encode(data);
  } else {
    buf = data;
  }
  const h = sha256(buf);
  // hex
  return Array.from(h).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export { sha256 };
