import { NextResponse } from 'next/server';

export function createApiResponse<T>(data: T, recordCount?: number, startTime?: number): Response {
  const headers = new Headers();
  headers.set('X-RateLimit-Limit', '100');
  headers.set('X-RateLimit-Remaining', '99');
  headers.set('X-RateLimit-Reset', new Date(Date.now() + 3600000).toISOString());
  headers.set('Content-Type', 'application/json');
  
  const processingTime = startTime ? Date.now() - startTime : 0;
  
  return NextResponse.json(
    {
      result: data,
      metadata: {
        timestamp: new Date().toISOString(),
        processingTimeMs: processingTime,
        version: '1.0.0',
        recordCount,
      },
    },
    { headers }
  );
}

export function createErrorResponse(error: string, code: string, status: number = 400): Response {
  const headers = new Headers();
  headers.set('Content-Type', 'application/json');
  headers.set('X-RateLimit-Limit', '100');
  headers.set('X-RateLimit-Remaining', '99');
  
  return NextResponse.json(
    {
      error,
      code,
    },
    { status, headers }
  );
}

export function calculateDateDiff(date1: string, date2: string): number {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  return Math.floor((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
}

export function addDays(date: string, days: number): string {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function parseInputData(input: string): any {
  try {
    return JSON.parse(input);
  } catch {
    // Try CSV parsing
    const lines = input.split('\n').filter(line => line.trim());
    if (lines.length > 1) {
      const headers = lines[0].split(',').map(h => h.trim());
      return lines.slice(1).map(line => {
        const values = line.split(',');
        const obj: any = {};
        headers.forEach((header, index) => {
          const val = values[index]?.trim();
          obj[header] = isNaN(Number(val)) ? val : Number(val);
        });
        return obj;
      });
    }
    return { raw: input };
  }
}
