'use client';

import { useFlowFundStore } from '@/lib/store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trash2, Edit2, ArrowLeft } from 'lucide-react';
import { formatCurrency } from '@/lib/calculations/cashflow';
import { toast } from 'sonner';
import Link from 'next/link';
import { Toaster } from '@/components/ui/sonner';

export default function SettingsPage() {
  const incomes = useFlowFundStore((state) => state.incomes);
  const expenses = useFlowFundStore((state) => state.expenses);
  const savingsGoals = useFlowFundStore((state) => state.savingsGoals);
  const deleteIncome = useFlowFundStore((state) => state.deleteIncome);
  const deleteExpense = useFlowFundStore((state) => state.deleteExpense);
  const deleteSavingsGoal = useFlowFundStore((state) => state.deleteSavingsGoal);
  const toggleIncomeActive = useFlowFundStore((state) => state.toggleIncomeActive);

  const handleDeleteIncome = (id: string, source: string) => {
    if (confirm(`Delete income source "${source}"?`)) {
      deleteIncome(id);
      toast.success('Income deleted');
    }
  };

  const handleDeleteExpense = (id: string, name: string) => {
    if (confirm(`Delete expense "${name}"?`)) {
      deleteExpense(id);
      toast.success('Expense deleted');
    }
  };

  const handleDeleteGoal = (id: string, name: string) => {
    if (confirm(`Delete savings goal "${name}"?`)) {
      deleteSavingsGoal(id);
      toast.success('Savings goal deleted');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Settings & Data Management</h1>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Income Sources</CardTitle>
            </CardHeader>
            <CardContent>
              {incomes.length === 0 ? (
                <p className="text-muted-foreground">No income sources added yet</p>
              ) : (
                <div className="space-y-4">
                  {incomes.map((income) => (
                    <div
                      key={income.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold">{income.source}</h4>
                          <Badge variant={income.isActive ? 'default' : 'secondary'}>
                            {income.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {formatCurrency(income.amount)} / {income.frequency}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleIncomeActive(income.id)}
                        >
                          {income.isActive ? 'Deactivate' : 'Activate'}
                        </Button>
                        <Button
                          variant="destructive"
                          size="icon"
                          onClick={() => handleDeleteIncome(income.id, income.source)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Expenses</CardTitle>
            </CardHeader>
            <CardContent>
              {expenses.length === 0 ? (
                <p className="text-muted-foreground">No expenses added yet</p>
              ) : (
                <div className="space-y-4">
                  {expenses.map((expense) => (
                    <div
                      key={expense.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold">{expense.name}</h4>
                          <Badge variant={expense.type === 'fixed' ? 'default' : 'secondary'}>
                            {expense.type}
                          </Badge>
                          <Badge variant="outline">{expense.category}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {formatCurrency(expense.amount)} / {expense.frequency}
                        </p>
                      </div>
                      <Button
                        variant="destructive"
                        size="icon"
                        onClick={() => handleDeleteExpense(expense.id, expense.name)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Savings Goals</CardTitle>
            </CardHeader>
            <CardContent>
              {savingsGoals.length === 0 ? (
                <p className="text-muted-foreground">No savings goals added yet</p>
              ) : (
                <div className="space-y-4">
                  {savingsGoals.map((goal) => (
                    <div
                      key={goal.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold">{goal.name}</h4>
                          <Badge>{goal.priority}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)}{' '}
                          ({formatCurrency(goal.monthlyContribution)}/month)
                        </p>
                      </div>
                      <Button
                        variant="destructive"
                        size="icon"
                        onClick={() => handleDeleteGoal(goal.id, goal.name)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
