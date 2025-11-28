import { describe, it, expect } from 'vitest';
import { computeCommitment } from '../src';

describe('core computeCommitment', () => {
  it('computes hex sha256 for a string', () => {
    const c = computeCommitment('hello');
    expect(c).toBeTruthy();
    expect(c.length).toBe(64);
  });
});
