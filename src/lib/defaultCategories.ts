import type { Category } from '../types/expense';

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'food', name: 'Food', color: '#2a9d8f' },
  { id: 'transport', name: 'Transport', color: '#e76f51' },
  { id: 'housing', name: 'Housing', color: '#264653' },
  { id: 'utilities', name: 'Utilities', color: '#e9c46a' },
  { id: 'entertainment', name: 'Entertainment', color: '#8e6bbf' },
  { id: 'health', name: 'Health', color: '#f4a261' },
  { id: 'other', name: 'Other', color: '#8d99ae' },
];
