import { useState } from 'react';
import {
  FAQ_LIST,
  KATEM_ASSETS,
  WORKING_PROCESS_LIST,
} from '../data/katemData';

export function ProcessReviewsFaqSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <>

      <section id="working-process" className="working-process-section section-margin">
        <div className="w-layout-blockcontainer global-wrapper w-container">
          <div className="global-padding">
            <div className="working-process-section-wrappar">
              <div className="section-headlne-content-wrapper section-headline-margin">
                <div data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc1afc" className="section-headline">
                  <div className="section-headline-text text-3xl text-weight-semibold text-color-black-900">
                    Working process
                  </div>
                </div>
                <div
                  data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc1aff"
                  className="experience-section-contact-button"
                >
                  <a
                    data-w-id="f369ae66-cf1c-0ea0-8eb0-a3de8bea2b55"
                    href="#contact-footer"
                    className="button-normal-white-wrapper-2 w-inline-block"
                  >
                    <div className="button-normal-white-text-2 text-sm text-weight-medium text-style-no_wrap text-color-black-900">
                      Get in Touch
                    </div>
                    <div className="button-normal-white-arrow-block-2">
                      <img
                        loading="lazy"
                        src={KATEM_ASSETS.arrowBlackUrl}
                        alt="Arrow Image"
                        className="button-white-arrow-image-black-2"
                      />
                      <img
                        loading="lazy"
                        src={KATEM_ASSETS.arrowWhiteUrl}
                        alt="Arrow Image"
                        className="button-white-arrow-image-white-2"
                      />
                    </div>
                  </a>
                </div>
              </div>

              <div data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc1b06" className="working-process-content-wrapper">
                {WORKING_PROCESS_LIST.map((proc) => (
                  <div key={proc.step} className="working-process-step-card">
                    <a
                      href="#working-process"
                      data-w-id={proc.wId}
                      className="working-proces-step-wrapper w-inline-block"
                    >
                      <div className="working-process-step-card-wrapper">
                        <div className="wokring-process-card-step-text-block">
                          <div className="working-process-step-text text-sm text-color-black-700">
                            {proc.step}
                          </div>
                        </div>
                        <div className="working-process-text-content-block">
                          <div className="working-process-step-headline-text text-lg text-weight-semibold text-color-black-900">
                            {proc.title}
                          </div>
                          <div className="working-process-step-card-text text-sm text-color-black-700">
                            {proc.description}
                          </div>
                        </div>
                      </div>
                      <div
                        style={{
                          WebkitTransform:
                            'translate3d(-102%, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          transform:
                            'translate3d(-102%, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                        }}
                        className="working-process-underline"
                      />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>


      <section id="faq" className="faq-section section-margin">
        <div className="w-layout-blockcontainer global-wrapper w-container">
          <div className="global-padding">
            <div className="faq-section-wrapper">
              <div className="section-headlne-content-wrapper section-headline-margin">
                <div data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc1bc0" className="section-headline">
                  <div className="section-headline-text text-3xl text-weight-semibold text-color-black-900">
                    FAQ
                  </div>
                </div>
                <div
                  data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc1bc3"
                  className="section-headline-contact-button-block"
                >
                  <a
                    data-w-id="f369ae66-cf1c-0ea0-8eb0-a3de8bea2b55"
                    href="#contact-footer"
                    className="button-normal-white-wrapper-2 w-inline-block"
                  >
                    <div className="button-normal-white-text-2 text-sm text-weight-medium text-style-no_wrap text-color-black-900">
                      Ask a Question
                    </div>
                    <div className="button-normal-white-arrow-block-2">
                      <img
                        loading="lazy"
                        src={KATEM_ASSETS.arrowBlackUrl}
                        alt="Arrow Image"
                        className="button-white-arrow-image-black-2"
                      />
                      <img
                        loading="lazy"
                        src={KATEM_ASSETS.arrowWhiteUrl}
                        alt="Arrow Image"
                        className="button-white-arrow-image-white-2"
                      />
                    </div>
                  </a>
                </div>
              </div>

              <div className="faq-content-wrapper">
                <div data-w-id="e62a77d9-c86d-abba-0650-e7e8e7fc1bcb" className="faq-content-block">
                  {FAQ_LIST.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={faq.wId} className="faq-item-wrapper">
                        <div
                          data-w-id={faq.wId}
                          className="faq-item-block"
                          onClick={() => toggleFaq(idx)}
                          style={{ cursor: 'pointer' }}
                        >
                          <div className="faq-item-header-block">
                            <div className="faq-item-header-text text-lg text-weight-semibold text-color-black-900">
                              {faq.question}
                            </div>
                            <div className="faq-nav-block">
                              <div className="faq-nav-sign" />
                              <div
                                style={{
                                  transform: isOpen ? 'rotateZ(0deg)' : 'rotateZ(90deg)',
                                  transition: 'transform 0.25s ease',
                                }}
                                className="faq-nav-sign-vertical"
                              />
                            </div>
                          </div>
                          <div
                            style={{
                              display: isOpen ? 'block' : 'none',
                              opacity: isOpen ? 1 : 0,
                            }}
                            className="faq-item-text-block"
                          >
                            <div className="faq-item-text text-sm text-align-left text-color-black-700">
                              {faq.answer}
                            </div>
                          </div>
                        </div>
                        <div className="horizontal-line-40" />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}