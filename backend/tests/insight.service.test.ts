import { describe, expect, it } from '@jest/globals';
import { computeCountryInsights } from '../src/services/insight.service';

describe('computeCountryInsights', () => {
  it('computes min max avg and median', () => {
    const rows = [
      { salary: 10 },
      { salary: 20 },
      { salary: 30 },
      { salary: 40 }
    ];

    const result = computeCountryInsights(rows);

    expect(result.minSalary).toBe(10);
    expect(result.maxSalary).toBe(40);
    expect(result.avgSalary).toBe(25);
    expect(result.medianSalary).toBe(25);
  });
});
