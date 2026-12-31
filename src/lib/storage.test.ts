import { createLocalStorageRepository } from './storage';
import { DEFAULT_CATEGORIES } from './defaultCategories';

describe('localStorage repository', () => {
  beforeEach(() => localStorage.clear());

  it('returns defaults when storage is empty', () => {
    const repo = createLocalStorageRepository(localStorage);
    expect(repo.loadExpenses()).toEqual([]);
    expect(repo.loadCategories()).toEqual(DEFAULT_CATEGORIES);
  });

  it('round-trips expenses', () => {
    const repo = createLocalStorageRepository(localStorage);
    const expense = {
      id: '1',
      amountCents: 450,
      description: 'Coffee',
      date: '2026-12-31',
      categoryIds: ['food'],
      createdAt: '2026-12-31T09:00:00.000Z',
    };
    repo.saveExpenses([expense]);
    expect(repo.loadExpenses()).toEqual([expense]);
  });
});
