import { describe, it, expect } from 'vitest';
import { AIDemandEngine } from '../src/services/aiEngine';

describe('FarmTrace Transparent Pricing Engine', () => {
  it('should calculate 85% farmer realization, 10% logistics, and 5% protocol fee correctly', () => {
    const customerPricePerKg = 40;
    const breakdown = AIDemandEngine.calculatePricingBreakdown(customerPricePerKg);

    expect(breakdown.customerPricePerKg).toBe(40);
    expect(breakdown.farmerRealization).toBe(34);  // 85% of 40 = 34
    expect(breakdown.logisticsCost).toBe(4);       // 10% of 40 = 4
    expect(breakdown.protocolFee).toBe(2);         // 5% of 40 = 2

    // Sum verification
    const sum = breakdown.farmerRealization + breakdown.logisticsCost + breakdown.protocolFee;
    expect(sum).toBe(customerPricePerKg);
  });
});
