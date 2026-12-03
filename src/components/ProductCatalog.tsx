import { useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import type { TranslationDict } from '../data/i18n';
import type { CartMap, LangCode } from '../types';
import { formatTHB } from '../utils/storage';

interface ProductCatalogProps {
  cart: CartMap;
  onUpdateQty: (id: string, delta: number) => void;
  onRecordIncome: (customer: string, netTotal: number, weight: number, rate: number) => void;
  onBuildQuotation: (customer: string) => void;
  lang: LangCode;
  t: TranslationDict;
}

export function ProductCatalog({
  cart,
  onUpdateQty,
  onRecordIncome,
  onBuildQuotation,
  lang,
  t,
}: ProductCatalogProps) {
  const [search, setSearch] = useState('');
  const [customer, setCustomer] = useState('');
  const [feedback, setFeedback] = useState('');

  const query = search.trim().toLowerCase();
  const filteredProducts = PRODUCTS.filter(
    (p) =>
      !query ||
      p.th.toLowerCase().includes(query) ||
      p.en.toLowerCase().includes(query) ||
      p.my.toLowerCase().includes(query) ||
      p.id.includes(query),
  );

  const cartEntries = Object.entries(cart)
    .map(([id, qty]) => {
      const product = PRODUCTS.find((p) => p.id === id);
      return product && qty > 0 ? { product, qty } : null;
    })
    .filter((entry): entry is { product: (typeof PRODUCTS)[number]; qty: number } => entry !== null);

  let totalBags = 0;
  let totalWeight = 0;
  let subtotal = 0;
  for (const { product, qty } of cartEntries) {
    totalBags += qty;
    const weight = qty * product.packKg;
    totalWeight += weight;
    subtotal += weight * product.priceKg;
  }

  const discountRate = totalWeight >= 200 ? 0.07 : totalWeight >= 100 ? 0.05 : 0;
  const discountAmt = subtotal * discountRate;
  const netTotal = subtotal - discountAmt;

  function handleRecordIncome() {
    if (netTotal <= 0) return;
    const customerName = customer.trim() || t.defaultCustomer;
    onRecordIncome(customerName, netTotal, totalWeight, discountRate);
    setFeedback(
      lang === 'en'
        ? `Recorded income ${formatTHB(netTotal)} into the ledger.`
        : lang === 'my'
          ? `ဝင်ငွေ ${formatTHB(netTotal)} ကို စာရင်းထဲသို့ သွင်းပြီးပါပြီ။`
          : `บันทึกรายรับ ${formatTHB(netTotal)} เข้าบัญชีเรียบร้อยแล้ว`,
    );
  }

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-6">
      {/* Header & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
            {t.catalogTitle}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">{t.catalogDesc}</p>
        </div>

        <div className="relative flex items-center w-full sm:w-72">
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
            placeholder={t.searchProdPlaceholder}
            className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-3.5 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Catalog Grid (15 cuts from price.jpg) */}
        <section
          aria-label="Chicken cuts catalog"
          className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 items-stretch"
        >
          {filteredProducts.map((p) => {
            const name = p[lang] || p.th;
            const qty = cart[p.id] || 0;
            const bagPrice = p.packKg * p.priceKg;

            return (
              <article
                key={p.id}
                className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col justify-between gap-3"
              >
                <header className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-7 h-7 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-label-md inline-flex items-center justify-center shrink-0">
                      {p.id}
                    </span>
                    <h3 className="font-headline text-headline-sm text-light-on-surface truncate" title={name}>
                      {name}
                    </h3>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-light-surface-variant text-light-on-surface-variant font-mono text-label-md tabular-nums shrink-0">
                    ฿{p.priceKg}/kg
                  </span>
                </header>

                <div className="flex items-center justify-between text-body-sm text-light-on-surface-variant">
                  <span>
                    {t.protein}{' '}
                    <strong className="text-light-primary tabular-nums">{p.protein}</strong> {t.per100g}
                  </span>
                  <span>{t.bag}</span>
                </div>

                <footer className="pt-2 border-t border-light-outline-variant flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-md text-light-on-surface font-semibold tabular-nums">
                    ฿{bagPrice.toLocaleString()}
                  </span>

                  {qty > 0 ? (
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(p.id, -1)}
                        aria-label={`Decrease ${name}`}
                        className="w-8 h-8 rounded bg-light-surface-container text-light-on-surface font-bold hover:bg-light-surface-container-high transition-colors"
                      >
                        -
                      </button>
                      <span className="w-7 text-center font-mono text-mono-md tabular-nums">{qty}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(p.id, 1)}
                        aria-label={`Increase ${name}`}
                        className="w-8 h-8 rounded bg-light-primary text-light-on-primary font-bold hover:bg-light-primary-container transition-colors"
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setFeedback('');
                        onUpdateQty(p.id, 1);
                      }}
                      className="px-3 py-1.5 rounded bg-light-primary text-light-on-primary font-body text-label-md hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      {t.add}
                    </button>
                  )}
                </footer>
              </article>
            );
          })}
        </section>

        {/* Sticky Order Summary Cart */}
        <aside className="lg:col-span-4 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col gap-4 lg:sticky lg:top-24">
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
            <h2 className="font-headline text-headline-sm text-light-on-surface">{t.cartTitle}</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-md tabular-nums">
              {totalBags}
            </span>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-body text-label-md text-light-on-surface">{t.customerLabel}</span>
            <input
              type="text"
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              placeholder={t.customerPlaceholder}
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            />
          </label>

          <div className="flex flex-col gap-2 max-h-64 overflow-y-auto divide-y divide-light-outline-variant">
            {cartEntries.length === 0 ? (
              <p className="py-4 text-center font-body text-body-sm text-light-on-surface-variant">
                {t.emptyCartText}
              </p>
            ) : (
              cartEntries.map(({ product, qty }) => {
                const sub = qty * product.packKg * product.priceKg;
                return (
                  <div key={product.id} className="py-2 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-body text-body-md text-light-on-surface truncate">
                        {product[lang] || product.th}
                      </p>
                      <p className="font-mono text-body-sm text-light-on-surface-variant tabular-nums">
                        {qty} × {product.packKg} kg (฿{product.priceKg}/kg)
                      </p>
                    </div>
                    <span className="font-mono text-mono-md text-light-on-surface font-semibold tabular-nums shrink-0">
                      ฿{sub.toLocaleString()}
                    </span>
                  </div>
                );
              })
            )}
          </div>

          <div className="rounded bg-light-secondary-container/40 border border-light-outline-variant px-3 py-2 flex items-center justify-between gap-2">
            <span className="font-body text-body-sm text-light-on-surface">{t.discountBannerText}</span>
            <span
              className={`px-2 py-0.5 rounded-full font-mono text-label-sm shrink-0 ${
                discountRate > 0
                  ? 'bg-success-container text-on-success-container'
                  : 'bg-light-surface-container text-light-on-surface-variant'
              }`}
            >
              {discountRate > 0 ? `-${Math.round(discountRate * 100)}%` : '0%'}
            </span>
          </div>

          <div className="border-t border-light-outline-variant pt-3 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-light-on-surface-variant">{t.totalWeight}</span>
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                {totalWeight} {t.unitKg}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-light-on-surface-variant">{t.subtotalLabel}</span>
              <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                {formatTHB(subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-on-success-container">{t.discountLabel}</span>
              <span className="font-mono text-mono-md text-on-success-container tabular-nums">
                -{formatTHB(discountAmt)}
              </span>
            </div>
            <div className="flex items-center justify-between pt-1 border-t border-light-outline-variant">
              <span className="font-body text-label-lg text-light-on-surface">{t.totalAmount}</span>
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                {formatTHB(netTotal)}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <button
              type="button"
              onClick={handleRecordIncome}
              disabled={netTotal <= 0}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                add_task
              </span>
              <span className="font-body text-label-lg">{t.btnRecordIncome}</span>
            </button>

            <button
              type="button"
              onClick={() => onBuildQuotation(customer.trim())}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-secondary-container text-light-on-secondary-container hover:opacity-90 transition-opacity duration-150"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                description
              </span>
              <span className="font-body text-label-lg">{t.btnMakeQuote}</span>
            </button>
          </div>

          {feedback && (
            <p
              role="status"
              className="font-body text-body-sm text-on-success-container bg-success-container px-3 py-2 rounded"
            >
              {feedback}
            </p>
          )}
        </aside>
      </div>
    </main>
  );
}
