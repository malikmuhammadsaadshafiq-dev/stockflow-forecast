export interface CashFlowEvent {
  date: string;
  amount: number;
  type: 'AR' | 'AP';
  description: string;
  probability?: number;
}

export interface TimelineAnalysis {
  dailyProjections: Array<{
    date: string;
    arIncoming: number;
    apOutgoing: number;
    netImpact: number;
    runningBalance: number;
  }>;
  criticalDates: Array<{
    date: string;
    impact: number;
    type: 'surplus' | 'deficit';
  }>;
  totalAr: number;
  totalAp: number;
  netPosition: number;
}

export interface InventoryItem {
  id: string;
  purchaseDate: string;
  purchaseCost: number;
  quantity: number;
  category: string;
  historicalSellThroughRate: number;
}

export interface CashImpactPrediction {
  day30: number;
  day60: number;
  day90: number;
  confidence: number;
  breakdown: Array<{
    inventoryId: string;
    projectedConversion: number;
    date: string;
  }>;
}

export interface CrunchPrediction {
  period: {
    startDate: string;
    endDate: string;
  };
  severityScore: number;
  severityLevel: 'low' | 'medium' | 'high' | 'critical';
  rootCause: {
    primary: 'inventory_buildup' | 'receivables_delay' | 'payables_concentration' | 'seasonal';
    contribution: number;
    details: string;
  };
  affectedBalance: number;
  durationDays: number;
}

export interface VendorHistory {
  vendorId: string;
  name: string;
  relationshipScore: number;
  avgPaymentDelay: number;
  totalSpend: number;
  industry: string;
  standardTerms: number;
}

export interface NegotiationProposal {
  emailSubject: string;
  emailBody: string;
  pdfContent: string;
  proposedTerms: {
    extensionDays: number;
    partialPayment: number;
    paymentPlan?: string[];
  };
  strategy: string;
  successProbability: number;
}

export interface ApiResponse<T> {
  result: T;
  metadata: {
    timestamp: string;
    processingTimeMs: number;
    version: string;
    recordCount?: number;
  };
}

export interface ErrorResponse {
  error: string;
  code: string;
  details?: unknown;
}
