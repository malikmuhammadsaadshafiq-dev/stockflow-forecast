import { CrunchPrediction, TimelineAnalysis } from '@/lib/types';
import { calculateDateDiff } from '@/lib/utils';

export function predictCashCrunches(
  timeline: TimelineAnalysis,
  inventoryBurden: number,
  arDelayRisk: number,
  thresholds: { warning: number; critical: number } = { warning: 5000, critical: 0 }
): CrunchPrediction[] {
  const crunches: CrunchPrediction[] = [];
  
  let currentCrunch: {
    startDate: string;
    endDate: string;
    minBalance: number;
    dates: string[];
    totalAp: number;
    totalAr: number;
  } | null = null;
  
  timeline.dailyProjections.forEach((day) => {
    const isNegative = day.runningBalance < thresholds.critical;
    
    if (isNegative) {
      if (!currentCrunch) {
        currentCrunch = {
          startDate: day.date,
          endDate: day.date,
          minBalance: day.runningBalance,
          dates: [day.date],
          totalAp: day.apOutgoing,
          totalAr: day.arIncoming,
        };
      } else {
        currentCrunch.endDate = day.date;
        currentCrunch.dates.push(day.date);
        currentCrunch.totalAp += day.apOutgoing;
        currentCrunch.totalAr += day.arIncoming;
        if (day.runningBalance < currentCrunch.minBalance) {
          currentCrunch.minBalance = day.runningBalance;
        }
      }
    } else if (currentCrunch) {
      // Finalize crunch period
      finalizeCrunch(currentCrunch, crunches, inventoryBurden, arDelayRisk);
      currentCrunch = null;
    }
  });
  
  // Handle ongoing crunch at end of timeline
  if (currentCrunch) {
    finalizeCrunch(currentCrunch, crunches, inventoryBurden, arDelayRisk);
  }
  
  return crunches;
}

function finalizeCrunch(
  crunch: {
    startDate: string;
    endDate: string;
    minBalance: number;
    dates: string[];
    totalAp: number;
    totalAr: number;
  },
  crunches: CrunchPrediction[],
  inventoryBurden: number,
  arDelayRisk: number
) {
  const duration = calculateDateDiff(crunch.startDate, crunch.endDate) + 1;
  const severityScore = calculateSeverityScore(
    crunch.minBalance,
    duration,
    inventoryBurden,
    arDelayRisk
  );
  
  const rootCause = analyzeRootCause(
    crunch.totalAp,
    crunch.totalAr,
    inventoryBurden,
    arDelayRisk
  );
  
  crunches.push({
    period: {
      startDate: crunch.startDate,
      endDate: crunch.endDate,
    },
    severityScore,
    severityLevel: getSeverityLevel(severityScore),
    rootCause,
    affectedBalance: Math.round(crunch.minBalance * 100) / 100,
    durationDays: duration,
  });
}

function calculateSeverityScore(
  minBalance: number,
  duration: number,
  inventoryBurden: number,
  arDelayRisk: number
): number {
  // Weighted scoring algorithm
  const depthScore = Math.min(10, Math.abs(minBalance) / 10000 * 2);
  const durationScore = Math.min(10, duration / 7);
  const inventoryScore = inventoryBurden / 10;
  const arScore = arDelayRisk / 10;
  
  const weighted = (depthScore * 0.35) + (durationScore * 0.35) + (inventoryScore * 0.15) + (arScore * 0.15);
  return Math.min(10, Math.max(1, Math.round(weighted)));
}

function getSeverityLevel(score: number): 'low' | 'medium' | 'high' | 'critical' {
  if (score >= 8) return 'critical';
  if (score >= 6) return 'high';
  if (score >= 4) return 'medium';
  return 'low';
}

function analyzeRootCause(
  totalAp: number,
  totalAr: number,
  inventoryBurden: number,
  arDelayRisk: number
): CrunchPrediction['rootCause'] {
  const apArRatio = totalAp / Math.max(totalAr, 1);
  
  let primary: CrunchPrediction['rootCause']['primary'] = 'payables_concentration';
  let contribution = 50;
  
  if (inventoryBurden > 60 && apArRatio > 1.2) {
    primary = 'inventory_buildup';
    contribution = Math.round((inventoryBurden / (inventoryBurden + arDelayRisk + 20)) * 100);
  } else if (arDelayRisk > 50 && totalAr < totalAp * 0.8) {
    primary = 'receivables_delay';
    contribution = Math.round((arDelayRisk / (inventoryBurden + arDelayRisk + 20)) * 100);
  } else if (apArRatio > 2) {
    primary = 'payables_concentration';
    contribution = Math.round((apArRatio / (apArRatio + 1)) * 100);
  }
  
  return {
    primary,
    contribution,
    details: generateRootCauseDetails(primary, totalAp, totalAr, inventoryBurden),
  };
}

function generateRootCauseDetails(
  primary: CrunchPrediction['rootCause']['primary'],
  totalAp: number,
  totalAr: number,
  inventoryBurden: number
): string {
  switch (primary) {
    case 'inventory_buildup':
      return `High inventory investment (burden score: ${inventoryBurden}) creating AP pressure. Outflows ($${Math.round(totalAp)}) exceed inflows ($${Math.round(totalAr)}) by ${Math.round((totalAp/totalAr - 1) * 100)}%.`;
    case 'receivables_delay':
      return `Collection delays reducing incoming cash. AR coverage ratio at ${Math.round((totalAr/totalAp) * 100)}% of AP obligations.`;
    case 'payables_concentration':
      return `Multiple vendor payments clustering in this period creating temporary liquidity constraint.`;
    case 'seasonal':
      return `Seasonal cash flow pattern detected with typical pre-season inventory build.`;
    default:
      return `Mixed factors contributing to cash pressure.`;
  }
}
