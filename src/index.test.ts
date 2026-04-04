import { describe, it, expect } from 'vitest';
import { humanBytes } from './index';

describe('humanBytes', () => {
  it('should correctly convert small bytes', () => {
    expect(humanBytes(0)).toBe('0 Bytes');
    expect(humanBytes(500)).toBe('500 Bytes');
  });

  it('should correctly convert larger units', () => {
    expect(humanBytes(1000)).toBe('1 KB');
    expect(humanBytes(1500)).toBe('1.5 KB');
    expect(humanBytes(1000000)).toBe('1 MB');
    expect(humanBytes(1234567, 2)).toBe('1.23 MB');
  });

  it('should handle decimal precision correctly', () => {
    expect(humanBytes(1234567, 0)).toBe('1 MB');
    expect(humanBytes(1234567, 3)).toBe('1.235 MB');
  });

  it('should handle edge cases (0, NaN, negatives, etc)', () => {
    expect(humanBytes(-1)).toBe('0 Bytes');
    expect(humanBytes(Number.NaN)).toBe('0 Bytes');
    expect(humanBytes(Number.POSITIVE_INFINITY)).toBe('0 Bytes');
  });

  it('should support up to Yottabytes (YB) and beyond', () => {
    const oneYB = Math.pow(1000, 8);
    expect(humanBytes(oneYB)).toBe('1 YB');
    
    const beyondYB = Math.pow(1000, 8) * 1500;
    expect(humanBytes(beyondYB)).toBe('1500 YB');
  });
});
