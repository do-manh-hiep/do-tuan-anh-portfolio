import { HERO_DATA } from '../data';

export function HeroSection() {
  return (
    <section className="home-hero-section">
      <div className="w-layout-blockcontainer global-wrapper w-container">
        <div className="global-padding">
          <div className="home-hero-wrapper">
            <div data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc198b" className="home-hero-headline-wrapper">
              <div className="home-hero-headline-text">{HERO_DATA.greetingText}</div>
              <img
                data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc198e"
                loading="lazy"
                alt="Hi emoji"
                src={HERO_DATA.hiEmojiUrl}
                className="hi-emoji"
              />
            </div>

            <div
              data-w-id="c6d04fe6-ab64-5ebe-0738-521f24fa8f72"
              className="home-hero-images-wrapper section-margin"
            >
              <div className="home-hero-image-card-wrapper-01">
                <div className="home-hero-image-card-headline-block">
                  <div className="home-hero-image-card-01-headine-text">{HERO_DATA.leftCard.label}</div>
                </div>
                <div className="home-hero-card-image-block">
                  <img
                    loading="lazy"
                    src={HERO_DATA.leftCard.imageUrl}
                    alt={HERO_DATA.leftCard.imageAlt}
                    className="home-hero-card-image"
                  />
                </div>
              </div>

              <div
                data-w-id="c6d04fe6-ab64-5ebe-0738-521f24fa8f79"
                className="home-hero-image-card-wrapper-02"
              >
                <div className="home-hero-image-card-headline-block">
                  <div className="home-hero-image-card-02-headine-text">{HERO_DATA.centerCard.prefix}</div>
                  <div className="home-hero-image-card-02-headine-text">{HERO_DATA.centerCard.name}</div>
                </div>
                <div className="home-hero-card-image-block">
                  <img
                    loading="lazy"
                    src={HERO_DATA.centerCard.imageUrl}
                    alt={HERO_DATA.centerCard.imageAlt}
                    className="home-hero-card-image"
                  />
                </div>
              </div>

              <div className="home-hero-image-card-wrapper-03">
                <div className="home-hero-image-card-headline-block">
                  <div className="home-hero-image-card-03-headine-text">{HERO_DATA.rightCard.label}</div>
                </div>
                <div className="home-hero-card-image-block">
                  <img
                    loading="lazy"
                    src={HERO_DATA.rightCard.imageUrl}
                    alt={HERO_DATA.rightCard.imageAlt}
                    className="home-hero-card-image"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}