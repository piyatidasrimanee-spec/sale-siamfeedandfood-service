import { useEffect, useState } from 'react';
import type { TranslationDict } from '../data/i18n';
import type { QuotationData } from '../types';
import { BrandLogo } from './BrandLogo';

interface QuotationBuilderProps {
  quotation: QuotationData;
  prefillCustomer?: string;
  onSaveQuotation: (data: QuotationData) => void;
  t: TranslationDict;
}

export function QuotationBuilder({
  quotation,
  prefillCustomer,
  onSaveQuotation,
  t,
}: QuotationBuilderProps) {
  const [customer, setCustomer] = useState(prefillCustomer || quotation.customer);
  const [period, setPeriod] = useState(quotation.period);
  const [docDate, setDocDate] = useState(quotation.date);
  const [items, setItems] = useState(quotation.items);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (prefillCustomer) {
      setCustomer(prefillCustomer);
    }
  }, [prefillCustomer]);

  function handlePriceChange(idx: number, raw: string) {
    const parsed = parseFloat(raw);
    setItems((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, price: Number.isNaN(parsed) ? 0 : parsed } : item)),
    );
    setSavedNotice(false);
  }

  function handleSave() {
    onSaveQuotation({
      customer: customer.trim() || quotation.customer,
      period,
      date: docDate,
      items,
    });
    setSavedNotice(true);
  }

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-6">
      {/* Action Toolbar */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
            {t.quoteTitle}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">{t.quoteDesc}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              print
            </span>
            <span className="font-body text-label-lg">{t.btnPrintQuote}</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              save
            </span>
            <span className="font-body text-label-lg">{t.btnSaveQuote}</span>
          </button>
        </div>
      </div>

      {savedNotice && (
        <p
          role="status"
          className="no-print font-body text-body-md text-on-success-container bg-success-container px-4 py-2.5 rounded-md"
        >
          {t.quoteSavedMsg}
        </p>
      )}

      {/* Formal Quotation Document Sheet (Modeled after เสนอราคา 69.pdf) */}
      <article className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-6 sm:p-8 flex flex-col gap-6 shadow-sm">
        {/* Document Header */}
        <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b-2 border-light-primary pb-5">
          <div className="flex items-start gap-4">
            <BrandLogo
              alt="โลโก้ บริษัท ไก่นำโชค จำกัด"
              className="w-16 h-16 rounded-full object-cover border border-light-outline-variant shrink-0"
            />
            <div>
              <h2 className="font-headline text-headline-md text-light-primary">
                บริษัท ไก่นำโชค จำกัด (สยามฟีดแอนด์ฟู้ด)
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-balance">
                85/198 ม.9 ต.บางเลน อ.บางใหญ่ จ.นนทบุรี 11140
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                โทร. 02-0408244 / 086-3177110 • FAX. 02-0408244 ต่อ 206
              </p>
            </div>
          </div>

          <div className="sm:text-right flex flex-col gap-1 shrink-0">
            <span className="inline-block self-start sm:self-end px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-md">
              {t.docBadge}
            </span>
            <p className="font-mono text-mono-md text-light-on-surface">QT-2569-1201</p>
          </div>
        </header>

        {/* Customer & Effective Period Inputs */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-light-surface-container-low p-4 rounded-md border border-light-outline-variant">
          <label className="flex flex-col gap-1">
            <span className="font-body text-label-md text-light-on-surface">{t.lblCustomer}</span>
            <input
              type="text"
              value={customer}
              onChange={(e) => {
                setCustomer(e.target.value);
                setSavedNotice(false);
              }}
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-1.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-body text-label-md text-light-on-surface">{t.lblPeriod}</span>
            <input
              type="text"
              value={period}
              onChange={(e) => {
                setPeriod(e.target.value);
                setSavedNotice(false);
              }}
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-1.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-body text-label-md text-light-on-surface">{t.lblDocDate}</span>
            <input
              type="text"
              value={docDate}
              onChange={(e) => {
                setDocDate(e.target.value);
                setSavedNotice(false);
              }}
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-1.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            />
          </label>
        </section>

        {/* Volume Discount Tiers Banner */}
        <div className="rounded-md bg-light-secondary-container/40 border border-light-outline-variant px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-body text-label-lg text-light-on-surface">{t.tierBanner}</span>
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-md">
              {t.tier100Badge}
            </span>
            <span className="px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-body text-label-md">
              {t.tier200Badge}
            </span>
          </div>
        </div>

        {/* Quotation Price Table (25 Items from เสนอราคา 69.pdf) */}
        <div className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-primary text-light-on-primary">
              <tr>
                <th scope="col" className="px-4 py-3 font-body text-label-md">
                  #
                </th>
                <th scope="col" className="px-4 py-3 font-body text-label-md">
                  {t.colItem}
                </th>
                <th scope="col" className="px-4 py-3 font-body text-label-md">
                  {t.colPack}
                </th>
                <th scope="col" className="px-4 py-3 font-body text-label-md">
                  {t.colSize}
                </th>
                <th scope="col" className="px-4 py-3 text-right font-body text-label-md">
                  {t.colPrice}
                </th>
                <th scope="col" className="px-4 py-3 text-right font-body text-label-md whitespace-nowrap">
                  100+ kg (-5%)
                </th>
                <th scope="col" className="px-4 py-3 text-right font-body text-label-md whitespace-nowrap">
                  200+ kg (-7%)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {items.map((item, idx) => {
                const p100 = (item.price * 0.95).toFixed(2);
                const p200 = (item.price * 0.93).toFixed(2);
                return (
                  <tr key={item.name} className="hover:bg-light-surface-container-low">
                    <td className="px-4 py-2 font-mono text-body-sm text-light-on-surface-variant tabular-nums">
                      {idx + 1}
                    </td>
                    <td className="px-4 py-2 font-body text-body-md text-light-on-surface">{item.name}</td>
                    <td className="px-4 py-2 font-body text-body-md text-light-on-surface-variant whitespace-nowrap">
                      {item.pack}
                    </td>
                    <td className="px-4 py-2 font-body text-body-md text-light-on-surface-variant whitespace-nowrap">
                      {item.size}
                    </td>
                    <td className="px-4 py-2 text-right">
                      <input
                        type="number"
                        step="0.5"
                        min="0"
                        value={item.price}
                        onChange={(e) => handlePriceChange(idx, e.target.value)}
                        aria-label={`${item.name} price`}
                        className="w-24 text-right rounded border border-light-outline-variant bg-light-surface-container-lowest px-2 py-1 font-mono text-mono-md text-light-primary font-semibold tabular-nums focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                      />
                    </td>
                    <td className="px-4 py-2 text-right font-mono text-mono-md text-light-on-surface tabular-nums whitespace-nowrap">
                      {p100}
                    </td>
                    <td className="px-4 py-2 text-right font-mono text-mono-md text-on-success-container font-semibold tabular-nums whitespace-nowrap">
                      {p200}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Terms & Signature (from เสนอราคา 69.pdf) */}
        <footer className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-4 border-t border-light-outline-variant">
          <div className="md:col-span-8 flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant">
            <p className="font-body text-label-md text-light-on-surface">{t.termsTitle}</p>
            <p className="text-balance">
              • ส่วนลดปริมาณ: ซื้อครบ 100 กก. ขึ้นไป ลด 5% | ซื้อครบ 200 กก. ขึ้นไป ลด 7%
            </p>
            <p className="text-balance">
              • ระยะเวลายืนราคา 15 วัน (ประกาศราคาไม่เกินวันที่ 9 และ 19 ของทุกเดือน)
            </p>
            <p className="text-balance">
              • Lead time ในการสั่งซื้อ: แจ้ง PO ยืนยันล่วงหน้า 3 วันก่อนวันจัดส่ง โดยต้องแจ้งก่อน 12.00 น.
            </p>
            <p>• อายุสินค้า 7 วันหลังจากวันผลิต • ปริมาณขั้นต่ำต่อรอบ 800 กก. (+/- 10%) • จัดส่ง จันทร์–ศุกร์</p>
            <p>• Credit term: ชำระเงินภายใน 2 วันหลังจากตรวจรับสินค้า</p>
          </div>
          <div className="md:col-span-4 flex flex-col items-start md:items-end justify-end gap-1">
            <p className="font-body text-body-sm text-light-on-surface-variant">ขอแสดงความนับถือ</p>
            <p className="font-headline text-headline-sm text-light-on-surface pt-4">
              นรินทร์ ยุรยาตร์สัมพันธ์
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              ผู้จัดการฝ่ายขายไก่สดภายในประเทศ
            </p>
          </div>
        </footer>
      </article>
    </main>
  );
}
