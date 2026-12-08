'use client';

import { useEffect, useRef, useState } from 'react';
import ScrollReveal from '@/app/components/ScrollReveal';
import { studioInfo } from '@/app/data/content';
import styles from './kontakt.module.css';
import { useLanguage } from '@/app/context/LanguageContext';
import { t } from '@/app/data/translations';

export default function KontaktPage() {
  // idle | sending | sent | mailto | error
  const [formStatus, setFormStatus] = useState('idle');
  const startedAt = useRef(0);
  const { lang } = useLanguage();
  const tr = t[lang].kontakt;

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  // Fallback when the server has no mail setup: hand the message to the visitor's email app
  const openMailApp = (subjectLabel, data) => {
    const subject = `${subjectLabel} – ${data.get('name')}`;
    const body = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`;
    window.location.href = `mailto:${studioInfo.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFormStatus('mailto');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const subjectLabel = tr.form.subjectOptions.find((opt) => opt.value === data.get('subject'))?.label || '';

    setFormStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          subject: subjectLabel,
          message: data.get('message'),
          website: data.get('website'),
          startedAt: startedAt.current,
        }),
      });
      if (res.ok) {
        form.reset();
        setFormStatus('sent');
      } else if (res.status === 503) {
        openMailApp(subjectLabel, data);
      } else {
        setFormStatus('error');
      }
    } catch {
      setFormStatus('error');
    }
  };

  return (
    <>
      <section className={styles.hero} data-navbar-theme="dark">
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className="kicker" style={{ color: 'var(--sand)' }}>{tr.kicker}</span>
          <h1>{tr.title}</h1>
          <p>{tr.sub}</p>
        </div>
      </section>

      <section className={styles.contact} data-navbar-theme="light">
        <div className={styles.contactInner}>
          <ScrollReveal>
            <div className={styles.infoCol}>
              <h2>{tr.infoTitle}</h2>
              <div className={styles.infoGroup}>
                <span className="kicker">{tr.adresseLabel}</span>
                <p>
                  <strong>{studioInfo.name}</strong><br />
                  {studioInfo.address.street}<br />
                  {studioInfo.address.zip} {studioInfo.address.city}<br />
                  {studioInfo.address.area}
                </p>
              </div>
              <div className={styles.infoGroup}>
                <span className="kicker">{tr.emailLabel}</span>
                <p><a href={`mailto:${studioInfo.contact.email}`}>{studioInfo.contact.email}</a></p>
              </div>
              <div className={styles.infoGroup}>
                <span className="kicker">{tr.hoursLabel}</span>
                <p>
                  {studioInfo.openingHours[lang].map((line, i) => (
                    <span key={i}>{i > 0 && <br />}{line}</span>
                  ))}
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className={styles.formCol}>
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">{tr.form.name}</label>
                  <input type="text" id="name" name="name" required placeholder={tr.form.namePlaceholder} />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email">{tr.form.email}</label>
                  <input type="email" id="email" name="email" required placeholder={tr.form.emailPlaceholder} />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="subject">{tr.form.subject}</label>
                  <select id="subject" name="subject">
                    {tr.form.subjectOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message">{tr.form.message}</label>
                  <textarea id="message" name="message" rows="5" required placeholder={tr.form.messagePlaceholder}></textarea>
                </div>

                <div className={styles.honeypot} aria-hidden="true">
                  <label htmlFor="website">{tr.form.honeypot}</label>
                  <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
                </div>

                <button
                  type="submit"
                  className={`btn btn--dark ${styles.submitBtn}`}
                  id="contact-submit-btn"
                  disabled={formStatus === 'sending'}
                >
                  {formStatus === 'sending' ? tr.form.sending : tr.form.submit}
                </button>

                <div aria-live="polite">
                  {formStatus === 'sent' && (
                    <div className={styles.successMessage}>{tr.form.sent}</div>
                  )}
                  {formStatus === 'mailto' && (
                    <div className={styles.successMessage}>
                      {tr.form.success}{' '}
                      <a href={`mailto:${studioInfo.contact.email}`}>{studioInfo.contact.email}</a>
                    </div>
                  )}
                  {formStatus === 'error' && (
                    <div className={styles.errorMessage}>
                      {tr.form.error}{' '}
                      <a href={`mailto:${studioInfo.contact.email}`}>{studioInfo.contact.email}</a>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
