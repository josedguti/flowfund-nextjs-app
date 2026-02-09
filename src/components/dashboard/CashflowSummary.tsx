'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowUpCircle, ArrowDownCircle, DollarSign, TrendingUp } from 'lucide-react';
import { formatCurrency } from '@/lib/calculations/cashflow';
import type { MonthlyCashflow } from '@/types';

interface CashflowSummaryProps {
  cashflow: MonthlyCashflow;
}

export function CashflowSummary({ cashflow }: CashflowSummaryProps) {
  const netIncome = cashflow.discretionaryIncome;
  const isPositive = netIncome >= 0;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Income</CardTitle>
          <ArrowUpCircle className="h-4 w-4 text-green-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(cashflow.income)}</div>
          <p className="text-xs text-muted-foreground">Monthly earnings</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
          <ArrowDownCircle className="h-4 w-4 text-red-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {formatCurrency(cashflow.fixedExpenses + cashflow.variableExpenses)}
          </div>
          <p className="text-xs text-muted-foreground">
            Fixed: {formatCurrency(cashflow.fixedExpenses)} | Variable:{' '}
            {formatCurrency(cashflow.variableExpenses)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Savings</CardTitle>
          <TrendingUp className="h-4 w-4 text-blue-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {formatCurrency(cashflow.savingsContributions)}
          </div>
          <p className="text-xs text-muted-foreground">Monthly contributions</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Discretionary</CardTitle>
          <DollarSign className={`h-4 w-4 ${isPositive ? 'text-green-600' : 'text-red-600'}`} />
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(netIncome)}
          </div>
          <p className="text-xs text-muted-foreground">
            {formatCurrency(cashflow.dailyBudget)}/day available
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
