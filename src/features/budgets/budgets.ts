import type { Category, Paise } from '@/types';

export interface BudgetProgress {
  spent: Paise;
  limit: Paise;
  over: boolean;
  /** Amount left, or by how much it's over. Always ≥ 0. */
  remaining: Paise;
  /** 0–1, capped. */
  ratio: number;
}

export function budgetProgress(spent: Paise, limit: Paise): BudgetProgress {
  const over = spent > limit;
  return {
    spent,
    limit,
    over,
    remaining: Math.abs(limit - spent),
    ratio: limit ? Math.min(1, spent / limit) : 0,
  };
}

export const categoriesWithBudget = (categories: readonly Category[]): Category[] =>
  categories.filter((c) => c.budget > 0);
