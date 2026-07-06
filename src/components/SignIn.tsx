import { useState, type FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';
import { LANGUAGES } from '../i18n/translations';

export function SignIn() {
  const { signIn } = useAuth();
  const { t, lang, setLang } = useLang();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError(t('signin.errName'));
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError(t('signin.errEmail'));
      return;
    }
    signIn(name, email);
  }

  return (
    <div className="signin-wrap">
      <div className="signin-card">
        <div className="signin-lang">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              type="button"
              className={l.code === lang ? 'lang-pill active' : 'lang-pill'}
              onClick={() => setLang(l.code)}
            >
              {l.flag} {l.label}
            </button>
          ))}
        </div>

        <div className="brand-lockup">
          <span className="brand-mark">₿</span>
          <div>
            <h1 className="brand-name">bestmoni</h1>
            <p className="brand-sub">{t('common.appTagline')}</p>
          </div>
        </div>

        <p className="signin-lead">{t('signin.lead')}</p>

        <form onSubmit={handleSubmit} className="signin-form">
          <label>
            {t('signin.name')}
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ada Lovelace"
              autoFocus
            />
          </label>
          <label>
            {t('signin.email')}
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ada@example.com"
            />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="btn-primary btn-block">
            {t('signin.submit')}
          </button>
        </form>

        <p className="signin-note">{t('signin.note')}</p>
      </div>
    </div>
  );
}
