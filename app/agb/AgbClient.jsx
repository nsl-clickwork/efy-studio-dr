'use client';

import { agb } from '@/app/data/agb';
import { useLanguage } from '@/app/context/LanguageContext';
import { t } from '@/app/data/translations';
import styles from './agb.module.css';

export default function AgbClient() {
  const { lang } = useLanguage();
  const tr = t[lang].agb;

  return (
    <>
      <section className={styles.hero} data-navbar-theme="dark">
        <div className={styles.heroContent}>
          <span className="kicker" style={{ color: 'var(--sand)' }}>{tr.kicker}</span>
          <h1>{tr.title}</h1>
          <p>{tr.sub}</p>
        </div>
      </section>

      <section className={styles.body} data-navbar-theme="light">
        <article className={styles.inner} lang="de">
          {tr.langNote && <p className={styles.langNote} lang={lang}>{tr.langNote}</p>}

          <address className={styles.provider}>
            {agb.provider.map((line, i) => (
              <span key={i}>{i > 0 && <br />}{line}</span>
            ))}
          </address>

          {agb.sections.map((s) => (
            <section key={s.title} className={styles.section}>
              <h2>{s.title}</h2>
              {s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
              {s.table && (
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <thead>
                      <tr>{s.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((row, i) => (
                        <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {s.after && s.after.map((p, i) => <p key={`a${i}`}>{p}</p>)}
            </section>
          ))}

          <p className={styles.stand} lang={lang}>{tr.stand} {agb.stand}</p>
        </article>
      </section>
    </>
  );
}
