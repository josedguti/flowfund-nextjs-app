import type { SafeToSpendMetrics } from '@/types';

/**
 * Calculate safe-to-spend metrics based on discretionary income and current spending
 */
export function calculateSafeToSpend(
  discretionaryIncome: number,
  currentSpending: number = 0
): SafeToSpendMetrics {
  const buffer = discretionaryIncome * 0.2; // 20% buffer
  const safeAmount = discretionaryIncome - buffer;
  const remaining = safeAmount - currentSpending;
  const percentage = discretionaryIncome > 0 ? (remaining / safeAmount) * 100 : 0;

  let status: 'healthy' | 'warning' | 'critical';
  if (percentage > 50) {
    status = 'healthy';
  } else if (percentage >= 20) {
    status = 'warning';
  } else {
    status = 'critical';
  }

  return {
    amount: Math.max(0, remaining),
    percentage: Math.max(0, Math.min(100, percentage)),
    status,
  };
}

/**
 * Get color for safe-to-spend status
 */
export function getSafeToSpendColor(status: 'healthy' | 'warning' | 'critical'): string {
  switch (status) {
    case 'healthy':
      return 'hsl(142, 76%, 36%)'; // green
    case 'warning':
      return 'hsl(48, 96%, 53%)'; // yellow
    case 'critical':
      return 'hsl(0, 84%, 60%)'; // red
  }
}
