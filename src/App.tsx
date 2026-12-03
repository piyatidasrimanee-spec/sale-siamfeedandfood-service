import { useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { GmailSignIn } from './components/GmailSignIn';
import { LedgerDashboard } from './components/LedgerDashboard';
import { ProductCatalog } from './components/ProductCatalog';
import { QuotationBuilder } from './components/QuotationBuilder';
import { DEFAULT_QUOTE_ITEMS, DEFAULT_TXS } from './data/catalog';
import { I18N } from './data/i18n';
import type {
  CartMap,
  LangCode,
  QuotationData,
  ScreenId,
  SyncUser,
  Transaction,
} from './types';
import { safeGet, safeRemove, safeSet, STORAGE_KEYS } from './utils/storage';

const DEFAULT_QUOTATION: QuotationData = {
  customer: 'ร้านข้าวมันไก่ & คู่ค้าขายส่ง',
  period: '1 ธันวาคม 2569 - 15 ธันวาคม 2569',
  date: '23 พฤศจิกายน 2569',
  items: DEFAULT_QUOTE_ITEMS,
};

function readInitialScreen(): ScreenId {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'ledger' || hash === 'catalog' || hash === 'quotation' || hash === 'auth') {
    return hash;
  }
  return 'ledger';
}

export default function App() {
  const [screen, setScreen] = useState<ScreenId>(readInitialScreen);
  const [lang, setLang] = useState<LangCode>(() => safeGet<LangCode>(STORAGE_KEYS.LANG, 'th'));

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = safeGet<Transaction[] | null>(STORAGE_KEYS.LEDGER, null);
    if (!saved) {
      safeSet(STORAGE_KEYS.LEDGER, DEFAULT_TXS);
      return DEFAULT_TXS;
    }
    return saved;
  });

  const [cart, setCart] = useState<CartMap>(() => safeGet<CartMap>(STORAGE_KEYS.CART, {}));

  const [quotation, setQuotation] = useState<QuotationData>(() =>
    safeGet<QuotationData>(STORAGE_KEYS.QUOTATION, DEFAULT_QUOTATION),
  );

  const [quoteCustomerPrefill, setQuoteCustomerPrefill] = useState<string>(() =>
    safeGet<string>(STORAGE_KEYS.QUOTE_CUSTOMER, ''),
  );

  const [user, setUser] = useState<SyncUser | null>(() =>
    safeGet<SyncUser | null>(STORAGE_KEYS.USER, null),
  );

  useEffect(() => {
    const onHashChange = () => setScreen(readInitialScreen());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function handleNavigate(next: ScreenId) {
    setScreen(next);
    window.location.hash = next;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleChangeLang(nextLang: LangCode) {
    setLang(nextLang);
    safeSet(STORAGE_KEYS.LANG, nextLang);
  }

  function handleAddTransaction(tx: Omit<Transaction, 'id'>) {
    const next: Transaction[] = [{ ...tx, id: `tx-${Date.now()}` }, ...transactions];
    setTransactions(next);
    safeSet(STORAGE_KEYS.LEDGER, next);
  }

  function handleDeleteTransaction(id: string) {
    const next = transactions.filter((item) => item.id !== id);
    setTransactions(next);
    safeSet(STORAGE_KEYS.LEDGER, next);
  }

  function handleUpdateCartQty(id: string, delta: number) {
    const nextQty = (cart[id] || 0) + delta;
    const nextCart: CartMap = { ...cart };
    if (nextQty <= 0) {
      delete nextCart[id];
    } else {
      nextCart[id] = nextQty;
    }
    setCart(nextCart);
    safeSet(STORAGE_KEYS.CART, nextCart);
  }

  function handleRecordOrderIncome(customer: string, netTotal: number, weight: number, rate: number) {
    const tierText = rate > 0 ? ` ลด ${Math.round(rate * 100)}%` : '';
    const nextTx: Transaction = {
      id: `tx-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      type: 'income',
      category: 'ขายส่งชิ้นส่วนไก่สด',
      note: `${customer} (${weight} กก.${tierText})`,
      amount: netTotal,
    };
    const nextList = [nextTx, ...transactions];
    setTransactions(nextList);
    safeSet(STORAGE_KEYS.LEDGER, nextList);
    setCart({});
    safeSet(STORAGE_KEYS.CART, {});
  }

  function handleBuildQuotation(customer: string) {
    if (customer) {
      setQuoteCustomerPrefill(customer);
      safeSet(STORAGE_KEYS.QUOTE_CUSTOMER, customer);
    }
    handleNavigate('quotation');
  }

  function handleSaveQuotation(data: QuotationData) {
    setQuotation(data);
    safeSet(STORAGE_KEYS.QUOTATION, data);
  }

  function handleSignIn(email: string) {
    const nextUser: SyncUser = {
      email,
      projectId: 'sale-feed-sg',
      signedInAt: new Date().toISOString(),
    };
    setUser(nextUser);
    safeSet(STORAGE_KEYS.USER, nextUser);
  }

  function handleSignOut() {
    setUser(null);
    safeRemove(STORAGE_KEYS.USER);
  }

  const t = I18N[lang] || I18N.th;

  if (screen === 'auth') {
    return (
      <GmailSignIn
        user={user}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
        onBack={() => handleNavigate('ledger')}
        lang={lang}
        onChangeLang={handleChangeLang}
        t={t}
      />
    );
  }

  return (
    <AppShell
      activeScreen={screen}
      onNavigate={handleNavigate}
      lang={lang}
      onChangeLang={handleChangeLang}
      user={user}
      t={t}
    >
      {screen === 'ledger' && (
        <LedgerDashboard
          transactions={transactions}
          onAddTransaction={handleAddTransaction}
          onDeleteTransaction={handleDeleteTransaction}
          t={t}
        />
      )}
      {screen === 'catalog' && (
        <ProductCatalog
          cart={cart}
          onUpdateQty={handleUpdateCartQty}
          onRecordIncome={handleRecordOrderIncome}
          onBuildQuotation={handleBuildQuotation}
          lang={lang}
          t={t}
        />
      )}
      {screen === 'quotation' && (
        <QuotationBuilder
          quotation={quotation}
          prefillCustomer={quoteCustomerPrefill}
          onSaveQuotation={handleSaveQuotation}
          t={t}
        />
      )}
    </AppShell>
  );
}
