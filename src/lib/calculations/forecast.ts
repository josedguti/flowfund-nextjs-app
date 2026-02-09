import { addMonths, format } from 'date-fns';
import type { Income, Expense, SavingsGoal, ForecastMonth } from '@/types';
import { calculateMonthlyIncome, calculateMonthlyExpenses, calculateMonthlySavings } from './cashflow';

/**
 * Generate multi-month cashflow forecast
 */
export function generateForecast(
  incomes: Income[],
  expenses: Expense[],
  savingsGoals: SavingsGoal[],
  months: number = 12,
  startDate: Date = new Date()
): ForecastMonth[] {
  const forecast: ForecastMonth[] = [];
  let cumulativeSavings = 0;

  const monthlyIncome = calculateMonthlyIncome(incomes);
  const monthlyExpenses = calculateMonthlyExpenses(expenses);
  const monthlySavings = calculateMonthlySavings(savingsGoals);

  for (let i = 0; i < months; i++) {
    const month = addMonths(startDate, i);
    const monthStr = format(month, 'MMM yyyy');

    const net = monthlyIncome - monthlyExpenses - monthlySavings;
    cumulativeSavings += monthlySavings;

    forecast.push({
      month: monthStr,
      income: monthlyIncome,
      expenses: monthlyExpenses,
      savings: monthlySavings,
      net,
      cumulativeSavings,
    });
  }

  return forecast;
}

/**
 * Calculate when savings goals will be met based on forecast
 */
export function forecastGoalCompletion(
  goal: SavingsGoal,
  startDate: Date = new Date()
): { month: string; amount: number } | null {
  if (goal.monthlyContribution === 0) return null;

  const remaining = goal.targetAmount - goal.currentAmount;
  if (remaining <= 0) return null;

  const monthsToComplete = Math.ceil(remaining / goal.monthlyContribution);
  const completionDate = addMonths(startDate, monthsToComplete);

  return {
    month: format(completionDate, 'MMM yyyy'),
    amount: goal.targetAmount,
  };
}
