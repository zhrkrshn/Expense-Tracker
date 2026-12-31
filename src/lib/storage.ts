import type { Category, Expense } from '../types/expense';
import { DEFAULT_CATEGORIES } from './defaultCategories';

/**
 * Persistence boundary. The app talks only to this interface, so the
 * localStorage implementation can later be swapped for an HTTP API.
 */
export interface ExpenseRepository {
  loadExpenses(): Expense[];
  saveExpenses(expenses: Expense[]): void;
  loadCategories(): Category[];
  saveCategories(categories: Category[]): void;
}

const EXPENSES_KEY = 'expense-tracker:expenses';
const CATEGORIES_KEY = 'expense-tracker:categories';

function read<T>(storage: Storage, key: string, fallback: T): T {
  const raw = storage.getItem(key);
  if (raw === null) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function createLocalStorageRepository(
  storage: Storage = window.localStorage,
): ExpenseRepository {
  return {
    loadExpenses: () => read<Expense[]>(storage, EXPENSES_KEY, []),
    saveExpenses: (expenses) =>
      storage.setItem(EXPENSES_KEY, JSON.stringify(expenses)),
    loadCategories: () =>
      read<Category[]>(storage, CATEGORIES_KEY, DEFAULT_CATEGORIES),
    saveCategories: (categories) =>
      storage.setItem(CATEGORIES_KEY, JSON.stringify(categories)),
  };
}
