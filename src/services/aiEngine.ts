// AI Demand & Spoilage Recommendation Engine
// Provides dynamic demand estimates, spoilage risk scoring, and pricing advice

export interface AIDemandRecommendation {
  cropCategory: string;
  targetCity: string;
  expectedDemandKg: number;
  currentListedSupplyKg: number;
  balanceStatus: 'DEFICIT' | 'BALANCED' | 'SURPLUS';
  recommendedPricePerKg: number;
  spoilageRisk: 'LOW' | 'MEDIUM' | 'HIGH';
  freshnessWindowDaysRemaining: number;
  recommendedAction: string;
  confidenceScore: number; // 0-100%
  seasonalTempFactor: number;
}

export class AIDemandEngine {
  /**
   * Generates AI Demand & Pricing analysis for a specific batch
   */
  public static analyzeBatchDemand(
    productName: string,
    category: string,
    quantityKg: number,
    harvestDateStr: string,
    currentPricePerKg: number,
    cityTarget: string = 'Kolkata Metro',
    ambientTemperatureCelsius: number = 32
  ): AIDemandRecommendation {
    const harvestDate = new Date(harvestDateStr);
    const now = new Date();
    const daysSinceHarvest = Math.max(0, Math.floor((now.getTime() - harvestDate.getTime()) / (1000 * 60 * 60 * 24)));

    // Ambient temperature factor scaling (temperatures > 30°C reduce shelf-life window)
    const tempFactor = ambientTemperatureCelsius > 30 ? 0.85 : 1.0;

    // Category perishability windows (days)
    const basePerishabilityLimit: Record<string, number> = {
      'Vegetables': 5,
      'Fruits': 7,
      'Grains': 180,
      'Spices': 365,
      'Dairy': 3
    };

    const maxDays = Math.round((basePerishabilityLimit[category] || 7) * tempFactor);
    const daysRemaining = Math.max(0, maxDays - daysSinceHarvest);

    let spoilageRisk: 'LOW' | 'MEDIUM' | 'HIGH' = 'LOW';
    if (daysRemaining <= 2) {
      spoilageRisk = 'HIGH';
    } else if (daysRemaining <= 4) {
      spoilageRisk = 'MEDIUM';
    }

    // Benchmark demand calculations
    const baseDemand: Record<string, number> = {
      'Tomatoes': 450,
      'Organic Rice': 800,
      'Alphonso Mangoes': 300,
      'Potatoes': 1200,
      'Darjeeling Tea': 150
    };

    const expectedDemandKg = baseDemand[productName] || 350;
    const currentSupplyKg = quantityKg;

    let balanceStatus: 'DEFICIT' | 'BALANCED' | 'SURPLUS' = 'BALANCED';
    if (currentSupplyKg > expectedDemandKg * 1.2) {
      balanceStatus = 'SURPLUS';
    } else if (currentSupplyKg < expectedDemandKg * 0.8) {
      balanceStatus = 'DEFICIT';
    }

    // Recommended Price Adjustments
    let recommendedPrice = currentPricePerKg;
    let recommendedAction = 'Maintain current listing parameters.';

    if (spoilageRisk === 'HIGH') {
      recommendedPrice = Math.round(currentPricePerKg * 0.82); // 18% discount
      recommendedAction = 'High spoilage risk detected! Apply 15-20% discount or initiate immediate city hub dispatch.';
    } else if (balanceStatus === 'SURPLUS') {
      recommendedPrice = Math.round(currentPricePerKg * 0.92);
      recommendedAction = 'Supply surplus detected in Kolkata Metro. Promote listing or target neighboring city hub.';
    } else if (balanceStatus === 'DEFICIT') {
      recommendedPrice = Math.round(currentPricePerKg * 1.08);
      recommendedAction = 'High consumer demand detected! Slight price realization upside available (+8%).';
    }

    return {
      cropCategory: category,
      targetCity: cityTarget,
      expectedDemandKg,
      currentListedSupplyKg: currentSupplyKg,
      balanceStatus,
      recommendedPricePerKg: recommendedPrice,
      spoilageRisk,
      freshnessWindowDaysRemaining: daysRemaining,
      recommendedAction,
      confidenceScore: 94,
      seasonalTempFactor: tempFactor
    };
  }

  /**
   * Transparent Economics Calculator
   */
  public static calculatePricingBreakdown(customerPricePerKg: number) {
    const farmerRealization = Math.round(customerPricePerKg * 0.85 * 100) / 100; // 85%
    const logisticsCost = Math.round(customerPricePerKg * 0.10 * 100) / 100;      // 10%
    const protocolFee = Math.round((customerPricePerKg - farmerRealization - logisticsCost) * 100) / 100; // 5%

    return {
      customerPricePerKg,
      farmerRealization,
      logisticsCost,
      protocolFee,
      farmerSharePercent: 85,
      logisticsSharePercent: 10,
      protocolSharePercent: 5
    };
  }
}
