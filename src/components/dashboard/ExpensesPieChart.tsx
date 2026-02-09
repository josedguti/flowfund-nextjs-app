'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import type { Expense } from '@/types';
import { normalizeToMonthly } from '@/lib/calculations/cashflow';

interface ExpensesPieChartProps {
  expenses: Expense[];
}

const COLORS = {
  housing: '#3b82f6',
  transportation: '#10b981',
  food: '#f59e0b',
  utilities: '#8b5cf6',
  insurance: '#ec4899',
  healthcare: '#ef4444',
  entertainment: '#14b8a6',
  shopping: '#f97316',
  debt: '#dc2626',
  other: '#6b7280',
};

const CATEGORY_LABELS = {
  housing: 'Housing',
  transportation: 'Transportation',
  food: 'Food',
  utilities: 'Utilities',
  insurance: 'Insurance',
  healthcare: 'Healthcare',
  entertainment: 'Entertainment',
  shopping: 'Shopping',
  debt: 'Debt',
  other: 'Other',
};

export function ExpensesPieChart({ expenses }: ExpensesPieChartProps) {
  const categoryTotals = expenses.reduce(
    (acc, expense) => {
      const monthlyAmount = normalizeToMonthly(expense.amount, expense.frequency);
      acc[expense.category] = (acc[expense.category] || 0) + monthlyAmount;
      return acc;
    },
    {} as Record<string, number>
  );

  const chartData = Object.entries(categoryTotals).map(([category, value]) => ({
    name: CATEGORY_LABELS[category as keyof typeof CATEGORY_LABELS],
    value,
    color: COLORS[category as keyof typeof COLORS],
  }));

  const totalExpenses = chartData.reduce((sum, item) => sum + item.value, 0);

  if (expenses.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Expenses by Category</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px] flex items-center justify-center">
          <p className="text-muted-foreground">No expenses added yet</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Expenses by Category</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={(entry) => {
                const percent = ((entry.value / totalExpenses) * 100).toFixed(0);
                return `${percent}%`;
              }}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) =>
                new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: 'USD',
                }).format(value as number)
              }
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
