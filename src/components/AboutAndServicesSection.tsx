import { Fragment } from 'react';
import {
  ABOUT_DATA,
  SERVICES_DATA,
  SITE_ASSETS,
  WHY_CHOOSE_ME_DATA,
} from '../data';

export function AboutAndServicesSection() {
  return (
    <>
      <section className="home-about-section section-margin">
        <div className="w-layout-blockcontainer global-wrapper w-container">
          <div className="global-padding">
            <section id="about-section" className="about-section-wrapper">
              <div data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc19a8" className="about-headline-block">
                <div className="section-headline-text text-3xl text-weight-semibold text-color-black-900">
                  {ABOUT_DATA.heading}
                </div>
              </div>
              <div data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc19ab" className="about-text-block">
                <p className="about-text text-xl text-weight-medium text-color-black-900">
                  {ABOUT_DATA.aboutText}
                </p>
              </div>
            </section>
          </div>
        </div>
      </section>

      <section id="home-services" className="home-services-section section-margin">
        <div className="w-layout-blockcontainer global-wrapper w-container">
          <div className="global-padding">
            <div className="home-services-wrapper">
              <div className="home-services-headlne-content-wrapper section-headline-margin">
                <div data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc19b3" className="home-services-headline">
                  <div className="section-headline-text text-3xl text-weight-semibold text-color-black-900">
                    {SERVICES_DATA.heading}
                  </div>
                </div>
                <div
                  data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc19b6"
                  className="home-section-contact-button"
                >
                  <a
                    data-w-id="f369ae66-cf1c-0ea0-8eb0-a3de8bea2b55"
                    href={SERVICES_DATA.ctaHref}
                    className="button-normal-white-wrapper-2 w-inline-block"
                  >
                    <div className="button-normal-white-text-2 text-sm text-weight-medium text-style-no_wrap text-color-black-900">
                      {SERVICES_DATA.ctaLabel}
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
                {SERVICES_DATA.items.map((service, idx) => (
                  <div key={service.number} className={`table-card-0${idx + 1}`}>
                    <a
                      data-w-id={service.wId}
                      href="#home-services"
                      className="home-services-card-wrapper w-inline-block"
                    >
                      <div className="home-services-card-content-wrapper">
                        <div className="home-services-card-number-block">
                          <div className="home-services-card-number-text text-sm text-color-black-700">
                            {service.number}
                          </div>
                          <div className="home-services-card-headline-text text-lg text-weight-semibold text-color-black-900 display-none-services-m">
                            {service.title}
                          </div>
                        </div>
                        <div className="home-services-card-text-block">
                          <div className="home-services-card-headline-text text-lg text-weight-semibold text-color-black-900 display-none-services-pc">
                            {service.title}
                          </div>
                          <div className="home-services-type-wrapper">
                            {service.tags.map((tag, tagIdx) => (
                              <Fragment key={`${service.number}-${tagIdx}`}>
                                {tagIdx > 0 && <div className="vertical-line" />}
                                <div className="home-services-card-type-text text-sm text-color-black-700 text-style-no_wrap">
                                  {tag}
                                </div>
                              </Fragment>
                            ))}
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

      <section id="why-choose-me" className="why-choose-me-section section-margin">
        <div className="w-layout-blockcontainer global-wrapper w-container">
          <div className="global-padding">
            <div className="whjy-choose-me-section-wrapper">
              <div className="why-choose-me--headline-content-wrapper section-headline-margin">
                <div data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc1a2c" className="why-choose-me-headline">
                  <div className="section-headline-text text-3xl text-weight-semibold text-color-black-900">
                    {WHY_CHOOSE_ME_DATA.heading}
                  </div>
                </div>
                <div
                  data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc1a2f"
                  className="why-choose-me-button-wrappe"
                >
                  <a
                    data-w-id="f369ae66-cf1c-0ea0-8eb0-a3de8bea2b55"
                    href={WHY_CHOOSE_ME_DATA.ctaHref}
                    className="button-normal-white-wrapper-2 w-inline-block"
                  >
                    <div className="button-normal-white-text-2 text-sm text-weight-medium text-style-no_wrap text-color-black-900">
                      {WHY_CHOOSE_ME_DATA.ctaLabel}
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

              <div data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc1a36" className="why-choose-me-content-wrapper">
                {WHY_CHOOSE_ME_DATA.items.map((card) => (
                  <div key={card.number} className="why-choose-me-card">
                    <a
                      href="#why-choose-me"
                      data-w-id={card.wId}
                      style={{ backgroundColor: 'rgb(249,249,249)' }}
                      className="why-choose-me-card-wrapper background-color-black-50 w-inline-block"
                    >
                      <div className="why-choose-me-card-number-block">
                        <div
                          style={{ color: 'rgb(76,76,76)' }}
                          className="why-choose-me-card-number-text text-sm text-color-black-700"
                        >
                          {card.number}
                        </div>
                      </div>
                      <div
                        style={{ backgroundColor: 'rgb(229,229,229)' }}
                        className="why-choose-me-horizonta-line"
                      />
                      <div className="why-choose-me-card-text-content-block">
                        <div className="why-choose-me-card-headline-wrapper">
                          <div
                            style={{ color: 'rgb(12,4,7)' }}
                            className="why-choose-me-card-headline-text text-xl-2 text-weight-semibold text-color-black-900"
                          >
                            {card.title}
                          </div>
                        </div>
                        <div className="why-choose-me-card-text-block">
                          <p
                            style={{ color: 'rgb(76,76,76)' }}
                            className="why-choose-me-card-text text-sm text-color-black-700"
                          >
                            {card.description}
                          </p>
                        </div>
                      </div>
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
