import { MARQUEE_VIDEOS } from '../data/portfolioData';

const FILM_BOX_VARIANTS = ['', '', '', '', '', ' mobile', ' mobile', ' mobile', ' mobile', ' mobile', ' mobile'];
const MARQUEE_TEXT_VARIANTS = ['', '', ' mobile-h', ' mobile-v', ' tablet'];

function FilmStrip() {
  return (
    <div className="film bottom">
      {FILM_BOX_VARIANTS.map((variant, idx) => (
        <div key={idx} className={`film-box${variant}`}>
          <div className="box-small" />
        </div>
      ))}
    </div>
  );
}

function MarqueeTextRow() {
  return (
    <div className="marquee-wrapper bottom">
      {[0, 1].map((trackIdx) => (
        <div key={trackIdx} className="marquee">
          <div className="text-content-wrap">
            {MARQUEE_TEXT_VARIANTS.map((variant, idx) => (
              <div key={idx} className={`text-content${variant}`}>
                <div className="text-marquee">
                  <h4 className="inline-text">
                    show your <span className="outline-text">best</span>
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function MarqueeHeader() {
  return (
    <>
      <div className="bg-art" />
      <div className="wrapper">
        <div className="marqee-wrap-shadow">
          <div className="marquee-wrap">
            <MarqueeTextRow />
            <div className="marquee-wrapper">
              {[0, 1].map((trackIdx) => (
                <div key={trackIdx} className="marquee">
                  {MARQUEE_VIDEOS.map((item) => (
                    <div key={`${trackIdx}-${item.id}`} className="video-card">
                      <FilmStrip />
                      <div className="video-wrap">
                        <div
                          data-poster-url={item.posterUrl}
                          data-video-urls={`${item.mp4Url},${item.webmUrl}`}
                          data-autoplay="true"
                          data-loop="true"
                          data-wf-ignore="true"
                          className="background-video-2 w-background-video w-background-video-atom"
                        >
                          <video
                            id={item.videoIds[trackIdx]}
                            poster={item.posterUrl}
                            autoPlay
                            loop
                            style={{ backgroundImage: `url("${item.posterUrl}")` }}
                            muted
                            playsInline
                            data-wf-ignore="true"
                            data-object-fit="cover"
                          >
                            <source src={item.mp4Url} type="video/mp4" data-wf-ignore="true" />
                            <source src={item.webmUrl} type="video/webm" data-wf-ignore="true" />
                          </video>
                        </div>
                      </div>
                      <FilmStrip />
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <MarqueeTextRow />
          </div>
        </div>

        <div className="container-scrolling w-container">
          <div className="sec">
            <div className="line-ver first" />
            <div
              data-w-id="a13b4e0b-001b-87fe-2785-bd0d9b1190b9"
              style={{
                WebkitTransform:
                  'translate3d(0, 0, 0) scale3d(1, 0, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                MozTransform:
                  'translate3d(0, 0, 0) scale3d(1, 0, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                msTransform:
                  'translate3d(0, 0, 0) scale3d(1, 0, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                transform:
                  'translate3d(0, 0, 0) scale3d(1, 0, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
              }}
              className="line-ver first aniamation"
            />
            <div className="scroll">
              <div className="scroll-text">
                <h4
                  data-w-id="83b2003d-5307-b6c9-429c-fe61417f3b30"
                  style={{
                    WebkitTransform:
                      'translate3d(0PX, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                    MozTransform:
                      'translate3d(0PX, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                    msTransform:
                      'translate3d(0PX, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                    transform:
                      'translate3d(0PX, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                  }}
                  className="cc-yellow"
                >
                  SCROLL
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}