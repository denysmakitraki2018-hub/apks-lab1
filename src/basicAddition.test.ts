import { describe, expect, it } from 'vitest';
import { BasicAddition } from './basicAddition';

describe('BasicAddition', () => {
  it('adds positive integers', () => {
    expect(BasicAddition(2, 3)).toBe(5);
  });

  it('adds zero and negative arguments', () => {
    expect(BasicAddition(0, -4)).toBe(-4);
  });
});
