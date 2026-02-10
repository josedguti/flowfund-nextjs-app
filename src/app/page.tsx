'use client';

import { useState } from 'react';
import { useFlowFundStore } from '@/lib/store';
import { calculateMonthlyCashflow } from '@/lib/calculations/cashflow';
import { CashflowSummary } from '@/components/dashboard/CashflowSummary';
import { ExpensesPieChart } from '@/components/dashboard/ExpensesPieChart';
import { SafeToSpendMeter } from '@/components/dashboard/SafeToSpendMeter';
import { TimelineGraph } from '@/components/dashboard/TimelineGraph';
import { SavingsGoalRing } from '@/components/dashboard/SavingsGoalRing';
import { ForecastChart } from '@/components/dashboard/ForecastChart';
import { EmptyState } from '@/components/shared/EmptyState';
import { IncomeForm } from '@/components/forms/IncomeForm';
import { ExpenseForm } from '@/components/forms/ExpenseForm';
import { SavingsGoalForm } from '@/components/forms/SavingsGoalForm';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlusCircle, Wallet, Settings } from 'lucide-react';
import { Toaster } from '@/components/ui/sonner';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const incomes = useFlowFundStore((state) => state.incomes);
  const expenses = useFlowFundStore((state) => state.expenses);
  const savingsGoals = useFlowFundStore((state) => state.savingsGoals);

  const hasData = incomes.length > 0 || expenses.length > 0 || savingsGoals.length > 0;

  const cashflow = calculateMonthlyCashflow(incomes, expenses, savingsGoals);

  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/flowfund_logo.png"
              alt="FlowFund Logo"
              width={32}
              height={32}
              className="rounded"
            />
            <h1 className="text-2xl font-bold">
              <span className="text-slate-800">Flow</span>
              <span className="text-teal-500">Fund</span>
            </h1>
          </div>
          <div className="flex items-center gap-2">
            {hasData && (
              <Link href="/settings">
                <Button variant="outline">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
              </Link>
            )}
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <PlusCircle className="h-4 w-4 mr-2" />
                Add Data
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add Financial Data</DialogTitle>
                <DialogDescription>
                  Add your income sources, expenses, or savings goals to get started.
                </DialogDescription>
              </DialogHeader>
              <Tabs defaultValue="income" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="income">Income</TabsTrigger>
                  <TabsTrigger value="expenses">Expenses</TabsTrigger>
                  <TabsTrigger value="savings">Savings</TabsTrigger>
                </TabsList>
                <TabsContent value="income" className="mt-4">
                  <IncomeForm onSuccess={() => setDialogOpen(false)} />
                </TabsContent>
                <TabsContent value="expenses" className="mt-4">
                  <ExpenseForm onSuccess={() => setDialogOpen(false)} />
                </TabsContent>
                <TabsContent value="savings" className="mt-4">
                  <SavingsGoalForm onSuccess={() => setDialogOpen(false)} />
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {!hasData ? (
          <EmptyState
            icon={Wallet}
            title="Welcome to FlowFund"
            description="Start by adding your income sources, expenses, and savings goals to see your complete cashflow dashboard."
            action={
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="lg">
                    <PlusCircle className="h-5 w-5 mr-2" />
                    Get Started
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Add Financial Data</DialogTitle>
                    <DialogDescription>
                      Add your income sources, expenses, or savings goals to get started.
                    </DialogDescription>
                  </DialogHeader>
                  <Tabs defaultValue="income" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="income">Income</TabsTrigger>
                      <TabsTrigger value="expenses">Expenses</TabsTrigger>
                      <TabsTrigger value="savings">Savings</TabsTrigger>
                    </TabsList>
                    <TabsContent value="income" className="mt-4">
                      <IncomeForm onSuccess={() => setDialogOpen(false)} />
                    </TabsContent>
                    <TabsContent value="expenses" className="mt-4">
                      <ExpenseForm onSuccess={() => setDialogOpen(false)} />
                    </TabsContent>
                    <TabsContent value="savings" className="mt-4">
                      <SavingsGoalForm onSuccess={() => setDialogOpen(false)} />
                    </TabsContent>
                  </Tabs>
                </DialogContent>
              </Dialog>
            }
          />
        ) : (
          <div className="space-y-8">
            <CashflowSummary cashflow={cashflow} />

            <div className="grid gap-8 md:grid-cols-2">
              <ExpensesPieChart expenses={expenses} />
              <SafeToSpendMeter discretionaryIncome={cashflow.discretionaryIncome} />
            </div>

            <TimelineGraph discretionaryIncome={cashflow.discretionaryIncome} />

            <SavingsGoalRing goals={savingsGoals} />

            <ForecastChart incomes={incomes} expenses={expenses} savingsGoals={savingsGoals} />
          </div>
        )}
      </main>
    </div>
  );
}
