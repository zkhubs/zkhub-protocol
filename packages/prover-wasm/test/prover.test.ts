import { describe, it, expect } from 'vitest';
import { WasmProver } from '../src';

describe('WasmProver', () => {
  it('generates a proof object', async () => {
    const p = new WasmProver();
    const proof = await p.generateProof({ a: 1 });
    expect(proof).toBeTruthy();
    expect(typeof proof.id).toBe('string');
  });
});
