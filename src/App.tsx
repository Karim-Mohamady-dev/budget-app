import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDown,
  Bus,
  CalendarBlank,
  ForkKnife,
  GlobeHemisphereWest,
  Heartbeat,
  House,
  Lightbulb,
  PiggyBank,
  Plus,
  Popcorn,
  ShoppingBag,
  ShoppingCart,
  Target,
  Trash,
  TrendDown,
  TrendUp,
  Wallet,
  WarningCircle,
} from '@phosphor-icons/react'
import { detectLang, useDict, type Lang } from './i18n'
import {
  CATEGORIES,
  MONTHS,
  monthById,
  spentByCategory,
  totalSpent,
  type CategoryId,
  type Transaction,
} from './data/budget'

const LANG_KEY = 'budget-app-lang'
const TXN_KEY = (monthId: string) => `budget-app-transactions-${monthId}`
const SAVINGS_KEY = (monthId: string) => `budget-app-savings-${monthId}`

function loadTxns(monthId: string): Transaction[] {
  try {
    const raw = localStorage.getItem(TXN_KEY(monthId))
    if (raw) {
      const parsed: unknown = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed as Transaction[]
    }
  } catch {
    // fall through to demo seed
  }
  return [...monthById(monthId).transactions]
}

function loadSavingsAdded(monthId: string): number {
  try {
    const raw = localStorage.getItem(SAVINGS_KEY(monthId))
    const n = raw === null ? 0 : Number(raw)
    return Number.isFinite(n) && n >= 0 ? n : 0
  } catch {
    return 0
  }
}

function saveTxns(monthId: string, txns: Transaction[]) {
  try {
    localStorage.setItem(TXN_KEY(monthId), JSON.stringify(txns))
  } catch {
    // storage unavailable — state still updates for this session
  }
}

function saveSavingsAdded(monthId: string, amount: number) {
  try {
    localStorage.setItem(SAVINGS_KEY(monthId), String(amount))
  } catch {
    // storage unavailable
  }
}

const CATEGORY_STYLE: Record<
  CategoryId,
  { icon: typeof ShoppingCart; chip: string; bar: string; text: string }
> = {
  groceries: { icon: ShoppingCart, chip: 'bg-emerald-100 text-emerald-700', bar: 'bg-emerald-500', text: 'text-emerald-600' },
  dining: { icon: ForkKnife, chip: 'bg-amber-100 text-amber-700', bar: 'bg-amber-500', text: 'text-amber-600' },
  transport: { icon: Bus, chip: 'bg-sky-100 text-sky-700', bar: 'bg-sky-500', text: 'text-sky-600' },
  entertainment: { icon: Popcorn, chip: 'bg-violet-100 text-violet-700', bar: 'bg-violet-500', text: 'text-violet-600' },
  housing: { icon: House, chip: 'bg-rose-100 text-rose-700', bar: 'bg-rose-500', text: 'text-rose-600' },
  shopping: { icon: ShoppingBag, chip: 'bg-orange-100 text-orange-700', bar: 'bg-orange-500', text: 'text-orange-600' },
  health: { icon: Heartbeat, chip: 'bg-teal-100 text-teal-700', bar: 'bg-teal-500', text: 'text-teal-600' },
  utilities: { icon: Lightbulb, chip: 'bg-slate-200 text-slate-700', bar: 'bg-slate-500', text: 'text-slate-600' },
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectLang())
  const { t } = useDict(lang)

  const [monthId, setMonthId] = useState('2026-11')
  const [txns, setTxns] = useState<Transaction[]>(() => loadTxns('2026-11'))
  const [savingsAdded, setSavingsAdded] = useState<number>(() => loadSavingsAdded('2026-11'))

  const [formCategory, setFormCategory] = useState('')
  const [formAmount, setFormAmount] = useState('')
  const [formNote, setFormNote] = useState('')
  const [formDate, setFormDate] = useState('2026-11-15')
  const [formError, setFormError] = useState('')
  const [savingsInput, setSavingsInput] = useState('')
  const [savingsError, setSavingsError] = useState('')

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {
      // storage unavailable
    }
  }, [lang])

  const month = monthById(monthId)

  const switchMonth = (id: string) => {
    setMonthId(id)
    setTxns(loadTxns(id))
    setSavingsAdded(loadSavingsAdded(id))
    setFormDate(`${id}-15`)
    setFormError('')
    setSavingsError('')
  }

  // All figures below are computed live from the transaction list
  const spent = useMemo(() => spentByCategory(txns), [txns])
  const spentTotal = useMemo(() => totalSpent(txns), [txns])
  const remaining = month.income - spentTotal
  const budgetTotal = CATEGORIES.reduce((sum, c) => sum + month.budgets[c], 0)
  const budgetUsedPct = Math.round((spentTotal / budgetTotal) * 100)
  const savedTotal = month.savingsBase + savingsAdded
  const savingsPct = Math.min(100, Math.round((savedTotal / month.savingsGoal) * 100))
  const savingsRate = Math.round((savedTotal / month.income) * 100)

  // Chart data: income vs. spending for every demo month (stored lists or seed)
  const chartData = useMemo(
    () =>
      MONTHS.map((m) => ({
        id: m.id,
        income: m.income,
        spent: totalSpent(m.id === monthId ? txns : loadTxns(m.id)),
      })),
    [monthId, txns],
  )

  const fmt = (n: number) =>
    new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(n)

  const fmtDate = (iso: string) =>
    new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', {
      day: 'numeric',
      month: 'short',
    }).format(new Date(`${iso}T12:00:00`))

  const noteLabel = (tx: Transaction) =>
    tx.note.startsWith('notes.') ? t(tx.note) : tx.note || t(`categories.${tx.category}`)

  const addExpense = () => {
    const amount = Number(formAmount)
    if (!formCategory) {
      setFormError(t('form.categoryError'))
      return
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      setFormError(t('form.amountError'))
      return
    }
    const next: Transaction = {
      id: `custom-${Date.now()}`,
      category: formCategory as CategoryId,
      amount: Math.round(amount * 100) / 100,
      note: formNote.trim(),
      date: formDate || `${monthId}-15`,
    }
    const updated = [...txns, next]
    setTxns(updated)
    saveTxns(monthId, updated)
    setFormCategory('')
    setFormAmount('')
    setFormNote('')
    setFormError('')
  }

  const deleteTxn = (id: string) => {
    const updated = txns.filter((tx) => tx.id !== id)
    setTxns(updated)
    saveTxns(monthId, updated)
  }

  const addToSavings = () => {
    const amount = Number(savingsInput)
    if (!Number.isFinite(amount) || amount <= 0) {
      setSavingsError(t('savings.amountError'))
      return
    }
    const next = Math.round((savingsAdded + amount) * 100) / 100
    setSavingsAdded(next)
    saveSavingsAdded(monthId, next)
    setSavingsInput('')
    setSavingsError('')
  }

  const resetDemo = () => {
    for (const m of MONTHS) {
      try {
        localStorage.removeItem(TXN_KEY(m.id))
        localStorage.removeItem(SAVINGS_KEY(m.id))
      } catch {
        // storage unavailable
      }
    }
    setTxns(loadTxns(monthId))
    setSavingsAdded(loadSavingsAdded(monthId))
  }

  const sortedTxns = useMemo(
    () => [...txns].sort((a, b) => b.date.localeCompare(a.date)),
    [txns],
  )

  // Chart geometry
  const chartMax = 5000
  const chartW = 600
  const chartH = 240
  const plotTop = 24
  const plotBottom = 208
  const plotLeft = 52
  const plotRight = 588
  const plotH = plotBottom - plotTop
  const yFor = (v: number) => plotBottom - (v / chartMax) * plotH
  const ticks = [0, 1000, 2000, 3000, 4000, 5000]

  const inputCls =
    'w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-white">
              <Wallet size={24} weight="fill" />
            </span>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight">{t('app.name')}</h1>
              <p className="text-sm text-zinc-500">{t('app.tagline')}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={resetDemo}
              className="rounded-full border border-zinc-300 bg-white px-3.5 py-2 text-sm font-semibold text-zinc-700 transition hover:border-zinc-400 hover:bg-zinc-100"
            >
              {t('actions.reset')}
            </button>
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="flex h-10 items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-3.5 text-sm font-semibold text-zinc-700 transition hover:border-zinc-400"
            >
              <GlobeHemisphereWest size={17} />
              {lang === 'en' ? 'عربي' : 'English'}
            </button>
          </div>
        </header>

        {/* Month switcher */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1.5 text-sm font-semibold text-zinc-500">
            <CalendarBlank size={17} />
            {t('months.label')}
          </span>
          <div className="flex rounded-full bg-zinc-200/70 p-1" role="group" aria-label={t('months.label')}>
            {MONTHS.map((m) => {
              const active = m.id === monthId
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => switchMonth(m.id)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    active ? 'bg-emerald-600 text-white shadow' : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {t(`months.${m.id === '2026-09' ? 'sep' : m.id === '2026-10' ? 'oct' : 'nov'}`)}
                </button>
              )
            })}
          </div>
          <h2 className="ms-auto text-lg font-bold">{t('header.title')}</h2>
        </div>
        <p className="mt-1 text-sm text-zinc-500">{t('header.subtitle')}</p>

        {/* Summary cards */}
        <section className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Monthly summary">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
              <TrendUp size={15} className="text-emerald-600" />
              {t('summary.income')}
            </p>
            <p className="mt-3 text-2xl font-extrabold leading-none sm:text-3xl">{fmt(month.income)}</p>
            <p className="mt-2 text-xs text-zinc-500">{t('summary.totalBudget')}: {fmt(budgetTotal)}</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
              <TrendDown size={15} className="text-rose-500" />
              {t('summary.spent')}
            </p>
            <p className="mt-3 text-2xl font-extrabold leading-none sm:text-3xl">{fmt(spentTotal)}</p>
            <p className="mt-2 text-xs text-zinc-500">
              {budgetUsedPct}% {t('summary.ofBudget')}
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
              <Wallet size={15} className="text-sky-600" />
              {t('summary.remaining')}
            </p>
            <p className={`mt-3 text-2xl font-extrabold leading-none sm:text-3xl ${remaining < 0 ? 'text-rose-600' : ''}`}>
              {fmt(remaining)}
            </p>
            <p className="mt-2 text-xs text-zinc-500">{t('summary.income')} − {t('summary.spent')}</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
              <PiggyBank size={15} className="text-violet-600" />
              {t('summary.savingsRate')}
            </p>
            <p className="mt-3 text-2xl font-extrabold leading-none sm:text-3xl">{savingsRate}%</p>
            <p className="mt-2 text-xs text-zinc-500">
              {fmt(savedTotal)} {t('savings.saved')}
            </p>
          </div>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {/* Left column: chart + categories */}
          <div className="space-y-6 lg:col-span-2">
            <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold">{t('chart.title')}</h2>
              <p className="mt-0.5 text-xs text-zinc-500">{t('chart.subtitle')}</p>
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="mt-4 w-full"
                role="img"
                aria-label={t('chart.title')}
              >
                {ticks.map((tick) => (
                  <g key={tick}>
                    <line x1={plotLeft} x2={plotRight} y1={yFor(tick)} y2={yFor(tick)} stroke="#e4e4e7" strokeWidth="1" />
                    <text x={plotLeft - 8} y={yFor(tick) + 4} textAnchor="end" fontSize="11" fill="#71717a">
                      {tick === 0 ? '0' : `${tick / 1000}k`}
                    </text>
                  </g>
                ))}
                {chartData.map((d, i) => {
                  const groupW = (plotRight - plotLeft) / chartData.length
                  const cx = plotLeft + groupW * i + groupW / 2
                  const barW = 36
                  const gap = 6
                  const active = d.id === monthId
                  return (
                    <g key={d.id} opacity={active ? 1 : 0.55}>
                      <rect
                        x={cx - barW - gap / 2}
                        y={yFor(d.income)}
                        width={barW}
                        height={plotBottom - yFor(d.income)}
                        rx={5}
                        fill="#059669"
                      />
                      <rect
                        x={cx + gap / 2}
                        y={yFor(d.spent)}
                        width={barW}
                        height={plotBottom - yFor(d.spent)}
                        rx={5}
                        fill="#f43f5e"
                      />
                      <text x={cx - barW / 2 - gap / 2} y={yFor(d.income) - 6} textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">
                        {fmt(d.income)}
                      </text>
                      <text x={cx + barW / 2 + gap / 2} y={yFor(d.spent) - 6} textAnchor="middle" fontSize="11" fontWeight="700" fill="#be123c">
                        {fmt(d.spent)}
                      </text>
                      <text x={cx} y={plotBottom + 20} textAnchor="middle" fontSize="12" fontWeight={active ? '700' : '500'} fill={active ? '#18181b' : '#71717a'}>
                        {t(`months.${d.id === '2026-09' ? 'sep' : d.id === '2026-10' ? 'oct' : 'nov'}`)}
                      </text>
                    </g>
                  )
                })}
              </svg>
              <div className="mt-2 flex items-center justify-center gap-5 text-xs font-semibold text-zinc-600">
                <span className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-sm bg-emerald-600" />
                  {t('chart.income')}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-sm bg-rose-500" />
                  {t('chart.expenses')}
                </span>
              </div>
            </section>

            <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold">{t('categories.title')}</h2>
              <p className="mt-0.5 text-xs text-zinc-500">{t('categories.subtitle')}</p>
              <div className="mt-4 space-y-4">
                {CATEGORIES.map((cat) => {
                  const style = CATEGORY_STYLE[cat]
                  const Icon = style.icon
                  const budget = month.budgets[cat]
                  const used = spent[cat]
                  const pct = budget > 0 ? Math.round((used / budget) * 100) : 0
                  const over = used > budget
                  return (
                    <div key={cat}>
                      <div className="flex items-center gap-3">
                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${style.chip}`}>
                          <Icon size={19} weight="fill" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-bold">{t(`categories.${cat}`)}</span>
                            {over && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-bold text-rose-700">
                                <WarningCircle size={12} weight="fill" />
                                {t('categories.overBudget')} · {t('categories.overBy')} {fmt(used - budget)}
                              </span>
                            )}
                          </span>
                          <span className="mt-0.5 block text-xs text-zinc-500">
                            {t('categories.spent')} {fmt(used)} {t('categories.budget')} {fmt(budget)}
                            {!over && ` · ${fmt(budget - used)} ${t('categories.left')}`}
                          </span>
                        </span>
                        <span className={`shrink-0 text-sm font-extrabold ${over ? 'text-rose-600' : 'text-zinc-900'}`}>
                          {pct}%
                        </span>
                      </div>
                      <div
                        className="mt-2 h-2.5 overflow-hidden rounded-full bg-zinc-100"
                        role="progressbar"
                        aria-valuenow={pct}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={t(`categories.${cat}`)}
                      >
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${over ? 'bg-rose-500' : style.bar}`}
                          style={{ width: `${Math.min(100, pct)}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          </div>

          {/* Right column: savings + add expense */}
          <div className="space-y-6">
            <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
              <h2 className="flex items-center gap-2 text-base font-bold">
                <Target size={19} className="text-violet-600" />
                {t('savings.title')}
              </h2>
              <p className="mt-0.5 text-xs text-zinc-500">{t('savings.subtitle')}</p>
              <p className="mt-4 flex items-end justify-between">
                <span className="text-sm font-semibold text-zinc-600">{t('savings.saved')}</span>
                <span className="text-xl font-extrabold">
                  {fmt(savedTotal)}
                  <span className="text-sm font-semibold text-zinc-400"> / {fmt(month.savingsGoal)}</span>
                </span>
              </p>
              <div
                className="mt-2 h-3 overflow-hidden rounded-full bg-zinc-100"
                role="progressbar"
                aria-valuenow={savingsPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={t('savings.title')}
              >
                <div
                  className="h-full rounded-full bg-violet-500 transition-all duration-500"
                  style={{ width: `${savingsPct}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-zinc-500">
                {savingsPct}% ·{' '}
                {savedTotal >= month.savingsGoal
                  ? t('savings.reached')
                  : `${fmt(month.savingsGoal - savedTotal)} ${t('savings.remaining')}`}
              </p>
              <label htmlFor="savings-amount" className="mt-4 block text-xs font-semibold text-zinc-600">
                {t('savings.addAmount')}
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="savings-amount"
                  type="number"
                  min="0"
                  step="0.01"
                  inputMode="decimal"
                  value={savingsInput}
                  onChange={(e) => setSavingsInput(e.target.value)}
                  placeholder="50"
                  className={inputCls}
                />
                <button
                  type="button"
                  onClick={addToSavings}
                  className="shrink-0 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-violet-500"
                >
                  {t('savings.addButton')}
                </button>
              </div>
              {savingsError && (
                <p className="mt-2 flex items-center gap-1 text-xs font-semibold text-rose-600">
                  <WarningCircle size={14} weight="fill" />
                  {savingsError}
                </p>
              )}
            </section>

            <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
              <h2 className="flex items-center gap-2 text-base font-bold">
                <Plus size={19} className="text-emerald-600" />
                {t('form.title')}
              </h2>
              <p className="mt-0.5 text-xs text-zinc-500">{t('form.subtitle')}</p>
              <div className="mt-4 space-y-3">
                <div>
                  <label htmlFor="expense-category" className="block text-xs font-semibold text-zinc-600">
                    {t('form.category')}
                  </label>
                  <select
                    id="expense-category"
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className={`${inputCls} mt-1.5`}
                  >
                    <option value="">{t('form.selectCategory')}</option>
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {t(`categories.${cat}`)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="expense-amount" className="block text-xs font-semibold text-zinc-600">
                    {t('form.amount')}
                  </label>
                  <input
                    id="expense-amount"
                    type="number"
                    min="0"
                    step="0.01"
                    inputMode="decimal"
                    value={formAmount}
                    onChange={(e) => setFormAmount(e.target.value)}
                    placeholder="25.00"
                    className={`${inputCls} mt-1.5`}
                  />
                </div>
                <div>
                  <label htmlFor="expense-note" className="block text-xs font-semibold text-zinc-600">
                    {t('form.note')}
                  </label>
                  <input
                    id="expense-note"
                    type="text"
                    value={formNote}
                    onChange={(e) => setFormNote(e.target.value)}
                    placeholder={t('form.notePlaceholder')}
                    className={`${inputCls} mt-1.5`}
                  />
                </div>
                <div>
                  <label htmlFor="expense-date" className="block text-xs font-semibold text-zinc-600">
                    {t('form.date')}
                  </label>
                  <input
                    id="expense-date"
                    type="date"
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className={`${inputCls} mt-1.5`}
                  />
                </div>
                {formError && (
                  <p className="flex items-center gap-1 text-xs font-semibold text-rose-600">
                    <WarningCircle size={14} weight="fill" />
                    {formError}
                  </p>
                )}
                <button
                  type="button"
                  onClick={addExpense}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-500"
                >
                  <Plus size={17} weight="bold" />
                  {t('form.add')}
                </button>
              </div>
            </section>
          </div>
        </div>

        {/* Transactions */}
        <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="text-base font-bold">{t('transactions.title')}</h2>
              <p className="mt-0.5 text-xs text-zinc-500">{t('transactions.subtitle')}</p>
            </div>
            <p className="text-sm font-semibold text-zinc-600">
              {txns.length} {t('transactions.count')} · {fmt(spentTotal)}
            </p>
          </div>
          {sortedTxns.length === 0 ? (
            <p className="mt-6 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 px-4 py-8 text-center text-sm text-zinc-500">
              {t('transactions.empty')}
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-zinc-100">
              {sortedTxns.map((tx) => {
                const style = CATEGORY_STYLE[tx.category]
                const Icon = style.icon
                return (
                  <li key={tx.id} className="flex items-center gap-3 py-3">
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${style.chip}`}>
                      <Icon size={18} weight="fill" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold">{noteLabel(tx)}</span>
                      <span className="block text-xs text-zinc-500">
                        {t(`categories.${tx.category}`)} · {fmtDate(tx.date)}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1 text-sm font-extrabold text-rose-600">
                      <ArrowDown size={14} weight="bold" />
                      {fmt(tx.amount)}
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteTxn(tx.id)}
                      aria-label={t('transactions.delete')}
                      title={t('transactions.delete')}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-zinc-400 transition hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash size={17} />
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </section>

        <footer className="mt-10 border-t border-zinc-200 pt-5 pb-2 text-center">
          <p className="text-xs text-zinc-500">{t('footer.demo')}</p>
          <p className="mt-1 text-xs text-zinc-400">{t('footer.madeWith')}</p>
        </footer>
      </div>
    </div>
  )
}
