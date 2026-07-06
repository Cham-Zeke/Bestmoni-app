import { useState, type FormEvent } from 'react';
import { useLang } from '../context/LanguageContext';

const CONTACT_EMAIL = 'info@bestmoni.com';

interface Props {
  open: boolean;
  onClose: () => void;
}

/**
 * Contact form that opens the user's email client (mailto:) pre-filled to
 * info@bestmoni.com. No backend required — works on static hosting.
 */
export function ContactModal({ open, onClose }: Props) {
  const { t } = useLang();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  if (!open) return null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) return setError(t('contact.errName'));
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))
      return setError(t('contact.errEmail'));
    if (!message.trim()) return setError(t('contact.errMessage'));

    const subject = encodeURIComponent(`bestmoni — message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    onClose();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={t('contact.title')}
      >
        <div className="modal-head">
          <h3>{t('contact.title')}</h3>
          <button
            type="button"
            className="modal-x"
            onClick={onClose}
            aria-label={t('contact.cancel')}
          >
            ✕
          </button>
        </div>

        <p className="muted small">{t('contact.intro')}</p>

        <form onSubmit={handleSubmit} className="contact-form">
          <label>
            {t('contact.name')}
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
            />
          </label>
          <label>
            {t('contact.email')}
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label>
            {t('contact.message')}
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="btn-primary btn-block">
            {t('contact.send')}
          </button>
          <p className="muted small">{t('contact.hint')}</p>
        </form>
      </div>
    </div>
  );
}
