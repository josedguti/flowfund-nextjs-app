import { z } from 'zod';

export const expenseSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name is too long'),
  amount: z.number().positive('Amount must be greater than 0'),
  category: z.enum([
    'housing',
    'transportation',
    'food',
    'utilities',
    'insurance',
    'healthcare',
    'entertainment',
    'shopping',
    'debt',
    'other',
  ]),
  type: z.enum(['fixed', 'variable']),
  frequency: z.enum(['monthly', 'weekly', 'biweekly', 'annual']),
  dueDate: z.number().min(1).max(31).optional(),
  isRecurring: z.boolean().default(true),
});

export type ExpenseFormData = z.infer<typeof expenseSchema>;
