import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';

interface Props {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: Props) {
  const { user, signOut } = useAuth();
  const { t, lang, toggleLang } = useLang();

  // Show the language the user can switch TO (FR while in English, EN in French).
  const otherLang = lang === 'en' ? 'FR' : 'EN';

  return (
    <header className="app-header">
      <div className="brand-lockup small">
        <span className="brand-mark">₿</span>
        <span className="brand-name">bestmoni</span>
      </div>
      <div className="header-actions">
        <button
          type="button"
          className="lang-toggle"
          onClick={toggleLang}
          title={t('lang.switchTo')}
          aria-label={t('lang.switchTo')}
        >
          🌐 {otherLang}
        </button>
        <button
          type="button"
          className="btn-ghost"
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          title="Toggle light / dark"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        {user && (
          <button type="button" className="btn-ghost" onClick={signOut}>
            {t('common.signOut')}
          </button>
        )}
      </div>
    </header>
  );
}
