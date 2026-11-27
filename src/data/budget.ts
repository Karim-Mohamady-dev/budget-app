export type CategoryId =
  | 'groceries'
  | 'dining'
  | 'transport'
  | 'entertainment'
  | 'housing'
  | 'shopping'
  | 'health'
  | 'utilities'

export interface Transaction {
  id: string
  category: CategoryId
  amount: number
  /** Either a locale key starting with "notes." or free text typed by the user. */
  note: string
  date: string // ISO date, e.g. 2026-11-03
}

export interface MonthData {
  id: string // e.g. 2026-09
  income: number
  budgets: Record<CategoryId, number>
  savingsGoal: number
  savingsBase: number
  transactions: Transaction[]
}

export const CATEGORIES: CategoryId[] = [
  'groceries',
  'dining',
  'transport',
  'entertainment',
  'housing',
  'shopping',
  'health',
  'utilities',
]

export const MONTHS: MonthData[] = [
  {
    id: '2026-09',
    income: 4200,
    budgets: {
      groceries: 500,
      dining: 200,
      transport: 150,
      entertainment: 120,
      housing: 1200,
      shopping: 250,
      health: 100,
      utilities: 180,
    },
    savingsGoal: 800,
    savingsBase: 520,
    transactions: [
      { id: 'sep-01', category: 'transport', amount: 60, note: 'notes.bus-pass', date: '2026-09-01' },
      { id: 'sep-02', category: 'housing', amount: 1200, note: 'notes.rent', date: '2026-09-01' },
      { id: 'sep-03', category: 'entertainment', amount: 50, note: 'notes.streaming', date: '2026-09-02' },
      { id: 'sep-04', category: 'groceries', amount: 145.2, note: 'notes.weekly-groceries', date: '2026-09-03' },
      { id: 'sep-05', category: 'dining', amount: 42.5, note: 'notes.lunch', date: '2026-09-05' },
      { id: 'sep-06', category: 'utilities', amount: 95, note: 'notes.electricity', date: '2026-09-06' },
      { id: 'sep-07', category: 'utilities', amount: 70, note: 'notes.internet', date: '2026-09-06' },
      { id: 'sep-08', category: 'entertainment', amount: 45, note: 'notes.movie', date: '2026-09-07' },
      { id: 'sep-09', category: 'dining', amount: 28.75, note: 'notes.coffee', date: '2026-09-08' },
      { id: 'sep-10', category: 'health', amount: 80, note: 'notes.pharmacy', date: '2026-09-09' },
      { id: 'sep-11', category: 'groceries', amount: 98.45, note: 'notes.farmers-market', date: '2026-09-10' },
      { id: 'sep-12', category: 'shopping', amount: 120, note: 'notes.shoes', date: '2026-09-11' },
      { id: 'sep-13', category: 'transport', amount: 45, note: 'notes.fuel', date: '2026-09-12' },
      { id: 'sep-14', category: 'dining', amount: 65, note: 'notes.dinner', date: '2026-09-14' },
      { id: 'sep-15', category: 'shopping', amount: 90, note: 'notes.books', date: '2026-09-16' },
      { id: 'sep-16', category: 'groceries', amount: 120.3, note: 'notes.weekly-groceries', date: '2026-09-17' },
      { id: 'sep-17', category: 'transport', amount: 27, note: 'notes.ride-share', date: '2026-09-19' },
      { id: 'sep-18', category: 'dining', amount: 48.75, note: 'notes.takeaway', date: '2026-09-21' },
      { id: 'sep-19', category: 'groceries', amount: 56.05, note: 'notes.bakery', date: '2026-09-24' },
    ],
  },
  {
    id: '2026-10',
    income: 4200,
    budgets: {
      groceries: 500,
      dining: 200,
      transport: 150,
      entertainment: 120,
      housing: 1200,
      shopping: 250,
      health: 100,
      utilities: 180,
    },
    savingsGoal: 800,
    savingsBase: 610,
    transactions: [
      { id: 'oct-01', category: 'transport', amount: 70, note: 'notes.bus-pass', date: '2026-10-01' },
      { id: 'oct-02', category: 'housing', amount: 1200, note: 'notes.rent', date: '2026-10-01' },
      { id: 'oct-03', category: 'groceries', amount: 150, note: 'notes.weekly-groceries', date: '2026-10-02' },
      { id: 'oct-04', category: 'dining', amount: 60, note: 'notes.dinner', date: '2026-10-04' },
      { id: 'oct-05', category: 'utilities', amount: 100, note: 'notes.electricity', date: '2026-10-05' },
      { id: 'oct-06', category: 'utilities', amount: 75, note: 'notes.internet', date: '2026-10-05' },
      { id: 'oct-07', category: 'shopping', amount: 100, note: 'notes.jacket', date: '2026-10-08' },
      { id: 'oct-08', category: 'groceries', amount: 130, note: 'notes.weekly-groceries', date: '2026-10-09' },
      { id: 'oct-09', category: 'entertainment', amount: 80, note: 'notes.concert', date: '2026-10-10' },
      { id: 'oct-10', category: 'dining', amount: 75, note: 'notes.dinner', date: '2026-10-11' },
      { id: 'oct-11', category: 'health', amount: 120, note: 'notes.dentist', date: '2026-10-12' },
      { id: 'oct-12', category: 'transport', amount: 40, note: 'notes.fuel', date: '2026-10-13' },
      { id: 'oct-13', category: 'shopping', amount: 80, note: 'notes.books', date: '2026-10-15' },
      { id: 'oct-14', category: 'groceries', amount: 110, note: 'notes.farmers-market', date: '2026-10-16' },
      { id: 'oct-15', category: 'entertainment', amount: 70, note: 'notes.movie', date: '2026-10-17' },
      { id: 'oct-16', category: 'dining', amount: 55, note: 'notes.lunch', date: '2026-10-18' },
      { id: 'oct-17', category: 'transport', amount: 30, note: 'notes.taxi', date: '2026-10-20' },
      { id: 'oct-18', category: 'groceries', amount: 70, note: 'notes.grocery-topup', date: '2026-10-23' },
      { id: 'oct-19', category: 'dining', amount: 45, note: 'notes.pizza', date: '2026-10-25' },
    ],
  },
  {
    id: '2026-11',
    income: 4500,
    budgets: {
      groceries: 500,
      dining: 200,
      transport: 150,
      entertainment: 120,
      housing: 1250,
      shopping: 250,
      health: 100,
      utilities: 180,
    },
    savingsGoal: 1000,
    savingsBase: 430,
    transactions: [
      { id: 'nov-01', category: 'transport', amount: 55, note: 'notes.bus-pass', date: '2026-11-01' },
      { id: 'nov-02', category: 'housing', amount: 1250, note: 'notes.rent', date: '2026-11-01' },
      { id: 'nov-03', category: 'dining', amount: 70, note: 'notes.brunch', date: '2026-11-02' },
      { id: 'nov-04', category: 'entertainment', amount: 40, note: 'notes.streaming', date: '2026-11-02' },
      { id: 'nov-05', category: 'groceries', amount: 140, note: 'notes.weekly-groceries', date: '2026-11-03' },
      { id: 'nov-06', category: 'utilities', amount: 80, note: 'notes.electricity', date: '2026-11-04' },
      { id: 'nov-07', category: 'utilities', amount: 70, note: 'notes.water', date: '2026-11-04' },
      { id: 'nov-08', category: 'health', amount: 65, note: 'notes.gym', date: '2026-11-05' },
      { id: 'nov-09', category: 'shopping', amount: 160, note: 'notes.shoes', date: '2026-11-06' },
      { id: 'nov-10', category: 'dining', amount: 85, note: 'notes.dinner', date: '2026-11-08' },
      { id: 'nov-11', category: 'entertainment', amount: 50, note: 'notes.movie', date: '2026-11-09' },
      { id: 'nov-12', category: 'groceries', amount: 95, note: 'notes.farmers-market', date: '2026-11-10' },
      { id: 'nov-13', category: 'transport', amount: 55, note: 'notes.fuel', date: '2026-11-12' },
      { id: 'nov-14', category: 'shopping', amount: 130, note: 'notes.jacket', date: '2026-11-13' },
      { id: 'nov-15', category: 'dining', amount: 60, note: 'notes.lunch', date: '2026-11-14' },
      { id: 'nov-16', category: 'groceries', amount: 150, note: 'notes.weekly-groceries', date: '2026-11-17' },
      { id: 'nov-17', category: 'dining', amount: 45, note: 'notes.takeaway', date: '2026-11-20' },
    ],
  },
]

export function monthById(id: string): MonthData {
  return MONTHS.find((m) => m.id === id) ?? MONTHS[MONTHS.length - 1]
}

/** Per-category spent totals for a transaction list. */
export function spentByCategory(txns: Transaction[]): Record<CategoryId, number> {
  const totals: Record<CategoryId, number> = {
    groceries: 0,
    dining: 0,
    transport: 0,
    entertainment: 0,
    housing: 0,
    shopping: 0,
    health: 0,
    utilities: 0,
  }
  for (const tx of txns) totals[tx.category] += tx.amount
  return totals
}

export function totalSpent(txns: Transaction[]): number {
  return txns.reduce((sum, tx) => sum + tx.amount, 0)
}
