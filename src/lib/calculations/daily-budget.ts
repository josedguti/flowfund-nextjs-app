import { addDays, format, getDaysInMonth } from 'date-fns';
import type { TimelineDataPoint } from '@/types';

/**
 * Generate daily budget timeline for the month
 * Shows projected money left each day based on daily budget
 */
export function generateDailyTimeline(
  discretionaryIncome: number,
  month: Date = new Date()
): TimelineDataPoint[] {
  const daysInMonth = getDaysInMonth(month);
  const dailyBudget = discretionaryIncome / daysInMonth;
  const timeline: TimelineDataPoint[] = [];

  for (let day = 1; day <= daysInMonth; day++) {
    const date = addDays(new Date(month.getFullYear(), month.getMonth(), 1), day - 1);
    const moneyLeft = discretionaryIncome - dailyBudget * day;

    timeline.push({
      day,
      moneyLeft: Math.max(0, moneyLeft),
      date: format(date, 'yyyy-MM-dd'),
    });
  }

  return timeline;
}

/**
 * Calculate days remaining in current month
 */
export function getDaysRemainingInMonth(date: Date = new Date()): number {
  const daysInMonth = getDaysInMonth(date);
  const currentDay = date.getDate();
  return daysInMonth - currentDay + 1;
}

/**
 * Calculate daily budget for remaining days
 */
export function calculateDailyBudgetRemaining(
  discretionaryIncome: number,
  currentSpending: number,
  date: Date = new Date()
): number {
  const daysRemaining = getDaysRemainingInMonth(date);
  if (daysRemaining === 0) return 0;

  const remaining = discretionaryIncome - currentSpending;
  return remaining / daysRemaining;
}
