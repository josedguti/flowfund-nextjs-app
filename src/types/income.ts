export type IncomeFrequency = 'monthly' | 'weekly' | 'biweekly' | 'annual';

export interface Income {
  id: string;
  source: string;
  amount: number;
  frequency: IncomeFrequency;
  startDate: string;
  endDate?: string;
  isActive: boolean;
}
