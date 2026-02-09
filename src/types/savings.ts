export type SavingsPriority = 'low' | 'medium' | 'high';

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  monthlyContribution: number;
  targetDate?: string;
  priority: SavingsPriority;
}
