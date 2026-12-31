/** ISO date string, e.g. "2026-12-31". */
export type ISODate = string;

export interface Category {
  id: string;
  name: string;
  /** Hex colour used for chips and chart series. */
  color: string;
}

export interface Expense {
  id: string;
  /** Amount in minor units (cents) to avoid floating-point errors. */
  amountCents: number;
  description: string;
  date: ISODate;
  /** An expense can carry several categories (requirement 1). */
  categoryIds: string[];
  createdAt: string;
}

export type NewExpense = Omit<Expense, 'id' | 'createdAt'>;
