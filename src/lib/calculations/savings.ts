import { differenceInMonths, parseISO } from 'date-fns';
import type { SavingsGoal } from '@/types';

/**
 * Calculate progress percentage for a savings goal
 */
export function calculateSavingsProgress(goal: SavingsGoal): number {
  if (goal.targetAmount === 0) return 0;
  return Math.min(100, (goal.currentAmount / goal.targetAmount) * 100);
}

/**
 * Calculate months remaining to reach savings goal
 */
export function calculateMonthsToGoal(goal: SavingsGoal): number {
  if (goal.monthlyContribution === 0) return Infinity;

  const remaining = goal.targetAmount - goal.currentAmount;
  if (remaining <= 0) return 0;

  return Math.ceil(remaining / goal.monthlyContribution);
}

/**
 * Calculate projected completion date for savings goal
 */
export function calculateProjectedCompletionDate(goal: SavingsGoal): Date | null {
  const monthsToGoal = calculateMonthsToGoal(goal);
  if (!isFinite(monthsToGoal)) return null;

  const today = new Date();
  today.setMonth(today.getMonth() + monthsToGoal);
  return today;
}

/**
 * Check if savings goal is on track
 */
export function isSavingsGoalOnTrack(goal: SavingsGoal): boolean {
  if (!goal.targetDate) return true;

  const targetDate = parseISO(goal.targetDate);
  const monthsRemaining = differenceInMonths(targetDate, new Date());

  if (monthsRemaining <= 0) return goal.currentAmount >= goal.targetAmount;

  const requiredMonthlyContribution =
    (goal.targetAmount - goal.currentAmount) / monthsRemaining;

  return goal.monthlyContribution >= requiredMonthlyContribution;
}

/**
 * Sort savings goals by priority
 */
export function sortSavingsGoalsByPriority(goals: SavingsGoal[]): SavingsGoal[] {
  const priorityOrder = { high: 0, medium: 1, low: 2 };
  return [...goals].sort((a, b) => {
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });
}
