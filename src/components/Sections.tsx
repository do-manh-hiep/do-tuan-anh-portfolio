import { useState } from 'react';
import { ABOUT, CONTACT, EXPERIENCE, FAQ, HOOKS, MARQUEE_WORDS, PERSON, PROCESS } from '../data';
import { Arrow } from './Arrow';
import { SectionHead } from './SectionHead';

export function Marquee() {
  const row = [...MARQUEE_WORDS, ...MARQUEE_WORDS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((n) => (
          <div className="marquee__group" key={n}>
            {row.map((w, i) => (
              <span key={`${n}-${i}`}>
                {w}
                <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <SectionHead eyebrow={PROCESS.eyebrow} heading={PROCESS.heading} />
        <ol className="process">
          {PROCESS.steps.map((s, i) => (
            <li key={s.key} className="process__step reveal">
              <span className="mono process__num">0{i + 1}</span>
              <h3 className="process__key">{s.key}</h3>
              <p className="process__title">{s.title}</p>
              <p className="process__text">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Hooks() {
  return (
    <section id="hooks" className="section">
      <div className="container">
        <SectionHead eyebrow={HOOKS.eyebrow} heading={HOOKS.heading} sub={HOOKS.sub} />
        <ul className="hooks">
          {HOOKS.items.map((h) => (
            <li key={h.text} className="hook reveal">
              <span className="hook__mark" aria-hidden="true">
                “
              </span>
              <p className="hook__text">{h.text}</p>
              <span className="mono hook__angle">Angle · {h.angle}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="section">
      <div className="container about">
        <div className="about__photo reveal">
          <img src={PERSON.portraitUrl} alt={`Portrait of ${PERSON.name}`} loading="lazy" />
        </div>
        <div className="about__copy">
          <SectionHead eyebrow={ABOUT.eyebrow} heading={ABOUT.heading} />
          {ABOUT.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="about__p reveal">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHead eyebrow={EXPERIENCE.eyebrow} heading={EXPERIENCE.heading} />
        <ol className="jobs">
          {EXPERIENCE.jobs.map((j) => (
            <li key={j.role} className="job reveal">
              <div className="job__head">
                <div className="job__titles">
                  <h3 className="job__role">{j.role}</h3>
                  <p className="job__org">{j.org}</p>
                </div>
                <span className="mono job__period">{j.period}</span>
              </div>
              {j.points.length > 0 && (
                <ul className="job__points">
                  {j.points.map((p) => (
                    <li key={p.slice(0, 24)}>{p}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>

        <div className="toolkit reveal">
          {EXPERIENCE.toolkit.map((g) => (
            <div key={g.group} className="toolkit__group">
              <p className="mono toolkit__label">{g.group}</p>
              <ul className="toolkit__chips">
                {g.tools.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section">
      <div className="container faq-wrap">
        <SectionHead eyebrow={FAQ.eyebrow} heading={FAQ.heading} />
        <div className="faq">
          {FAQ.items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`faq__item ${isOpen ? 'is-open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    className="faq__q"
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    id={`faq-q-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span>{f.q}</span>
                    <span className="faq__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="faq__a" hidden={!isOpen}>
                  <p>{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <footer id="contact" className="contact">
      <div className="container">
        <div className="contact__card reveal">
          <h2 className="contact__title">{CONTACT.heading}</h2>
          <p className="contact__sub">{CONTACT.sub}</p>
          <div className="contact__ctas">
            <a className="btn btn--solid btn--lg" href={`mailto:${PERSON.email}`}>
              {CONTACT.emailCta}
              <Arrow />
            </a>
            <a className="btn btn--ghost btn--lg" href={PERSON.cvUrl} download={PERSON.cvFileName}>
              {CONTACT.cvCta}
            </a>
          </div>
          <a className="contact__email" href={`mailto:${PERSON.email}`}>
            {PERSON.email}
          </a>
        </div>

        <div className="footer">
          <span>{CONTACT.copyright}</span>
          <span>
            {PERSON.location} · {PERSON.timezone}
          </span>
          <a href="#top" className="footer__top">
            {CONTACT.backToTop}
            <Arrow dir="up" />
          </a>
        </div>
      </div>
    </footer>
  );
}
