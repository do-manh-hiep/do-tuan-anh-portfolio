import { HERO, PERSON, PROOF, WORK_CASES } from '../data';
import { mediaUrl } from '../utils/media';
import { Arrow } from './Arrow';

export function Hero() {
  const rightPoster = mediaUrl(WORK_CASES[3].mediaDir, 'poster.jpg');

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">{HERO.eyebrow}</p>
          <h1 id="hero-title" className="hero__title">
            {HERO.headlineLead} <span className="accent">{HERO.headlineAccent}</span>
          </h1>
          <p className="hero__sub">{HERO.sub}</p>

          <div className="hero__ctas">
            <a className="btn btn--solid" href={HERO.primaryCta.href}>
              {HERO.primaryCta.label}
              <Arrow />
            </a>
            <a className="btn btn--ghost" href={PERSON.cvUrl} download={PERSON.cvFileName}>
              {HERO.secondaryCta.label}
            </a>
          </div>

          <div className="status">
            <span className="status__dot" aria-hidden="true" />
            <div className="status__text">
              <strong>{HERO.status}</strong>
              <span>{HERO.statusMeta}</span>
            </div>
          </div>
        </div>

        <div className="hero__stack" aria-hidden="false">
          <figure className="hcard hcard--left">
            <img src={PERSON.hanoiUrl} alt={HERO.cards.left.alt} loading="eager" />
            <figcaption>{HERO.cards.left.label}</figcaption>
          </figure>
          <figure className="hcard hcard--center">
            <img src={PERSON.portraitUrl} alt={HERO.cards.center.alt} loading="eager" />
            <figcaption>{HERO.cards.center.label}</figcaption>
          </figure>
          <figure className="hcard hcard--right">
            <img
              src={rightPoster}
              alt={HERO.cards.right.alt}
              loading="eager"
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
            />
            <figcaption>{HERO.cards.right.label}</figcaption>
          </figure>
        </div>
      </div>

      <div className="container">
        <dl className="proof" aria-label="Results">
          {PROOF.items.map((p) => (
            <div key={p.label} className="proof__item">
              <dt className="proof__label">{p.label}</dt>
              <dd className="proof__value">{p.value}</dd>
            </div>
          ))}
        </dl>
        <p className="proof__note">{PROOF.footnote}</p>
        <p className="currently">
          <span className="mono">Now</span> {HERO.currently}
        </p>
      </div>
    </section>
  );
}
