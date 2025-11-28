#!/usr/bin/env node
import { Command } from 'commander';
import fs from 'fs';
import { WasmProver } from '@zkhub/prover-wasm';
import { aggregateProofs } from '@zkhub/aggregator';

const program = new Command();

program
  .name('zkhub')
  .description('zkHub CLI for generating and aggregating proofs')
  .version('0.1.0');

program
  .command('prove')
  .description('Generate a proof from JSON input')
  .requiredOption('--input <json>', 'JSON file path')
  .action(async (opts) => {
    const raw = fs.readFileSync(opts.input, 'utf8');
    const input = JSON.parse(raw);
    const p = new WasmProver();
    const proof = await p.generateProof(input);
    console.log(JSON.stringify(proof, null, 2));
  });

program
  .command('aggregate')
  .description('Aggregate proofs from stdin (newline-separated JSON)')
  .action(async () => {
    const chunks: string[] = [];
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (d) => chunks.push(d));
    process.stdin.on('end', async () => {
      const raw = chunks.join('').trim();
      if (!raw) return;
      const proofs = raw
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
        .map((l) => JSON.parse(l));
      const metadata = { createdAt: new Date().toISOString(), prover: 'cli', network: 'devnet' };
      const agg = aggregateProofs(proofs, metadata as any);
      console.log(JSON.stringify(agg, null, 2));
    });
  });

program.parse(process.argv);
