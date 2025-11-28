import { computeCommitment, Proof, ProofMetadata } from '@zkhub/core';
import {
  Connection,
  clusterApiUrl,
  TransactionInstruction,
  PublicKey,
} from '@solana/web3.js';

export type Network = 'devnet' | 'testnet' | 'mainnet';

export class ZkHubClient {
  connection: Connection;
  network: Network;

  constructor(network: Network = 'devnet', endpoint?: string) {
    this.network = network;
    const url = endpoint || (network === 'mainnet' ? clusterApiUrl('mainnet-beta') : clusterApiUrl('devnet'));
    this.connection = new Connection(url, 'confirmed');
  }

  async getRecentBlockhash() {
    return this.connection.getLatestBlockhash();
  }

  static computeProofCommitment(proof: Proof) {
    return computeCommitment(proof.proofData);
  }
}

export function buildVerifyInstruction(
  proof: Proof,
  metadata: ProofMetadata,
  signer: PublicKey
): TransactionInstruction {
  // Very small, self-contained instruction builder. Real programs should match on-chain layout.
  const payload = JSON.stringify({ proofId: proof.id, metadata });
  const data = Buffer.concat([Buffer.from(payload), Buffer.from(proof.proofData)]);
  // program id is placeholder; client will replace with actual verifier program id
  const programId = new PublicKey('11111111111111111111111111111111');
  const keys = [
    { pubkey: signer, isSigner: true, isWritable: false },
  ];
  return new TransactionInstruction({ keys, programId, data });
}

export default ZkHubClient;
