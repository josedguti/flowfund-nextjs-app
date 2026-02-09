import type { SavingsGoal } from '@/types';

export interface SavingsSlice {
  savingsGoals: SavingsGoal[];
  addSavingsGoal: (goal: Omit<SavingsGoal, 'id'>) => void;
  updateSavingsGoal: (id: string, goal: Partial<SavingsGoal>) => void;
  deleteSavingsGoal: (id: string) => void;
  updateGoalProgress: (id: string, currentAmount: number) => void;
}

export const createSavingsSlice = (set: any): SavingsSlice => ({
  savingsGoals: [],
  addSavingsGoal: (goal) =>
    set((state: any) => ({
      savingsGoals: [
        ...state.savingsGoals,
        {
          ...goal,
          id: crypto.randomUUID(),
        },
      ],
    })),
  updateSavingsGoal: (id, goal) =>
    set((state: any) => ({
      savingsGoals: state.savingsGoals.map((g: SavingsGoal) =>
        g.id === id ? { ...g, ...goal } : g
      ),
    })),
  deleteSavingsGoal: (id) =>
    set((state: any) => ({
      savingsGoals: state.savingsGoals.filter((g: SavingsGoal) => g.id !== id),
    })),
  updateGoalProgress: (id, currentAmount) =>
    set((state: any) => ({
      savingsGoals: state.savingsGoals.map((g: SavingsGoal) =>
        g.id === id ? { ...g, currentAmount } : g
      ),
    })),
});
