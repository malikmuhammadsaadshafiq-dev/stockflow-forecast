import { NextRequest } from 'next/server';
import { z } from 'zod';
import { predictCashCrunches } from '@/lib/services/cash-crunch-predictor';
import { analyzeARTimeline } from '@/lib/services/ar-ap-analyzer';
import { createApiResponse, createErrorResponse, parseInputData } from '@/lib/utils';

const requestSchema = z.object({
  input: z.string().min(1, 'Input data is required'),
  options: z.object({
    currentBalance: z.number().default(0),
    thresholds: z.object({
      warning: z.number().default(5000),
      critical: z.number().default(0),
    }).optional(),
    inventoryBurden: z.number().min(0).max(100).default(50),
    arDelayRisk: z.number().min(0).max(100).default(30),
    timeline: z.object({
      arItems: z.array(z.object({
        dueDate: z.string(),
        amount: z.number().positive(),
        probability: z.number().min(0).max(1).optional(),
      })).optional(),
      apItems: z.array(z.object({
        dueDate: z.string(),
        amount: z.number().positive(),
      })).optional(),
    }).optional(),
  }).optional(),
});

export async function POST(request: NextRequest) {
  const startTime = Date.now();
  
  try {
    const body = await request.json();
    const validated = requestSchema.parse(body);
    
    const parsedInput = parseInputData(validated.input);
    const options = validated.options || {};
    
    // Extract timeline data
    let arItems: any[] = [];
    let apItems: any[] = [];
    
    if (options.timeline) {
      arItems = options.timeline.arItems || [];
      apItems = options.timeline.apItems || [];
    }
    
    if (parsedInput.timeline) {
      arItems = [...arItems, ...(parsedInput.timeline.arItems || [])];
      apItems = [...apItems, ...(parsedInput.timeline.apItems || [])];
    }
    
    if (arItems.length === 0 && apItems.length === 0) {
      return createErrorResponse(
        'Timeline data required. Please provide AR and AP items with due dates and amounts.',
        'MISSING_TIMELINE_DATA',
        400
      );
    }
    
    // Generate timeline analysis
    const timeline = analyzeARTimeline(
      arItems,
      apItems,
      options.currentBalance || 0
    );
    
    // Predict crunches
    const crunches = predictCashCrunches(
      timeline,
      options.inventoryBurden || 50,
      options.arDelayRisk || 30,
      {
        warning: options.thresholds?.warning || 5000,
        critical: options.thresholds?.critical || 0,
      }
    );
    
    return createApiResponse(crunches, crunches.length, startTime);
    
  } catch (error) {
    if (error instanceof z.ZodError) {
      return createErrorResponse(
        `Validation failed: ${error.errors.map(e => `${e.path.join('.')}: ${e.message}`).join(', ')}`,
        'VALIDATION_ERROR',
        400
      );
    }
    
    console.error('Cash Crunch Predictor Error:', error);
    return createErrorResponse(
      'Internal server error predicting cash crunches',
      'INTERNAL_ERROR',
      500
    );
  }
}
