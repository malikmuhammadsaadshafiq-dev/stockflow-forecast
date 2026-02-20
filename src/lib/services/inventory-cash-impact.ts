import { InventoryItem, CashImpactPrediction } from '@/lib/types';
import { addDays } from '@/lib/utils';

export function calculateInventoryCashImpact(
  inventory: InventoryItem[],
  currentDate: string = new Date().toISOString().split('T')[0]
): CashImpactPrediction {
  // Algorithm: Exponential decay sell-through model
  // Assumes sell-through follows exponential distribution: P(sale) = 1 - e^(-λt)
  // where λ is the sell-through rate
  
  let day30Total = 0;
  let day60Total = 0;
  let day90Total = 0;
  
  const breakdown = [];
  let totalConfidence = 0;
  
  inventory.forEach(item => {
    const daysSincePurchase = Math.floor(
      (new Date(currentDate).getTime() - new Date(item.purchaseDate).getTime()) / 
      (1000 * 60 * 60 * 24)
    );
    
    // Adjust sell-through rate based on aging (older inventory sells slower)
    const ageFactor = Math.max(0.5, 1 - (daysSincePurchase / 365));
    const adjustedRate = item.historicalSellThroughRate * ageFactor;
    
    // Exponential decay cumulative distribution
    // Probability of sale by day t: 1 - e^(-λt)
    const prob30 = 1 - Math.exp(-adjustedRate * 1); // 30 days = 1 month unit
    const prob60 = 1 - Math.exp(-adjustedRate * 2);
    const prob90 = 1 - Math.exp(-adjustedRate * 3);
    
    const cashValue = item.purchaseCost * item.quantity;
    
    const conversion30 = cashValue * prob30;
    const conversion60 = cashValue * prob60;
    const conversion90 = cashValue * prob90;
    
    day30Total += conversion30;
    day60Total += conversion60;
    day90Total += conversion90;
    
    // Confidence based on data quality
    const dataPoints = Math.max(1, item.historicalSellThroughRate * 10);
    const confidence = Math.min(0.95, 0.3 + (dataPoints / 20));
    totalConfidence += confidence;
    
    breakdown.push({
      inventoryId: item.id,
      projectedConversion: Math.round(conversion90 * 100) / 100,
      date: addDays(currentDate, 90),
    });
  });
  
  const avgConfidence = inventory.length > 0 ? totalConfidence / inventory.length : 0;
  
  return {
    day30: Math.round(day30Total * 100) / 100,
    day60: Math.round(day60Total * 100) / 100,
    day90: Math.round(day90Total * 100) / 100,
    confidence: Math.round(avgConfidence * 100) / 100,
    breakdown,
  };
}
