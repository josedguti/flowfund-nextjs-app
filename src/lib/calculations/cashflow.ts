import { format, getDaysInMonth, parseISO } from 'date-fns';
import type { Income, Expense, SavingsGoal, MonthlyCashflow } from '@/types';

/**
 * Convert any frequency to monthly amount
 */
export function normalizeToMonthly(amount: number, frequency: string): number {
  switch (frequency) {
    case 'weekly':
      return amount * 4.33;
    case 'biweekly':
      return amount * 2.167;
    case 'annual':
      return amount / 12;
    case 'monthly':
    default:
      return amount;
  }
}

/**
 * Calculate total monthly income from all active income sources
 */
export function calculateMonthlyIncome(incomes: Income[]): number {
  return incomes
    .filter((income) => income.isActive)
    .reduce((total, income) => {
      return total + normalizeToMonthly(income.amount, income.frequency);
    }, 0);
}

/**
 * Calculate total monthly expenses by type
 */
export function calculateMonthlyExpenses(
  expenses: Expense[],
  type?: 'fixed' | 'variable'
): number {
  return expenses
    .filter((expense) => (type ? expense.type === type : true))
    .reduce((total, expense) => {
      return total + normalizeToMonthly(expense.amount, expense.frequency);
    }, 0);
}

/**
 * Calculate total monthly savings contributions
 */
export function calculateMonthlySavings(goals: SavingsGoal[]): number {
  return goals.reduce((total, goal) => total + goal.monthlyContribution, 0);
}

/**
 * Calculate complete monthly cashflow for a given month
 */
export function calculateMonthlyCashflow(
  incomes: Income[],
  expenses: Expense[],
  savingsGoals: SavingsGoal[],
  month?: Date
): MonthlyCashflow {
  const targetMonth = month || new Date();
  const monthStr = format(targetMonth, 'yyyy-MM');
  const daysInMonth = getDaysInMonth(targetMonth);

  const income = calculateMonthlyIncome(incomes);
  const fixedExpenses = calculateMonthlyExpenses(expenses, 'fixed');
  const variableExpenses = calculateMonthlyExpenses(expenses, 'variable');
  const savingsContributions = calculateMonthlySavings(savingsGoals);

  const discretionaryIncome =
    income - fixedExpenses - variableExpenses - savingsContributions;
  const dailyBudget = discretionaryIncome / daysInMonth;
  const safeToSpend = discretionaryIncome * 0.8; // 20% buffer

  return {
    month: monthStr,
    income,
    fixedExpenses,
    variableExpenses,
    savingsContributions,
    discretionaryIncome,
    dailyBudget,
    safeToSpend,
  };
}

/**
 * Format currency for display
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

/**
 * Format large numbers with K/M suffixes
 */
export function formatCompactCurrency(amount: number): string {
  if (Math.abs(amount) >= 1_000_000) {
    return `$${(amount / 1_000_000).toFixed(1)}M`;
  }
  if (Math.abs(amount) >= 1_000) {
    return `$${(amount / 1_000).toFixed(1)}K`;
  }
  return formatCurrency(amount);
}
