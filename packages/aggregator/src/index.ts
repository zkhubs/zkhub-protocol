import { Proof, ProofMetadata, computeCommitment } from '@zkhub/core';

export type AggregatedProof = {
  id: string;
  proofs: Proof[];
  aggregatedCommitment: string;
  metadata: ProofMetadata & { aggregatedAt: string };
};

export function aggregateProofs(proofs: Proof[], metadata: ProofMetadata): AggregatedProof {
  // Simple off-chain aggregation: concatenate commitments and compute a new commitment.
  const commitments = proofs.map((p) => computeCommitment(p.proofData)).join('|');
  const aggId = computeCommitment(commitments);
  return {
    id: aggId,
    proofs,
    aggregatedCommitment: aggId,
    metadata: { ...metadata, aggregatedAt: new Date().toISOString() },
  };
}

export default aggregateProofs;
