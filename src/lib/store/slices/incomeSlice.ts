import type { Income } from '@/types';

export interface IncomeSlice {
  incomes: Income[];
  addIncome: (income: Omit<Income, 'id'>) => void;
  updateIncome: (id: string, income: Partial<Income>) => void;
  deleteIncome: (id: string) => void;
  toggleIncomeActive: (id: string) => void;
}

export const createIncomeSlice = (set: any): IncomeSlice => ({
  incomes: [],
  addIncome: (income) =>
    set((state: any) => ({
      incomes: [
        ...state.incomes,
        {
          ...income,
          id: crypto.randomUUID(),
        },
      ],
    })),
  updateIncome: (id, income) =>
    set((state: any) => ({
      incomes: state.incomes.map((i: Income) =>
        i.id === id ? { ...i, ...income } : i
      ),
    })),
  deleteIncome: (id) =>
    set((state: any) => ({
      incomes: state.incomes.filter((i: Income) => i.id !== id),
    })),
  toggleIncomeActive: (id) =>
    set((state: any) => ({
      incomes: state.incomes.map((i: Income) =>
        i.id === id ? { ...i, isActive: !i.isActive } : i
      ),
    })),
});
