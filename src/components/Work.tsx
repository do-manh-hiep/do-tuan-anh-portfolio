import { useCallback, useEffect, useRef, useState } from 'react';
import { WORK_CASES, WORK_SECTION, type WorkCase } from '../data';
import { mediaUrl, PLAYLIST } from '../utils/media';
import { ProtectedVideo } from './ProtectedVideo';
import { Arrow } from './Arrow';
import { SectionHead } from './SectionHead';

function CaseCard({ item, onOpen }: { item: WorkCase; onOpen: () => void }) {
  return (
    <li className="wcard reveal">
      <button type="button" className="wcard__btn" onClick={onOpen} aria-label={`${item.title}. ${WORK_SECTION.openLabel}`}>
        <div className="wcard__media">
          <img
            src={mediaUrl(item.mediaDir, 'poster.jpg')}
            alt=""
            loading="lazy"
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
          />
          <span className={`chip chip--season chip--${item.season}`}>{item.seasonLabel}</span>
          <span className="wcard__play" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 18 18"><path d="M5 3.5v11l9-5.5z" fill="currentColor" /></svg>
            {item.duration}
          </span>
        </div>
        <div className="wcard__body">
          <p className="wcard__meta mono">
            <span>[{item.number}]</span>
            <span>{item.format}</span>
          </p>
          <h3 className="wcard__title">{item.title}</h3>
          <p className="wcard__product">
            {item.product} · {item.brandLine}
          </p>
          <span className="wcard__cta">
            {WORK_SECTION.openLabel}
            <Arrow />
          </span>
        </div>
      </button>
    </li>
  );
}

function CaseModal({
  index,
  onClose,
  onNavigate,
}: {
  index: number;
  onClose: () => void;
  onNavigate: (dir: 1 | -1) => void;
}) {
  const item = WORK_CASES[index];
  const L = WORK_SECTION.labels;
  const closeRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, []);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose, onNavigate]);

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="case-title" onClick={onClose}>
      <div className="modal__box" onClick={(e) => e.stopPropagation()}>
        <div className="modal__bar">
          <span className="mono modal__count">
            [{item.number}] / [{String(WORK_CASES.length).padStart(2, '0')}]
          </span>
          <div className="modal__nav">
            <button type="button" className="icon-btn" onClick={() => onNavigate(-1)} aria-label={L.prev}>
              <Arrow dir="left" />
            </button>
            <button type="button" className="icon-btn" onClick={() => onNavigate(1)} aria-label={L.next_case}>
              <Arrow />
            </button>
            <button type="button" ref={closeRef} className="btn btn--ghost btn--sm" onClick={onClose}>
              {L.close} ✕
            </button>
          </div>
        </div>

        <div className="modal__grid">
          <div className="modal__player">
            <ProtectedVideo
              key={item.id}
              src={mediaUrl(item.mediaDir, PLAYLIST)}
              poster={mediaUrl(item.mediaDir, 'poster.jpg')}
              title={item.title}
            />
          </div>

          <div className="modal__body" ref={bodyRef}>
            <div className="modal__chips">
              <span className={`chip chip--season chip--${item.season}`}>{item.seasonLabel}</span>
              <span className="chip">{item.format}</span>
              <span className="chip">9:16 · {item.duration}</span>
            </div>
            <h3 id="case-title" className="modal__title">
              {item.title}
            </h3>
            <p className="modal__product">
              {item.product} · {item.brandLine}
            </p>

            <blockquote className="modal__hook">
              <span className="mono">Hook</span>
              <p>{item.hook}</p>
            </blockquote>

            <div className="modal__story">
              <h4>{L.brief}</h4>
              <p>{item.brief}</p>
              <h4>{L.idea}</h4>
              <p>{item.idea}</p>
              <h4>{L.execution}</h4>
              <p>{item.execution}</p>
            </div>

            <h4 className="modal__h">{L.beats}</h4>
            <ol className="beats">
              {item.beats.map((b) => (
                <li key={b.time}>
                  <span className="mono">{b.time}</span>
                  <span>{b.text}</span>
                </li>
              ))}
            </ol>

            <dl className="modal__facts">
              <div>
                <dt>{L.role}</dt>
                <dd>{item.myRole}</dd>
              </div>
              <div>
                <dt>{L.learned}</dt>
                <dd>{item.learned}</dd>
              </div>
              <div>
                <dt>{L.next}</dt>
                <dd>{item.nextTest}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Work() {
  const [active, setActive] = useState<number | null>(null);
  const close = useCallback(() => setActive(null), []);
  const navigate = useCallback(
    (dir: 1 | -1) =>
      setActive((i) => (i === null ? i : (i + dir + WORK_CASES.length) % WORK_CASES.length)),
    []
  );

  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHead eyebrow={WORK_SECTION.eyebrow} heading={WORK_SECTION.heading} sub={WORK_SECTION.sub} />
        <ul className="wgrid">
          {WORK_CASES.map((item, i) => (
            <CaseCard key={item.id} item={item} onOpen={() => setActive(i)} />
          ))}
        </ul>
      </div>
      {active !== null && <CaseModal index={active} onClose={close} onNavigate={navigate} />}
    </section>
  );
}
