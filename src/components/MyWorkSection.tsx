import { useState } from 'react';
import {
  MY_WORK_PROJECTS,
  MY_WORK_SECTION_DATA,
  SITE_ASSETS,
  WORK_UI_LABELS,
  type WorkVideoProject,
} from '../data';
import { useAutoVideoPoster } from '../utils/useAutoVideoPoster';

interface WorkProjectCardProps {
  project: WorkVideoProject;
  onSelect: (project: WorkVideoProject, isVertical: boolean, poster: string) => void;
}

function WorkProjectCard({ project, onSelect }: WorkProjectCardProps) {
  const src = project.mp4Url || project.webmUrl;
  const autoMeta = useAutoVideoPoster(src, project.posterUrl);
  const poster = project.posterUrl || autoMeta.poster;
  const isVertical = project.isVertical ?? autoMeta.isVertical;

  return (
    <article className="katem-work-card" onClick={() => onSelect(project, isVertical, poster)}>
      <div className={`katem-work-video-box ${isVertical ? 'is-vertical' : ''}`}>
        {isVertical && poster && (
          <img
            className="katem-work-poster-blur"
            src={poster}
            alt=""
            aria-hidden="true"
            draggable={false}
          />
        )}

        {poster && (
          <img
            className="katem-work-poster-main"
            src={poster}
            alt={project.title}
            loading="lazy"
            draggable={false}
          />
        )}

        <span className="katem-work-play-badge">{WORK_UI_LABELS.watchButtonLabel}</span>
      </div>

      <div className="katem-work-meta">
        <div className="katem-work-title-group">
          <span className="katem-work-index">{project.number}</span>
          <h3 className="katem-work-title">{project.title}</h3>
        </div>
        <span className="katem-work-tag">{project.category}</span>
      </div>
    </article>
  );
}

export function MyWorkSection() {
  const [activeModal, setActiveModal] = useState<{
    project: WorkVideoProject;
    isVertical: boolean;
    poster: string;
  } | null>(null);

  return (
    <section id="my-work" className="experience-section section-margin">
      <div className="w-layout-blockcontainer global-wrapper w-container">
        <div className="global-padding">
          <div className="experience-wrapper">
            <div className="section-headlne-content-wrapper section-headline-margin">
              <div data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc1a72" className="experience-headline">
                <div className="section-headline-text text-3xl text-weight-semibold text-color-black-900">
                  {MY_WORK_SECTION_DATA.heading}
                </div>
              </div>
              <div
                data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc1a75"
                className="experience-section-contact-button"
              >
                <a
                  data-w-id="f369ae66-cf1c-0ea0-8eb0-a3de8bea2b55"
                  href={MY_WORK_SECTION_DATA.ctaHref}
                  className="button-normal-white-wrapper-2 w-inline-block"
                >
                  <div className="button-normal-white-text-2 text-sm text-weight-medium text-style-no_wrap text-color-black-900">
                    {MY_WORK_SECTION_DATA.ctaLabel}
                  </div>
                  <div className="button-normal-white-arrow-block-2">
                    <img
                      loading="lazy"
                      src={SITE_ASSETS.arrowBlackUrl}
                      alt="Arrow"
                      className="button-white-arrow-image-black-2"
                    />
                    <img
                      loading="lazy"
                      src={SITE_ASSETS.arrowWhiteUrl}
                      alt="Arrow"
                      className="button-white-arrow-image-white-2"
                    />
                  </div>
                </a>
              </div>
            </div>

            <div className="katem-work-grid">
              {MY_WORK_PROJECTS.map((project) => (
                <WorkProjectCard
                  key={project.id}
                  project={project}
                  onSelect={(selected, isVertical, poster) =>
                    setActiveModal({ project: selected, isVertical, poster })
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {activeModal && (
        <div
          className="katem-video-modal-backdrop"
          onClick={() => setActiveModal(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="katem-video-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="katem-video-modal-header">
              <div className="katem-work-title-group">
                <span className="katem-work-index">{activeModal.project.number}</span>
                <strong className="katem-work-title">{activeModal.project.title}</strong>
              </div>
              <button
                type="button"
                className="katem-video-modal-close"
                onClick={() => setActiveModal(null)}
              >
                {WORK_UI_LABELS.closeButtonLabel}
              </button>
            </div>

            <div
              className={`katem-video-modal-player ${activeModal.isVertical ? 'is-vertical' : ''}`}
            >
              {activeModal.project.youtubeEmbedUrl ? (
                <iframe
                  src={activeModal.project.youtubeEmbedUrl}
                  title={activeModal.project.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                  allowFullScreen
                />
              ) : (
                <video
                  key={activeModal.project.mp4Url || activeModal.project.webmUrl}
                  src={activeModal.project.mp4Url || activeModal.project.webmUrl}
                  poster={activeModal.poster || undefined}
                  controls
                  autoPlay
                  playsInline
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
