import { z } from 'zod';

export const incomeSchema = z.object({
  source: z.string().min(1, 'Source is required').max(100, 'Source is too long'),
  amount: z.number().positive('Amount must be greater than 0'),
  frequency: z.enum(['monthly', 'weekly', 'biweekly', 'annual']),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().optional(),
  isActive: z.boolean().default(true),
});

export type IncomeFormData = z.infer<typeof incomeSchema>;
