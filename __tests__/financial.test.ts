import { describe, it, expect } from 'vitest';
import {
  calculateNOI,
  calculateCapRate,
  calculateCashOnCash,
  calculateDSCR,
  calculateGRM,
  calculateCapRateSpread,
} from '../lib/calculations/financial';

describe('Financial Calculations', () => {
  it('calculates NOI correctly', () => {
    expect(calculateNOI(10000, 4000)).toBe(6000);
  });

  it('calculates Cap Rate correctly', () => {
    expect(calculateCapRate(60000, 1000000)).toBe(6);
  });

  it('calculates Cash-on-Cash Return correctly', () => {
    expect(calculateCashOnCash(12000, 100000)).toBe(12);
  });

  it('calculates DSCR correctly', () => {
    expect(calculateDSCR(100000, 80000)).toBe(1.25);
  });

  it('calculates GRM correctly', () => {
    expect(calculateGRM(500000, 50000)).toBe(10);
  });

  it('calculates Cap Rate Spread correctly', () => {
    expect(calculateCapRateSpread(6.5, 4.2)).toBe(2.3);
  });
});
