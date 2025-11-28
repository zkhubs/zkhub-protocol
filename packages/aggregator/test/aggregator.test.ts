import { describe, it, expect } from 'vitest';
import { aggregateProofs } from '../src';

describe('aggregateProofs', () => {
  it('aggregates proofs', () => {
    const p1 = { id: '1', proofData: new Uint8Array([1,2,3]), publicSignals: {} } as any;
    const p2 = { id: '2', proofData: new Uint8Array([4,5,6]), publicSignals: {} } as any;
    const agg = aggregateProofs([p1, p2], { createdAt: new Date().toISOString(), prover: 'x', network: 'devnet' });
    expect(agg.proofs.length).toBe(2);
    expect(agg.aggregatedCommitment).toBeTruthy();
  });
});
