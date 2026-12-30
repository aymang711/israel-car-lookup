import { Moon, Sun, Languages, Scale } from 'lucide-react';
import type { Lang, Translations } from '../i18n/translations';

interface HeaderProps {
  t: Translations;
  lang: Lang;
  theme: 'light' | 'dark';
  compareCount: number;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onOpenCompare: () => void;
  onResetHome: () => void;
}

export function Header({
  t,
  lang,
  theme,
  compareCount,
  onToggleLang,
  onToggleTheme,
  onOpenCompare,
  onResetHome,
}: HeaderProps) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <button type="button" className="brand" onClick={onResetHome}>
          <span className="brand-mark" aria-hidden="true">
            <span className="brand-mark-il">IL</span>
            <span className="brand-mark-bars">12-345</span>
          </span>
          <span className="brand-text">
            <span className="brand-name">{t.appName}</span>
            <span className="brand-sub">{t.appSubtitle}</span>
          </span>
        </button>

        <nav className="header-actions" aria-label={lang === 'he' ? 'פעולות ראשיות' : 'Header actions'}>
          {compareCount > 0 && (
            <button type="button" className="icon-btn" onClick={onOpenCompare}>
              <Scale size={16} aria-hidden="true" />
              <span>{t.compare}</span>
              <span className="compare-pill-count">{compareCount}</span>
            </button>
          )}
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleLang}
            aria-label={lang === 'he' ? 'Switch language to English' : 'החלף שפה לעברית'}
          >
            <Languages size={16} aria-hidden="true" />
            <span>{t.langToggle}</span>
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? t.themeDark : t.themeLight}
            title={theme === 'light' ? t.themeDark : t.themeLight}
          >
            {theme === 'light' ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
          </button>
        </nav>
      </div>
    </header>
  );
}
