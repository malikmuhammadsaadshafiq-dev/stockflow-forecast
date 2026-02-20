import { NextRequest } from 'next/server';
import { z } from 'zod';
import { generateNegotiationProposal } from '@/lib/services/vendor-negotiation';
import { createApiResponse, createErrorResponse, parseInputData } from '@/lib/utils';

const vendorSchema = z.object({
  vendorId: z.string(),
  name: z.string().min(1),
  relationshipScore: z.number().min(0).max(100),
  avgPaymentDelay: z.number().min(0),
  totalSpend: z.number().min(0),
  industry: z.string(),
  standardTerms: z.number().int().positive(),
});

const requestSchema = z.object({
  input: z.string().min(1, 'Input data is required'),
  options: z.object({
    vendor: vendorSchema,
    currentCashPosition: z.number(),
    outstandingPayable: z.number().positive(),
    requestedExtension: z.number().int().positive().default(30),
    industryStandards: z.object({
      avgTerms: z.number().int().positive().default(30),
      maxTerms: z.number().int().positive().default(90),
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
    
    // Extract vendor data
    let vendorData = options.vendor;
    
    if (!vendorData && parsedInput.vendor) {
      vendorData = parsedInput.vendor;
    }
    
    if (!vendorData) {
      return createErrorResponse(
        'Vendor data required. Please provide vendor details including relationship score, history, and industry.',
        'MISSING_VENDOR_DATA',
        400
      );
    }
    
    // Validate financial data
    const cashPosition = options.currentCashPosition ?? parsedInput.currentCashPosition;
    const outstandingPayable = options.outstandingPayable ?? parsedInput.outstandingPayable;
    
    if (typeof cashPosition !== 'number' || typeof outstandingPayable !== 'number') {
      return createErrorResponse(
        'Current cash position and outstanding payable amounts are required as numbers.',
        'MISSING_FINANCIAL_DATA',
        400
      );
    }
    
    if (outstandingPayable <= 0) {
      return createErrorResponse(
        'Outstanding payable must be greater than zero.',
        'INVALID_PAYABLE_AMOUNT',
        400
      );
    }
    
    const result = generateNegotiationProposal(
      vendorData,
      cashPosition,
      outstandingPayable,
      options.requestedExtension || parsedInput.requestedExtension || 30,
      options.industryStandards || parsedInput.industryStandards || { avgTerms: 30, maxTerms: 90 }
    );
    
    return createApiResponse(result, 1, startTime);
    
  } catch (error) {
    if (error instanceof z.ZodError) {
      return createErrorResponse(
        `Validation failed: ${error.errors.map(e => `${e.path.join('.')}: ${e.message}`).join(', ')}`,
        'VALIDATION_ERROR',
        400
      );
    }
    
    console.error('Vendor Negotiation Generator Error:', error);
    return createErrorResponse(
      'Internal server error generating negotiation proposal',
      'INTERNAL_ERROR',
      500
    );
  }
}
