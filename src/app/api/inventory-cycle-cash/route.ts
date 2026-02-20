import { NextRequest } from 'next/server';
import { z } from 'zod';
import { calculateInventoryCashImpact } from '@/lib/services/inventory-cash-impact';
import { createApiResponse, createErrorResponse, parseInputData } from '@/lib/utils';

const inventoryItemSchema = z.object({
  id: z.string(),
  purchaseDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD'),
  purchaseCost: z.number().positive(),
  quantity: z.number().int().positive(),
  category: z.string().default('general'),
  historicalSellThroughRate: z.number().min(0).max(1).default(0.5),
});

const requestSchema = z.object({
  input: z.string().min(1, 'Input data is required'),
  options: z.object({
    currentDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    inventory: z.array(inventoryItemSchema).optional(),
    historicalData: z.object({
      averageDaysToSell: z.number().optional(),
      categoryVelocity: z.record(z.number()).optional(),
    }).optional(),
  }).optional(),
});

export async function POST(request: NextRequest) {
  const startTime = Date.now();
  
  try {
    const body = await request.json();
    const validated = requestSchema.parse(body);
    
    // Parse input data
    const parsedInput = parseInputData(validated.input);
    const options = validated.options || {};
    
    // Collect inventory from various sources
    let inventoryData: any[] = [];
    
    if (options.inventory) {
      inventoryData = [...inventoryData, ...options.inventory];
    }
    
    if (Array.isArray(parsedInput)) {
      inventoryData = [...inventoryData, ...parsedInput];
    } else if (parsedInput.inventory) {
      inventoryData = [...inventoryData, ...parsedInput.inventory];
    }
    
    if (inventoryData.length === 0) {
      return createErrorResponse(
        'No inventory data provided. Please provide inventory items with purchase dates, costs, and sell-through rates.',
        'MISSING_INVENTORY_DATA',
        400
      );
    }
    
    // Validate and normalize inventory items
    const validatedInventory = inventoryData.map((item: any, index: number) => ({
      id: item.id || `inv-${index}-${Date.now()}`,
      purchaseDate: item.purchaseDate || new Date().toISOString().split('T')[0],
      purchaseCost: Number(item.purchaseCost) || 0,
      quantity: Number(item.quantity) || 0,
      category: item.category || 'general',
      historicalSellThroughRate: Math.min(1, Math.max(0.01, Number(item.historicalSellThroughRate) || 0.5)),
    })).filter(item => item.purchaseCost > 0 && item.quantity > 0);
    
    if (validatedInventory.length === 0) {
      return createErrorResponse(
        'No valid inventory items after validation. Ensure items have positive cost and quantity.',
        'INVALID_INVENTORY_DATA',
        400
      );
    }
    
    const result = calculateInventoryCashImpact(
      validatedInventory,
      options.currentDate
    );
    
    return createApiResponse(result, validatedInventory.length, startTime);
    
  } catch (error) {
    if (error instanceof z.ZodError) {
      return createErrorResponse(
        `Validation failed: ${error.errors.map(e => `${e.path.join('.')}: ${e.message}`).join(', ')}`,
        'VALIDATION_ERROR',
        400
      );
    }
    
    console.error('Inventory Cycle Cash Impact Error:', error);
    return createErrorResponse(
      'Internal server error calculating inventory cash impact',
      'INTERNAL_ERROR',
      500
    );
  }
}
