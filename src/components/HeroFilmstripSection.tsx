import { HERO_MARQUEE_TEXT, MARQUEE_VIDEOS, type MarqueeVideoItem } from '../data';
import { useAutoVideoPoster } from '../utils/useAutoVideoPoster';

const TEXT_REPEATS = Array.from({ length: 8 });
const TRACK_COPIES = Array.from({ length: 8 });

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

function FilmstripPosterCard({ item }: { item: MarqueeVideoItem }) {
  const src = item.mp4Url || item.webmUrl;
  const { poster, aspectRatio } = useAutoVideoPoster(src, item.posterUrl);

  return (
    <div className="filmstrip-card">
      <div className="filmstrip-frame" style={{ aspectRatio }}>
        {poster && <img src={poster} alt="" loading="lazy" draggable={false} />}
      </div>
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

          {/* Hàng lỗ đục độc lập phía trên chạy xuyên suốt */}
          <div className="filmstrip-perforations" aria-hidden="true" />

          <div className="filmstrip-video-track">
            {TRACK_COPIES.map((_, trackIdx) => (
              <div key={trackIdx} className="filmstrip-video-group">
                {MARQUEE_VIDEOS.map((item) => (
                  <FilmstripPosterCard key={`${trackIdx}-${item.id}`} item={item} />
                ))}
              </div>
            ))}
          </div>

          {/* Hàng lỗ đục độc lập phía dưới chạy xuyên suốt */}
          <div className="filmstrip-perforations" aria-hidden="true" />

          <FilmTextRow />
        </div>
      </div>

      {/* Thanh chỉ dẫn SCROLL */}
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