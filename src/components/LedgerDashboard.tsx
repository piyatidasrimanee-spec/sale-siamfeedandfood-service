import { useState, type FormEvent } from 'react';
import { LEDGER_CATEGORIES } from '../data/catalog';
import type { TranslationDict } from '../data/i18n';
import type { LedgerFilter, Transaction, TxType } from '../types';
import { formatTHB } from '../utils/storage';

interface LedgerDashboardProps {
  transactions: Transaction[];
  onAddTransaction: (tx: Omit<Transaction, 'id'>) => void;
  onDeleteTransaction: (id: string) => void;
  t: TranslationDict;
}

export function LedgerDashboard({
  transactions,
  onAddTransaction,
  onDeleteTransaction,
  t,
}: LedgerDashboardProps) {
  const [txType, setTxType] = useState<TxType>('income');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [category, setCategory] = useState<string>(LEDGER_CATEGORIES[0]);
  const [note, setNote] = useState('');
  const [amount, setAmount] = useState('');
  const [filter, setFilter] = useState<LedgerFilter>('all');
  const [search, setSearch] = useState('');

  let totalIncome = 0;
  let totalExpense = 0;
  for (const item of transactions) {
    if (item.type === 'income') totalIncome += Number(item.amount);
    else totalExpense += Number(item.amount);
  }
  const netBalance = totalIncome - totalExpense;

  const query = search.trim().toLowerCase();
  const filtered = transactions.filter((item) => {
    if (filter !== 'all' && item.type !== filter) return false;
    if (
      query &&
      !(
        item.note.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.date.includes(query)
      )
    ) {
      return false;
    }
    return true;
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    const trimmedNote = note.trim();
    if (!date || !trimmedNote || Number.isNaN(parsedAmount) || parsedAmount <= 0) return;

    onAddTransaction({
      date,
      type: txType,
      category,
      note: trimmedNote,
      amount: parsedAmount,
    });
    setNote('');
    setAmount('');
  }

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-6">
      {/* Page Title & Persistence Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
            {t.ledgerTitle}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">{t.ledgerDesc}</p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <span
            role="status"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success-container text-on-success-container"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              cloud_done
            </span>
            <span className="font-body text-label-md whitespace-nowrap">{t.localSaved}</span>
          </span>
        </div>
      </div>

      {/* KPI Summary Row */}
      <section aria-label="Financial summary" className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
        <article className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col justify-between gap-3">
          <header className="flex items-center justify-between gap-2">
            <span className="font-body text-label-lg text-light-on-surface-variant">{t.kpiIncome}</span>
            <span className="w-9 h-9 rounded-full bg-success-container text-on-success-container inline-flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                trending_up
              </span>
            </span>
          </header>
          <p className="font-headline text-headline-lg text-success tabular-nums">
            {formatTHB(totalIncome)}
          </p>
        </article>

        <article className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col justify-between gap-3">
          <header className="flex items-center justify-between gap-2">
            <span className="font-body text-label-lg text-light-on-surface-variant">{t.kpiExpense}</span>
            <span className="w-9 h-9 rounded-full bg-light-error-container text-light-on-error-container inline-flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                trending_down
              </span>
            </span>
          </header>
          <p className="font-headline text-headline-lg text-light-error tabular-nums">
            {formatTHB(totalExpense)}
          </p>
        </article>

        <article className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col justify-between gap-3">
          <header className="flex items-center justify-between gap-2">
            <span className="font-body text-label-lg text-light-on-surface-variant">{t.kpiBalance}</span>
            <span className="w-9 h-9 rounded-full bg-light-secondary-container text-light-on-secondary-container inline-flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                payments
              </span>
            </span>
          </header>
          <p className="font-headline text-headline-lg text-light-primary tabular-nums">
            {formatTHB(netBalance)}
          </p>
        </article>
      </section>

      {/* Entry Form + Transaction Ledger Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Add Transaction Form */}
        <section className="lg:col-span-4 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2 border-b border-light-outline-variant pb-3">
            <h2 className="font-headline text-headline-sm text-light-on-surface">{t.formTitle}</h2>
            <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
              edit_note
            </span>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Type Toggle */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTxType('income')}
                className={`py-2.5 px-3 rounded border font-body text-label-lg flex items-center justify-center gap-1.5 transition-colors duration-150 ${
                  txType === 'income'
                    ? 'border-success bg-success-container text-on-success-container'
                    : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  add_circle
                </span>
                <span>{t.typeIncome}</span>
              </button>

              <button
                type="button"
                onClick={() => setTxType('expense')}
                className={`py-2.5 px-3 rounded border font-body text-label-lg flex items-center justify-center gap-1.5 transition-colors duration-150 ${
                  txType === 'expense'
                    ? 'border-light-error bg-light-error-container text-light-on-error-container'
                    : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  remove_circle
                </span>
                <span>{t.typeExpense}</span>
              </button>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-body text-label-md text-light-on-surface">{t.labelDate}</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-body text-label-md text-light-on-surface">{t.labelCategory}</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
              >
                {LEDGER_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-body text-label-md text-light-on-surface">{t.labelNote}</span>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                required
                placeholder={t.notePlaceholder}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-body text-label-md text-light-on-surface">{t.labelAmount}</span>
              <input
                type="number"
                min="1"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                placeholder="0.00"
                inputMode="decimal"
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-mono text-mono-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
              />
            </label>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                save
              </span>
              <span className="font-body text-label-lg">{t.btnSave}</span>
            </button>
          </form>
        </section>

        {/* Right: Ledger Table */}
        <section className="lg:col-span-8 flex flex-col gap-4">
          <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              {(
                [
                  { id: 'all', label: t.filterAll },
                  { id: 'income', label: t.typeIncome },
                  { id: 'expense', label: t.typeExpense },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-full font-body text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    filter === tab.id
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative flex items-center w-full sm:w-64">
              <span
                aria-hidden="true"
                className="material-symbols-outlined absolute left-3 text-light-outline text-body-lg"
              >
                search
              </span>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.searchTxPlaceholder}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-low pl-9 pr-3 py-1.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              />
            </div>
          </div>

          <div className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container border-b border-light-outline-variant">
                <tr>
                  <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-body text-label-md">
                    {t.colDate}
                  </th>
                  <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-body text-label-md">
                    {t.colDetail}
                  </th>
                  <th scope="col" className="px-4 py-3 text-light-on-surface-variant font-body text-label-md">
                    {t.colType}
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-right text-light-on-surface-variant font-body text-label-md"
                  >
                    {t.colAmount}
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-right text-light-on-surface-variant font-body text-label-md"
                  >
                    {t.colAction}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-10 text-center font-body text-body-md text-light-on-surface-variant"
                    >
                      {t.emptyLedger}
                    </td>
                  </tr>
                ) : (
                  filtered.map((item) => {
                    const isInc = item.type === 'income';
                    return (
                      <tr
                        key={item.id}
                        className="bg-light-surface-container-lowest hover:bg-light-surface-container-low transition-colors duration-150"
                      >
                        <td className="px-4 py-3 whitespace-nowrap font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                          {item.date}
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-body text-body-md text-light-on-surface font-medium">{item.note}</p>
                          <p className="font-body text-body-sm text-light-on-surface-variant">{item.category}</p>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-body text-label-md ${
                              isInc
                                ? 'bg-success-container text-on-success-container'
                                : 'bg-light-error-container text-light-on-error-container'
                            }`}
                          >
                            {isInc ? t.typeIncome : t.typeExpense}
                          </span>
                        </td>
                        <td
                          className={`px-4 py-3 text-right whitespace-nowrap font-mono text-mono-md font-semibold tabular-nums ${
                            isInc ? 'text-on-success-container' : 'text-light-on-error-container'
                          }`}
                        >
                          {isInc ? '+' : '-'}
                          {formatTHB(item.amount)}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => onDeleteTransaction(item.id)}
                            aria-label="Delete entry"
                            className="inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface-variant hover:bg-light-error-container hover:text-light-on-error-container transition-colors duration-150"
                          >
                            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                              delete
                            </span>
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
