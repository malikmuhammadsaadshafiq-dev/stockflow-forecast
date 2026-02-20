import { CashFlowEvent, TimelineAnalysis } from '@/lib/types';
import { addDays } from '@/lib/utils';

export function analyzeARTimeline(
  arItems: Array<{
    invoiceDate?: string;
    dueDate: string;
    amount: number;
    probability?: number;
    customer?: string;
  }>,
  apItems: Array<{
    billDate?: string;
    dueDate: string;
    amount: number;
    vendor?: string;
  }>,
  currentBalance: number,
  currentDate: string = new Date().toISOString().split('T')[0]
): TimelineAnalysis {
  const events: CashFlowEvent[] = [];
  
  // Process AR (Receivables) - incoming cash with probability weighting
  arItems.forEach(item => {
    const probability = item.probability ?? 0.85;
    const expectedAmount = item.amount * probability;
    events.push({
      date: item.dueDate,
      amount: expectedAmount,
      type: 'AR',
      description: `AR from ${item.customer || 'Customer'}`,
      probability,
    });
  });
  
  // Process AP (Payables) - outgoing cash
  apItems.forEach(item => {
    events.push({
      date: item.dueDate,
      amount: -item.amount,
      type: 'AP',
      description: `AP to ${item.vendor || 'Vendor'}`,
    });
  });
  
  // Sort chronologically
  events.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  // Group by date
  const dateMap = new Map<string, { ar: number; ap: number; events: CashFlowEvent[] }>();
  
  events.forEach(event => {
    if (!dateMap.has(event.date)) {
      dateMap.set(event.date, { ar: 0, ap: 0, events: [] });
    }
    const day = dateMap.get(event.date)!;
    if (event.type === 'AR') {
      day.ar += event.amount;
    } else {
      day.ap += Math.abs(event.amount);
    }
    day.events.push(event);
  });
  
  // Generate daily projections with running balance
  const dailyProjections = [];
  let runningBalance = currentBalance;
  const criticalDates = [];
  const dates = Array.from(dateMap.keys()).sort();
  
  // Also include dates with no activity to show continuity
  if (dates.length > 0) {
    const startDate = new Date(currentDate);
    const endDate = new Date(dates[dates.length - 1]);
    
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      const dateStr = d.toISOString().split('T')[0];
      const day = dateMap.get(dateStr);
      
      if (day) {
        const netImpact = day.ar - day.ap;
        runningBalance += netImpact;
        
        dailyProjections.push({
          date: dateStr,
          arIncoming: Math.round(day.ar * 100) / 100,
          apOutgoing: Math.round(day.ap * 100) / 100,
          netImpact: Math.round(netImpact * 100) / 100,
          runningBalance: Math.round(runningBalance * 100) / 100,
        });
        
        // Critical date detection
        if (runningBalance < 0) {
          criticalDates.push({
            date: dateStr,
            impact: Math.round(runningBalance * 100) / 100,
            type: 'deficit' as const,
          });
        } else if (netImpact > currentBalance * 0.3 && netImpact > 10000) {
          criticalDates.push({
            date: dateStr,
            impact: Math.round(netImpact * 100) / 100,
            type: 'surplus' as const,
          });
        }
      }
    }
  }
  
  const totalAr = arItems.reduce((sum, item) => sum + item.amount, 0);
  const totalAp = apItems.reduce((sum, item) => sum + item.amount, 0);
  
  return {
    dailyProjections,
    criticalDates,
    totalAr: Math.round(totalAr * 100) / 100,
    totalAp: Math.round(totalAp * 100) / 100,
    netPosition: Math.round((totalAr - totalAp) * 100) / 100,
  };
}
