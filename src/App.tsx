import { useEffect, useState } from 'react';
import { ContactModal } from './components/ContactModal';
import { Header } from './components/Header';
import { HelpWidget } from './components/HelpWidget';
import { SignIn } from './components/SignIn';
import { Dashboard } from './pages/Dashboard';
import { useAuth } from './context/AuthContext';
import { useLang } from './context/LanguageContext';
import { loadState, saveState, STORAGE_KEYS } from './utils/storage';

type Theme = 'light' | 'dark';

export default function App() {
  const { user } = useAuth();
  const { t } = useLang();
  const [theme, setTheme] = useState<Theme>(() =>
    loadState<Theme>(STORAGE_KEYS.theme, 'light'),
  );
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    saveState(STORAGE_KEYS.theme, theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  if (!user) {
    return <SignIn />;
  }

  return (
    <div className="app-shell">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <Dashboard />
      <footer className="app-footer">
        <span>{t('footer.rates')}</span>
        <div className="footer-right">
          <button
            type="button"
            className="footer-link"
            onClick={() => setContactOpen(true)}
          >
            {t('footer.contact')}
          </button>
          <span>{t('footer.confirm')}</span>
        </div>
      </footer>

      <HelpWidget onOpenContact={() => setContactOpen(true)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
