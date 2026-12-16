import { EXPERIENCE_DATA, NUMBERS_DATA, SITE_ASSETS } from '../data';

export function ExperienceAndNumbersSection() {
  return (
    <>
      <section id="experience" className="experience-section section-margin">
        <div className="w-layout-blockcontainer global-wrapper w-container">
          <div className="global-padding">
            <div className="experience-wrapper">
              <div className="section-headlne-content-wrapper section-headline-margin">
                <div data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc1a72" className="experience-headline">
                  <div className="section-headline-text text-3xl text-weight-semibold text-color-black-900">
                    {EXPERIENCE_DATA.heading}
                  </div>
                </div>
                <div
                  data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc1a75"
                  className="experience-section-contact-button"
                >
                  <a
                    data-w-id="f369ae66-cf1c-0ea0-8eb0-a3de8bea2b55"
                    href={EXPERIENCE_DATA.ctaHref}
                    className="button-normal-white-wrapper-2 w-inline-block"
                  >
                    <div className="button-normal-white-text-2 text-sm text-weight-medium text-style-no_wrap text-color-black-900">
                      {EXPERIENCE_DATA.ctaLabel}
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

              <div className="table-card-content-wrapper">
                {EXPERIENCE_DATA.items.map((item, idx) => (
                  <div key={item.number} className={`table-card-0${idx + 1}`}>
                    <a
                      href="#experience"
                      data-w-id={item.wId}
                      className="home-services-card-wrapper w-inline-block"
                    >
                      <div className="experience-card-content-wrapper">
                        <div className="experience-card-number-block">
                          <div className="experience-card-number-text text-sm text-color-black-700">
                            {item.number}
                          </div>
                          <div className="experience-card-headline-text text-lg text-weight-semibold text-color-black-900">
                            {item.role}
                          </div>
                        </div>
                        <div className="experience-card-text-block">
                          <div className="experience-card-company-name-text text-lg text-color-black-900">
                            {item.company}
                          </div>
                          <div className="experience-card-year-text text-sm text-color-black-700">
                            {item.period}
                          </div>
                        </div>
                      </div>
                      <div
                        style={{
                          WebkitTransform:
                            'translate3d(-104%, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          transform:
                            'translate3d(-104%, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                        }}
                        className="black-border"
                      />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="numbers" className="numbers-section section-margin">
        <div className="w-layout-blockcontainer global-wrapper w-container">
          <div className="global-padding">
            <div className="number-section-wrapper">
              <div className="section-headlne-content-wrapper section-headline-margin">
                <div data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc1ac8" className="section-headline">
                  <div className="section-headline-text text-3xl text-weight-semibold text-color-black-900">
                    {NUMBERS_DATA.heading}
                  </div>
                </div>
                <div
                  data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc1acb"
                  className="experience-section-contact-button"
                >
                  <a
                    data-w-id="f369ae66-cf1c-0ea0-8eb0-a3de8bea2b55"
                    href={NUMBERS_DATA.ctaHref}
                    className="button-normal-white-wrapper-2 w-inline-block"
                  >
                    <div className="button-normal-white-text-2 text-sm text-weight-medium text-style-no_wrap text-color-black-900">
                      {NUMBERS_DATA.ctaLabel}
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

              <div data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc1ad2" className="numbers-section-content-wrapper">
                {NUMBERS_DATA.items.map((stat) => (
                  <div key={stat.wId} className="number-card">
                    <a
                      href="#numbers"
                      data-w-id={stat.wId}
                      style={{ backgroundColor: 'rgb(249,249,249)' }}
                      className="number-card-content-wrapper w-inline-block"
                    >
                      <div
                        style={{ color: 'rgb(12,4,7)' }}
                        className="number-card-headline-text text-3xl text-weight-semibold text-color-black-900"
                      >
                        {stat.value}
                      </div>
                      <div className="number-card-text text-sm text-color-black-900">{stat.label}</div>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}