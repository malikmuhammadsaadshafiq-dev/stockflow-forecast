import { NextRequest } from 'next/server';
import { z } from 'zod';
import { analyzeARTimeline } from '@/lib/services/ar-ap-analyzer';
import { createApiResponse, createErrorResponse, parseInputData } from '@/lib/utils';

const requestSchema = z.object({
  input: z.string().min(1, 'Input data is required'),
  options: z.object({
    currentBalance: z.number().default(0),
    currentDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD').optional(),
    quickBooksData: z.object({
      invoices: z.array(z.object({
        dueDate: z.string(),
        amount: z.number().positive(),
        probability: z.number().min(0).max(1).optional(),
        customer: z.string().optional(),
      })).optional(),
      bills: z.array(z.object({
        dueDate: z.string(),
        amount: z.number().positive(),
        vendor: z.string().optional(),
      })).optional(),
    }).optional(),
    xeroData: z.object({
      receivables: z.array(z.object({
        dueDate: z.string(),
        amount: z.number().positive(),
      })).optional(),
      payables: z.array(z.object({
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
    
    // Parse input string (JSON or CSV)
    const parsedInput = parseInputData(validated.input);
    
    // Merge data sources
    const options = validated.options || {};
    
    // Extract AR items from various formats
    let arItems: any[] = [];
    let apItems: any[] = [];
    
    if (options.quickBooksData) {
      arItems = [...arItems, ...(options.quickBooksData.invoices || [])];
      apItems = [...apItems, ...(options.quickBooksData.bills || [])];
    }
    
    if (options.xeroData) {
      arItems = [...arItems, ...(options.xeroData.receivables || [])];
      apItems = [...apItems, ...(options.xeroData.payables || [])];
    }
    
    // Check parsed input for data
    if (Array.isArray(parsedInput)) {
      // Assume mixed or detect by type field
      parsedInput.forEach((item: any) => {
        if (item.type === 'AR' || item.amount > 0) {
          arItems.push({
            dueDate: item.dueDate || item.date,
            amount: Math.abs(item.amount),
            probability: item.probability,
            customer: item.customer || item.name,
          });
        } else {
          apItems.push({
            dueDate: item.dueDate || item.date,
            amount: Math.abs(item.amount),
            vendor: item.vendor || item.name,
          });
        }
      });
    } else if (parsedInput.arItems || parsedInput.apItems) {
      arItems = [...arItems, ...(parsedInput.arItems || [])];
      apItems = [...apItems, ...(parsedInput.apItems || [])];
    }
    
    if (arItems.length === 0 && apItems.length === 0) {
      return createErrorResponse(
        'No AR or AP data provided. Please provide QuickBooks, Xero, or raw timeline data.',
        'MISSING_DATA',
        400
      );
    }
    
    const result = analyzeARTimeline(
      arItems,
      apItems,
      options.currentBalance || 0,
      options.currentDate
    );
    
    return createApiResponse(result, result.dailyProjections.length, startTime);
    
  } catch (error) {
    if (error instanceof z.ZodError) {
      return createErrorResponse(
        `Validation failed: ${error.errors.map(e => `${e.path.join('.')}: ${e.message}`).join(', ')}`,
        'VALIDATION_ERROR',
        400
      );
    }
    
    console.error('AR/AP Timeline Analyzer Error:', error);
    return createErrorResponse(
      'Internal server error processing timeline analysis',
      'INTERNAL_ERROR',
      500
    );
  }
}
