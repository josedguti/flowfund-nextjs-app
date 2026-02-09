import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { createIncomeSlice, type IncomeSlice } from './slices/incomeSlice';
import { createExpensesSlice, type ExpensesSlice } from './slices/expensesSlice';
import { createSavingsSlice, type SavingsSlice } from './slices/savingsSlice';
import { createSettingsSlice, type SettingsSlice } from './slices/settingsSlice';

export type FlowFundStore = IncomeSlice & ExpensesSlice & SavingsSlice & SettingsSlice;

export const useFlowFundStore = create<FlowFundStore>()(
  persist(
    (set, get, api) => ({
      ...createIncomeSlice(set),
      ...createExpensesSlice(set),
      ...createSavingsSlice(set),
      ...createSettingsSlice(set),
    }),
    {
      name: 'flowfund-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
