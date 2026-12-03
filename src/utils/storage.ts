export const STORAGE_KEYS = {
  LEDGER: 'knc_ledger_v1',
  LANG: 'knc_lang_v1',
  USER: 'knc_firebase_user_v1',
  CART: 'knc_cart_v1',
  QUOTATION: 'knc_quotation_v1',
  QUOTE_CUSTOMER: 'knc_quote_customer_v1',
} as const;

export function safeGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function safeSet<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export function safeRemove(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore storage errors
  }
}

export function formatTHB(amount: number): string {
  return (
    '฿' +
    Number(amount || 0).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}
