export type ExpenseCategory =
  | 'housing'
  | 'transportation'
  | 'food'
  | 'utilities'
  | 'insurance'
  | 'healthcare'
  | 'entertainment'
  | 'shopping'
  | 'debt'
  | 'other';

export type ExpenseType = 'fixed' | 'variable';

export type ExpenseFrequency = 'monthly' | 'weekly' | 'biweekly' | 'annual';

export interface Expense {
  id: string;
  name: string;
  amount: number;
  category: ExpenseCategory;
  type: ExpenseType;
  frequency: ExpenseFrequency;
  dueDate?: number; // Day of month (1-31)
  isRecurring: boolean;
}
