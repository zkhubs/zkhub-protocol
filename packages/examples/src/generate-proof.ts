import { WasmProver } from '@zkhub/prover-wasm';

async function main() {
  const prover = new WasmProver();
  const proof = await prover.generateProof({ secret: 42 });
  console.log('Generated proof:', JSON.stringify({ id: proof.id, publicSignals: proof.publicSignals }));
}

main().catch((e) => { console.error(e); process.exit(1); });
