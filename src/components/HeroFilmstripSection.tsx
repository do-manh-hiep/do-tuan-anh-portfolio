import { HERO_MARQUEE_TEXT, MARQUEE_VIDEOS } from '../data';

const PERFORATION_HOLES = Array.from({ length: 12 });
const TEXT_REPEATS = Array.from({ length: 8 });

function FilmPerforations() {
  return (
    <div className="filmstrip-perforations">
      {PERFORATION_HOLES.map((_, idx) => (
        <span key={idx} className="filmstrip-hole" />
      ))}
    </div>
  );
}

function FilmTextRow() {
  return (
    <div className="filmstrip-text-track">
      {[0, 1].map((trackIdx) => (
        <div key={trackIdx} className="filmstrip-text-group">
          {TEXT_REPEATS.map((_, idx) => (
            <h4 key={idx} className="filmstrip-marquee-word">
              {HERO_MARQUEE_TEXT.solidWord}{' '}
              <span className="filmstrip-marquee-outline">{HERO_MARQUEE_TEXT.outlineWord}</span>
            </h4>
          ))}
        </div>
      ))}
    </div>
  );
}

export function HeroFilmstripSection() {
  return (
    <section className="home-hero-section">
      {/* Dải cuộn phim chéo */}
      <div className="filmstrip-hero-stage">
        <div className="filmstrip-tilt-band">
          <FilmTextRow />
          <div className="filmstrip-video-track">
            {[0, 1].map((trackIdx) => (
              <div key={trackIdx} className="filmstrip-video-group">
                {MARQUEE_VIDEOS.map((item) => (
                  <div key={`${trackIdx}-${item.id}`} className="filmstrip-card">
                    <FilmPerforations />
                    <div className="filmstrip-frame">
                      <video
                        id={item.videoIds[trackIdx]}
                        poster={item.posterUrl || undefined}
                        autoPlay
                        loop
                        muted
                        playsInline
                        style={
                          item.posterUrl ? { backgroundImage: `url("${item.posterUrl}")` } : undefined
                        }
                      >
                        {item.mp4Url && <source src={item.mp4Url} type="video/mp4" />}
                        {item.webmUrl && <source src={item.webmUrl} type="video/webm" />}
                      </video>
                    </div>
                    <FilmPerforations />
                  </div>
                ))}
              </div>
            ))}
          </div>
          <FilmTextRow />
        </div>
      </div>

      {/* Thanh chỉ dẫn SCROLL: khối thống nhất di chuyển giữa chặn trên và chặn dưới */}
      <div className="katem-scroll-indicator-wrap">
        <a href="#about-section" className="katem-scroll-mask" aria-label="Scroll to About me">
          <div className="katem-scroll-unit">
            <span className="katem-scroll-line" />
            <span className="katem-scroll-label-box">
              <span className="katem-scroll-label">{HERO_MARQUEE_TEXT.scrollLabel}</span>
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}
