'use client';

import { Fragment } from 'react';
import { useLanguage } from '@/app/context/LanguageContext';
import { t } from '@/app/data/translations';
import styles from './LegalPage.module.css';

// Legal texts (AGB, Impressum, Datenschutz) are German only and rendered verbatim.
// Only the page chrome (hero, language note, "Stand" label) is translated.

const LINK_RE = /(https?:\/\/[^\s]+|www\.[^\s]+\.[a-z]{2,}[^\s]*|[\w.+-]+@[\w-]+\.[\w.]+)/g;

function linkify(text) {
  return text.split(LINK_RE).map((part, i) => {
    if (i % 2 === 0) return part;
    const clean = part.replace(/[.,;)]+$/, '');
    const rest = part.slice(clean.length);
    const href = clean.includes('@') ? `mailto:${clean}` : clean.startsWith('http') ? clean : `https://${clean}`;
    const external = !clean.includes('@') && !/efystudios\.de/.test(clean);
    return (
      <Fragment key={i}>
        <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{clean}</a>
        {rest}
      </Fragment>
    );
  });
}

export default function LegalPage({ doc, trKey }) {
  const { lang } = useLanguage();
  const tr = t[lang][trKey];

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

          {doc.provider && (
            <address className={styles.provider}>
              {doc.provider.map((line, i) => (
                <span key={i}>{i > 0 && <br />}{linkify(line)}</span>
              ))}
            </address>
          )}

          {doc.intro && doc.intro.map((p, i) => <p key={i} className={styles.intro}>{p}</p>)}

          {doc.sections.map((s) => (
            <section key={s.title} className={styles.section}>
              <h2>{s.title}</h2>
              {s.paragraphs && s.paragraphs.map((p, i) => <p key={i}>{linkify(p)}</p>)}
              {s.lines && (
                <p>
                  {s.lines.map((line, i) => (
                    <span key={i}>{i > 0 && <br />}{linkify(line)}</span>
                  ))}
                </p>
              )}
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
              {s.after && s.after.map((p, i) => <p key={`a${i}`}>{linkify(p)}</p>)}
            </section>
          ))}

          {doc.closing && doc.closing.map((p, i) => <p key={`c${i}`} className={styles.intro}>{p}</p>)}

          <p className={styles.stand} lang={lang}>{tr.stand} {doc.stand}</p>
        </article>
      </section>
    </>
  );
}
