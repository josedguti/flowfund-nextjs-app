import { z } from 'zod';

export const savingsGoalSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name is too long'),
  targetAmount: z.number().positive('Target amount must be greater than 0'),
  currentAmount: z.number().min(0, 'Current amount cannot be negative').default(0),
  monthlyContribution: z.number().min(0, 'Monthly contribution cannot be negative'),
  targetDate: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
});

export type SavingsGoalFormData = z.infer<typeof savingsGoalSchema>;
