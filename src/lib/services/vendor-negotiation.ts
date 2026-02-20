import { VendorHistory, NegotiationProposal } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';

export function generateNegotiationProposal(
  vendor: VendorHistory,
  currentCashPosition: number,
  outstandingPayable: number,
  requestedExtension: number,
  industryStandards: { avgTerms: number; maxTerms: number }
): NegotiationProposal {
  // Algorithm: Dynamic strategy selection based on relationship and urgency
  const relationshipScore = vendor.relationshipScore;
  const urgencyScore = calculateUrgency(currentCashPosition, outstandingPayable);
  const paymentHistoryScore = Math.max(0, 100 - (vendor.avgPaymentDelay * 2));
  
  // Determine strategy and terms
  let strategy: string;
  let tone: 'formal' | 'collaborative' | 'urgent';
  let extensionDays: number;
  let partialPayment: number;
  
  if (relationshipScore > 80 && urgencyScore < 6) {
    strategy = 'partnership_extension';
    tone = 'collaborative';
    extensionDays = Math.min(requestedExtension + 15, industryStandards.maxTerms);
    partialPayment = outstandingPayable * 0.2;
  } else if (relationshipScore > 60 || paymentHistoryScore > 70) {
    strategy = 'structured_relief';
    tone = 'formal';
    extensionDays = requestedExtension;
    partialPayment = outstandingPayable * 0.4;
  } else {
    strategy = 'immediate_relief';
    tone = 'urgent';
    extensionDays = Math.min(requestedExtension, 21);
    partialPayment = outstandingPayable * 0.1;
  }
  
  const emailSubject = generateSubjectLine(vendor.name, tone, strategy);
  const emailBody = generateEmailBody(
    vendor,
    outstandingPayable,
    extensionDays,
    partialPayment,
    tone,
    currentCashPosition
  );
  
  const pdfContent = generatePDFContent(
    vendor,
    outstandingPayable,
    extensionDays,
    partialPayment,
    strategy
  );
  
  const successProbability = calculateSuccessProbability(
    relationshipScore,
    vendor.avgPaymentDelay,
    extensionDays,
    industryStandards.avgTerms,
    urgencyScore
  );
  
  return {
    emailSubject,
    emailBody,
    pdfContent,
    proposedTerms: {
      extensionDays,
      partialPayment: Math.round(partialPayment * 100) / 100,
      paymentPlan: generatePaymentPlan(outstandingPayable - partialPayment, extensionDays),
    },
    strategy,
    successProbability,
  };
}

function calculateUrgency(cashPosition: number, payable: number): number {
  const ratio = payable / Math.max(Math.abs(cashPosition), 1000);
  return Math.min(10, Math.max(1, ratio * 3));
}

function generateSubjectLine(
  vendorName: string, 
  tone: 'formal' | 'collaborative' | 'urgent',
  strategy: string
): string {
  if (strategy === 'partnership_extension') {
    return `Strategic Partnership: Payment Schedule Optimization Proposal - ${vendorName}`;
  } else if (tone === 'urgent') {
    return `Urgent: Payment Terms Adjustment Request - ${vendorName}`;
  }
  return `Payment Terms Proposal - ${vendorName}`;
}

function generateEmailBody(
  vendor: VendorHistory,
  amount: number,
  extensionDays: number,
  partialPayment: number,
  tone: 'formal' | 'collaborative' | 'urgent',
  cashPosition: number
): string {
  const greeting = tone === 'collaborative' ? 'Dear Valued Partner' : 'Dear Accounts Receivable Team';
  const urgencyContext = cashPosition < 0 
    ? 'due to a temporary cash flow constraint that we are actively resolving' 
    : 'as part of our working capital optimization initiative';
  
  const relationshipContext = vendor.relationshipScore > 75 
    ? `Our ${Math.floor(vendor.totalSpend / 1000)}k+ partnership over time has been built on mutual trust and reliability.` 
    : 'We value our business relationship and aim to maintain transparent communication.';
  
  return `${greeting},

I am writing regarding our outstanding balance of ${formatCurrency(amount)} with ${vendor.name}.

${relationshipContext} ${tone === 'urgent' ? 'We are reaching out to discuss an urgent matter regarding our current payment schedule.' : ''}

We would like to propose the following payment arrangement ${urgencyContext}:

• Immediate Payment: ${formatCurrency(partialPayment)} (${Math.round((partialPayment/amount)*100)}% of outstanding balance)
• Extended Terms: ${extensionDays} additional days
• Revised Due Date: ${new Date(Date.now() + extensionDays * 24 * 60 * 60 * 1000).toLocaleDateString()}
• Remaining Balance: ${formatCurrency(amount - partialPayment)}

This proposal ensures you receive immediate funds while allowing us to maintain operational continuity. We are committed to meeting these revised terms without exception.

${tone === 'collaborative' ? 'We view this as a partnership opportunity to strengthen our long-term collaboration.' : ''}

Please let us know if this arrangement works for your team, or if you would like to discuss alternative terms.

Best regards,
Finance Team

---
Reference: Vendor ${vendor.vendorId} | Terms: Net ${vendor.standardTerms} | History: ${vendor.avgPaymentDelay}d avg delay`;
}

function generatePDFContent(
  vendor: VendorHistory,
  amount: number,
  extensionDays: number,
  partialPayment: number,
  strategy: string
): string {
  return `
OFFICIAL PAYMENT PROPOSAL
Document ID: PROP-${Date.now()}-${vendor.vendorId}

VENDOR INFORMATION:
Name: ${vendor.name}
ID: ${vendor.vendorId}
Industry: ${vendor.industry}
Relationship Score: ${vendor.relationshipScore}/100
Historical Performance: ${vendor.avgPaymentDelay}d avg payment delay

FINANCIAL DETAILS:
Current Outstanding: ${formatCurrency(amount)}
Proposed Strategy: ${strategy.toUpperCase().replace('_', ' ')}

PROPOSED TERMS MODIFICATION:
1. Immediate Partial Payment: ${formatCurrency(partialPayment)} (${Math.round((partialPayment/amount)*100)}%)
2. Payment Extension: ${extensionDays} days from original due date
3. Balance Due: ${formatCurrency(amount - partialPayment)}
4. New Due Date: ${new Date(Date.now() + extensionDays * 24 * 60 * 60 * 1000).toLocaleDateString()}

JUSTIFICATION:
Based on analysis of current cash position, historical relationship data (score: ${vendor.relationshipScore}), 
and industry standards (${vendor.standardTerms} day standard terms), this proposal presents a 
mutually beneficial solution ensuring vendor payment security while supporting operational continuity.

INDUSTRY CONTEXT:
Standard ${vendor.industry} terms: ${vendor.standardTerms} days
Maximum industry terms: 90 days
Requested adjustment: Within acceptable range for ${vendor.relationshipScore > 70 ? 'preferred' : 'established'} vendors

ACCEPTANCE:
This proposal becomes binding upon written confirmation from authorized representative of ${vendor.name}.
Proposal valid for 5 business days from generation date.

Generated: ${new Date().toISOString()}
  `;
}

function generatePaymentPlan(remainingAmount: number, days: number): string[] {
  if (remainingAmount <= 0) return [];
  
  const installments = Math.min(3, Math.max(1, Math.floor(days / 15)));
  const amountPerInstallment = remainingAmount / installments;
  const daysBetween = Math.floor(days / installments);
  const plan: string[] = [];
  
  for (let i = 1; i <= installments; i++) {
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + (daysBetween * i));
    plan.push(`Payment ${i}: ${formatCurrency(amountPerInstallment)} due ${dueDate.toLocaleDateString()}`);
  }
  
  return plan;
}

function calculateSuccessProbability(
  relationshipScore: number,
  avgDelay: number,
  requestedExtension: number,
  industryAvg: number,
  urgencyScore: number
): number {
  // Multi-factor probability calculation
  const relationshipFactor = relationshipScore / 100;
  const historyFactor = Math.max(0, 1 - (avgDelay / 60));
  const termsFactor = Math.max(0, 1 - ((requestedExtension - industryAvg) / industryAvg));
  const urgencyFactor = Math.max(0.3, 1 - (urgencyScore / 20));
  
  const weights = { rel: 0.35, hist: 0.25, terms: 0.25, urg: 0.15 };
  const probability = (relationshipFactor * weights.rel) + 
                     (historyFactor * weights.hist) + 
                     (termsFactor * weights.terms) +
                     (urgencyFactor * weights.urg);
  
  return Math.round(probability * 100);
}
