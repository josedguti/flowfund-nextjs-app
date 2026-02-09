'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { Income, Expense, SavingsGoal } from '@/types';
import { generateForecast } from '@/lib/calculations/forecast';
import { formatCurrency } from '@/lib/calculations/cashflow';

interface ForecastChartProps {
  incomes: Income[];
  expenses: Expense[];
  savingsGoals: SavingsGoal[];
  months?: number;
}

export function ForecastChart({
  incomes,
  expenses,
  savingsGoals,
  months = 6,
}: ForecastChartProps) {
  const forecast = generateForecast(incomes, expenses, savingsGoals, months);

  if (forecast.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>6-Month Forecast</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px] flex items-center justify-center">
          <p className="text-muted-foreground">No forecast data available</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>6-Month Forecast</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={forecast}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis
              tickFormatter={(value) =>
                new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: 'USD',
                  notation: 'compact',
                }).format(value)
              }
            />
            <Tooltip
              formatter={(value) => formatCurrency(value as number)}
            />
            <Legend />
            <Bar dataKey="income" fill="#10b981" name="Income" />
            <Bar dataKey="expenses" fill="#ef4444" name="Expenses" />
            <Bar dataKey="savings" fill="#3b82f6" name="Savings" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
