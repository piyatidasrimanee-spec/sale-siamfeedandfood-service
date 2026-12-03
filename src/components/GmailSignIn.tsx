import { useState, type FormEvent } from 'react';
import type { TranslationDict } from '../data/i18n';
import type { LangCode, SyncUser } from '../types';
import { BrandLogo } from './BrandLogo';

interface GmailSignInProps {
  user: SyncUser | null;
  onSignIn: (email: string) => void;
  onSignOut: () => void;
  onBack: () => void;
  lang: LangCode;
  onChangeLang: (lang: LangCode) => void;
  t: TranslationDict;
}

export function GmailSignIn({
  user,
  onSignIn,
  onSignOut,
  onBack,
  lang,
  onChangeLang,
  t,
}: GmailSignInProps) {
  const [email, setEmail] = useState(user?.email ?? '');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    onSignIn(trimmed);
  }

  return (
    <div className="bg-light-surface text-light-on-surface min-h-screen flex flex-col">
      {/* Minimal Auth Header */}
      <header className="max-w-3xl w-full mx-auto px-4 sm:px-6 pt-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-light-on-surface hover:text-light-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-1 py-1"
        >
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
            arrow_back
          </span>
          <span className="font-body text-label-lg">{t.backToApp}</span>
        </button>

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
                className={`px-2.5 py-1 rounded-full font-body text-label-md transition-colors duration-150 ${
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
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <section className="w-full max-w-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-6 sm:p-8 flex flex-col gap-6 shadow-sm">
          <div className="flex flex-col items-center text-center gap-3">
            <BrandLogo
              alt="โลโก้ ไก่นำโชค"
              className="w-20 h-20 rounded-full object-cover border-2 border-light-primary"
            />
            <div>
              <h1 className="font-headline text-headline-lg text-light-on-surface">{t.authTitle}</h1>
              <p className="font-body text-body-md text-light-on-surface-variant">{t.authDesc}</p>
            </div>
          </div>

          {/* Firebase Project Info */}
          <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                className="material-symbols-outlined text-light-secondary text-headline-md"
                aria-hidden="true"
              >
                database
              </span>
              <div>
                <p className="font-body text-label-md text-light-on-surface">Firebase Project ID</p>
                <p className="font-mono text-mono-md text-light-primary font-semibold">sale-feed-sg</p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-body text-label-md">
              {user ? 'Synced' : 'Ready'}
            </span>
          </div>

          {/* Gmail Input & Sign In */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-body text-label-md text-light-on-surface">{t.emailLabel}</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="kainumchok.sales@gmail.com"
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              />
            </label>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                login
              </span>
              <span className="font-body text-label-lg">{t.btnGoogleSignIn}</span>
            </button>
          </form>

          {user && (
            <div className="rounded-md bg-success-container text-on-success-container p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-body text-label-lg truncate">{user.email}</span>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="underline font-body text-label-md shrink-0"
                >
                  {t.signOut}
                </button>
              </div>
              <p className="font-body text-body-sm">{t.authConnectedNote}</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
