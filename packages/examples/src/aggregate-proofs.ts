import { aggregateProofs } from '@zkhub/aggregator';

function main() {
  const p1 = { id: 'a1', proofData: new Uint8Array([1,2,3]), publicSignals: {} } as any;
  const p2 = { id: 'a2', proofData: new Uint8Array([4,5,6]), publicSignals: {} } as any;
  const agg = aggregateProofs([p1, p2], { createdAt: new Date().toISOString(), prover: 'examples', network: 'devnet' });
  console.log('Aggregated:', JSON.stringify(agg, null, 2));
}

main();
