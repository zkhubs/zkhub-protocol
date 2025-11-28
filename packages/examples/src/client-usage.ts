import ZkHubClient, { buildVerifyInstruction } from '@zkhub/client';

async function main() {
  const client = new ZkHubClient('devnet');
  const dummyProof = { id: 'p1', proofData: new Uint8Array([1,2,3]), publicSignals: {} } as any;
  const metadata = { createdAt: new Date().toISOString(), prover: 'examples', network: 'devnet' };
  console.log('Client ready; buildVerifyInstruction usage example in code.');
}

main();
