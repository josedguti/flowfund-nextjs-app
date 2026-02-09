export interface MonthlyCashflow {
  month: string; // YYYY-MM format
  income: number;
  fixedExpenses: number;
  variableExpenses: number;
  savingsContributions: number;
  discretionaryIncome: number;
  dailyBudget: number;
  safeToSpend: number;
}

export interface DailyBudget {
  date: string;
  moneyLeft: number;
  spent: number;
}

export interface TimelineDataPoint {
  day: number;
  moneyLeft: number;
  date: string;
}

export interface ForecastMonth {
  month: string;
  income: number;
  expenses: number;
  savings: number;
  net: number;
  cumulativeSavings: number;
}

export interface SafeToSpendMetrics {
  amount: number;
  percentage: number;
  status: 'healthy' | 'warning' | 'critical';
}
