import { describe, it, expect } from 'vitest';
import { ZkHubClient } from '../src';

describe('ZkHubClient', () => {
  it('constructs and has connection', () => {
    const c = new ZkHubClient('devnet');
    expect(c.connection).toBeTruthy();
  });
});
