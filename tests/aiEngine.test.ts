import { describe, it, expect } from 'vitest';
import { AIDemandEngine } from '../src/services/aiEngine';

describe('AI Demand & Spoilage Recommendation Engine', () => {
  it('should flag high spoilage risk when harvest date is near limit', () => {
    const oldHarvestDate = new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const analysis = AIDemandEngine.analyzeBatchDemand(
      'Fresh Vine Tomatoes',
      'Vegetables',
      400,
      oldHarvestDate,
      40,
      'Kolkata Metro'
    );

    expect(analysis.spoilageRisk).toBe('HIGH');
    expect(analysis.recommendedPricePerKg).toBeLessThan(40);
    expect(analysis.recommendedAction).toContain('High spoilage risk');
  });

  it('should detect supply deficit and recommend price premium', () => {
    const freshHarvestDate = new Date().toISOString().slice(0, 10);
    const analysis = AIDemandEngine.analyzeBatchDemand(
      'Alphonso Mangoes',
      'Fruits',
      50, // Low supply vs 300 base demand
      freshHarvestDate,
      180,
      'Kolkata Metro'
    );

    expect(analysis.balanceStatus).toBe('DEFICIT');
    expect(analysis.recommendedPricePerKg).toBeGreaterThan(180);
  });

  it('should apply temperature acceleration factor for high ambient heat', () => {
    const harvestDate = new Date().toISOString().slice(0, 10);
    const analysisHighHeat = AIDemandEngine.analyzeBatchDemand(
      'Fresh Vine Tomatoes',
      'Vegetables',
      400,
      harvestDate,
      40,
      'Kolkata Metro',
      38 // High temperature 38°C
    );

    expect(analysisHighHeat.seasonalTempFactor).toBe(0.85);
  });
});
