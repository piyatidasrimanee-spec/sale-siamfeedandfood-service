export type LangCode = 'th' | 'en' | 'my';

export type ScreenId = 'ledger' | 'catalog' | 'quotation' | 'auth';

export type TxType = 'income' | 'expense';

export type LedgerFilter = 'all' | 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string;
  type: TxType;
  category: string;
  note: string;
  amount: number;
}

export interface ChickenProduct {
  id: string;
  th: string;
  en: string;
  my: string;
  protein: number;
  packKg: number;
  priceKg: number;
  image?: string;
}

export interface PromoShowcaseItem {
  id: string;
  src: string;
  th: string;
  en: string;
  my: string;
  captionTh: string;
  captionEn: string;
  captionMy: string;
}

export type CartMap = Record<string, number>;

export interface QuotationItem {
  name: string;
  pack: string;
  size: string;
  price: number;
}

export interface QuotationData {
  customer: string;
  period: string;
  date: string;
  items: QuotationItem[];
}

export interface SyncUser {
  email: string;
  projectId: string;
  signedInAt: string;
}
