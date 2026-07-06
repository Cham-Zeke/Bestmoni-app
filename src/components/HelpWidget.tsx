import { useState } from 'react';
import { useLang } from '../context/LanguageContext';
import { FAQ } from '../i18n/faq';

interface Props {
  onOpenContact: () => void;
}

/**
 * Floating "How can I help?" button (bottom-right) that opens a slide-up panel
 * with a bilingual FAQ accordion and a shortcut to the contact form.
 */
export function HelpWidget({ onOpenContact }: Props) {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <>
      <button
        type="button"
        className="help-fab"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        {open ? '✕' : `💬 ${t('help.button')}`}
      </button>

      {open && (
        <div className="help-panel" role="dialog" aria-label={t('help.title')}>
          <div className="help-head">
            <h3>{t('help.title')}</h3>
          </div>

          <p className="help-faq-label">{t('help.faq')}</p>
          <ul className="faq-list">
            {FAQ.map((item, i) => {
              const isOpen = expanded === i;
              return (
                <li key={i} className={isOpen ? 'faq-item open' : 'faq-item'}>
                  <button
                    type="button"
                    className="faq-q"
                    onClick={() => setExpanded(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q[lang]}</span>
                    <span className="faq-caret">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <p className="faq-a">{item.a[lang]}</p>}
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            className="btn-primary btn-block"
            onClick={() => {
              setOpen(false);
              onOpenContact();
            }}
          >
            {t('help.contactCta')}
          </button>
        </div>
      )}
    </>
  );
}
