import type { ReactNode } from 'react';
import type { TranslationDict } from '../data/i18n';
import type { LangCode, ScreenId, SyncUser } from '../types';
import { BrandLogo } from './BrandLogo';

interface AppShellProps {
  activeScreen: Exclude<ScreenId, 'auth'>;
  onNavigate: (screen: ScreenId) => void;
  lang: LangCode;
  onChangeLang: (lang: LangCode) => void;
  user: SyncUser | null;
  t: TranslationDict;
  children: ReactNode;
}

export function AppShell({
  activeScreen,
  onNavigate,
  lang,
  onChangeLang,
  user,
  t,
  children,
}: AppShellProps) {
  const authChipLabel = user?.email ? user.email.split('@')[0] : t.signInBtn;

  return (
    <div className="bg-light-surface text-light-on-surface min-h-screen flex flex-col pb-20 md:pb-0">
      {/* Shared Top App Shell */}
      <header className="no-print sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('ledger')}
            className="flex items-center gap-3 min-w-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
          >
            <BrandLogo alt="โลโก้ ไก่นำโชค" />
            <div className="min-w-0">
              <p className="font-headline text-headline-sm text-light-primary truncate">{t.brandName}</p>
              <p className="font-body text-body-sm text-light-on-surface-variant truncate hidden sm:block">
                {t.brandSub}
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
            <button
              type="button"
              onClick={() => onNavigate('ledger')}
              aria-current={activeScreen === 'ledger' ? 'page' : undefined}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                activeScreen === 'ledger'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                account_balance_wallet
              </span>
              <span className="font-body text-label-lg">{t.navLedger}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              aria-current={activeScreen === 'catalog' ? 'page' : undefined}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                activeScreen === 'catalog'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                shopping_basket
              </span>
              <span className="font-body text-label-lg">{t.navProducts}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('quotation')}
              aria-current={activeScreen === 'quotation' ? 'page' : undefined}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                activeScreen === 'quotation'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                description
              </span>
              <span className="font-body text-label-lg">{t.navQuotation}</span>
            </button>
          </nav>

          {/* Language Switcher & Gmail Account */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-full bg-light-surface-container p-0.5 border border-light-outline-variant"
            >
              {(['th', 'en', 'my'] as const).map((code) => {
                const label = code === 'th' ? 'ไทย' : code === 'en' ? 'EN' : 'မြန်မာ';
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeLang(code)}
                    className={`px-2.5 py-1 rounded-full font-body text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-light-secondary-container text-light-on-secondary-container'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('auth')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-low hover:bg-light-surface-container transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span
                className="material-symbols-outlined text-body-md text-light-primary"
                aria-hidden="true"
              >
                {user ? 'verified_user' : 'account_circle'}
              </span>
              <span className="font-body text-label-md text-light-on-surface hidden sm:inline max-w-28 truncate">
                {authChipLabel}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      {children}

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="no-print md:hidden fixed bottom-0 inset-x-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant grid grid-cols-3 h-16"
      >
        <button
          type="button"
          onClick={() => onNavigate('ledger')}
          aria-current={activeScreen === 'ledger' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-0.5 ${
            activeScreen === 'ledger' ? 'text-light-primary' : 'text-light-on-surface-variant'
          }`}
        >
          <span
            className="material-symbols-outlined text-body-lg"
            style={activeScreen === 'ledger' ? { fontVariationSettings: "'FILL' 1" } : undefined}
            aria-hidden="true"
          >
            account_balance_wallet
          </span>
          <span className="font-body text-label-sm">{t.navLedgerShort}</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('catalog')}
          aria-current={activeScreen === 'catalog' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-0.5 ${
            activeScreen === 'catalog' ? 'text-light-primary' : 'text-light-on-surface-variant'
          }`}
        >
          <span
            className="material-symbols-outlined text-body-lg"
            style={activeScreen === 'catalog' ? { fontVariationSettings: "'FILL' 1" } : undefined}
            aria-hidden="true"
          >
            shopping_basket
          </span>
          <span className="font-body text-label-sm">{t.navProductsShort}</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('quotation')}
          aria-current={activeScreen === 'quotation' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-0.5 ${
            activeScreen === 'quotation' ? 'text-light-primary' : 'text-light-on-surface-variant'
          }`}
        >
          <span
            className="material-symbols-outlined text-body-lg"
            style={activeScreen === 'quotation' ? { fontVariationSettings: "'FILL' 1" } : undefined}
            aria-hidden="true"
          >
            description
          </span>
          <span className="font-body text-label-sm">{t.navQuotationShort}</span>
        </button>
      </nav>
    </div>
  );
}
