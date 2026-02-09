'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import type { SavingsGoal } from '@/types';
import { calculateSavingsProgress, calculateMonthsToGoal } from '@/lib/calculations/savings';
import { formatCurrency } from '@/lib/calculations/cashflow';

interface SavingsGoalRingProps {
  goals: SavingsGoal[];
}

const priorityColors = {
  high: 'bg-red-500',
  medium: 'bg-yellow-500',
  low: 'bg-blue-500',
};

export function SavingsGoalRing({ goals }: SavingsGoalRingProps) {
  if (goals.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Savings Goals</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px] flex items-center justify-center">
          <p className="text-muted-foreground">No savings goals added yet</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Savings Goals</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {goals.map((goal) => {
          const progress = calculateSavingsProgress(goal);
          const monthsToGoal = calculateMonthsToGoal(goal);
          const isComplete = progress >= 100;

          return (
            <div key={goal.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold">{goal.name}</h4>
                  <Badge
                    variant="outline"
                    className={`${priorityColors[goal.priority]} text-white border-0`}
                  >
                    {goal.priority}
                  </Badge>
                </div>
                <span className="text-sm font-medium">{progress.toFixed(0)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  {formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)}
                </span>
                {!isComplete && isFinite(monthsToGoal) && (
                  <span>{monthsToGoal} months remaining</span>
                )}
                {isComplete && <span className="text-green-600 font-medium">Goal reached!</span>}
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
