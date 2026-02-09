import type { Expense } from '@/types';

export interface ExpensesSlice {
  expenses: Expense[];
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  updateExpense: (id: string, expense: Partial<Expense>) => void;
  deleteExpense: (id: string) => void;
}

export const createExpensesSlice = (set: any): ExpensesSlice => ({
  expenses: [],
  addExpense: (expense) =>
    set((state: any) => ({
      expenses: [
        ...state.expenses,
        {
          ...expense,
          id: crypto.randomUUID(),
        },
      ],
    })),
  updateExpense: (id, expense) =>
    set((state: any) => ({
      expenses: state.expenses.map((e: Expense) =>
        e.id === id ? { ...e, ...expense } : e
      ),
    })),
  deleteExpense: (id) =>
    set((state: any) => ({
      expenses: state.expenses.filter((e: Expense) => e.id !== id),
    })),
});
