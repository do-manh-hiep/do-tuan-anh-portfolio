import { KATEM_ASSETS, KATEM_PROFILE } from '../data/katemData';

export function FooterContactSection() {
  return (
    <section id="contact-footer" className="footer">
      <div className="w-layout-blockcontainer global-wrapper w-container">
        <div className="global-padding">
          <div className="footer-wrapper">
            <div data-w-id="7df3e280-f2fc-eb6f-9a82-f77f6b3fd32b" className="footer-headline-block">
              <div className="footer-headline-content-block">
                <div className="footer-headline-text-block">
                  <div className="footer-headline-text text-3xl text-weight-semibold text-color-black-900">
                    Have any project idea in your mind! Send a line about it.
                  </div>
                </div>
                <div className="footer-info-content-block">
                  <div className="footer-info-card-block">
                    <div className="footer-info-card-headine-text text-sm text-color-black-700">Email:</div>
                    <div className="footer-info-card-text text-lg text-weight-medium text-color-black-900">
                      {KATEM_PROFILE.email}
                    </div>
                  </div>
                  <div className="footer-info-card-block">
                    <div className="footer-info-card-headine-text text-sm text-color-black-700">Phone:</div>
                    <div className="footer-info-card-text text-lg text-weight-medium text-color-black-900">
                      {KATEM_PROFILE.phone}
                    </div>
                  </div>
                  <div className="footer-info-card-block">
                    <div className="footer-info-card-headine-text text-sm text-color-black-700">
                      Office location
                    </div>
                    <div className="footer-info-card-text text-lg text-weight-medium text-color-black-900">
                      {KATEM_PROFILE.officeLocation}
                    </div>
                  </div>
                </div>
              </div>

              <div className="footer-form-block">
                <div className="contact-form-wrapper w-form">
                  <form
                    id="contact-form"
                    name="email-form"
                    data-name="Email Form"
                    method="get"
                    className="contact-form"
                    data-wf-page-id="68b8885e8f6b98b35f5cc6be"
                    data-wf-element-id="7df3e280-f2fc-eb6f-9a82-f77f6b3fd342"
                  >
                    <div className="form-input-block">
                      <input
                        className="form-input w-input"
                        maxLength={256}
                        name="Name-2"
                        data-name="Name 2"
                        placeholder="Your name"
                        type="text"
                        id="Name"
                        required
                      />
                    </div>
                    <div className="form-input-block">
                      <input
                        className="form-input w-input"
                        maxLength={256}
                        name="Email-2"
                        data-name="Email 2"
                        placeholder="Your email"
                        type="email"
                        id="Email"
                        required
                      />
                    </div>
                    <div className="form-input-block">
                      <select
                        id="What-services-are-you-looking-for"
                        name="field-2"
                        data-name="Field 2"
                        required
                        className="form-input is-select-input w-select"
                      >
                        <option value="">What services are you looking for?</option>
                        <option value="Branding">Branding &amp; Identity</option>
                        <option value="Motion">Motion &amp; Video Production</option>
                        <option value="Web">Web &amp; Product Design</option>
                      </select>
                    </div>
                    <div className="form-input-block">
                      <textarea
                        id="Project-description"
                        name="Project-description-2"
                        maxLength={5000}
                        data-name="Project Description 2"
                        placeholder="Project description"
                        required
                        className="form-input is-text-area w-input"
                      />
                    </div>
                    <div className="form-submit-button">
                      <input
                        type="submit"
                        data-wait="Please wait..."
                        className="submit-button w-button"
                        value="Send Message"
                      />
                      <img
                        loading="lazy"
                        src={KATEM_ASSETS.submitArrowUrl}
                        alt="Submit button arrow"
                        className="submit-button-arrow"
                      />
                    </div>
                  </form>
                  <div className="w-form-done">
                    <div>Thank you! Your submission has been received!</div>
                  </div>
                  <div className="w-form-fail">
                    <div>Oops! Something went wrong while submitting the form.</div>
                  </div>
                </div>

                <div className="footer-info-content-block-m">
                  <div className="footer-info-card-block">
                    <div className="footer-info-card-headine-text text-sm text-color-black-700">Email:</div>
                    <div className="footer-info-card-text text-lg text-weight-medium text-color-black-900">
                      {KATEM_PROFILE.email}
                    </div>
                  </div>
                  <div className="footer-info-card-block">
                    <div className="footer-info-card-headine-text text-sm text-color-black-700">Phone:</div>
                    <div className="footer-info-card-text text-lg text-weight-medium text-color-black-900">
                      {KATEM_PROFILE.phone}
                    </div>
                  </div>
                  <div className="footer-info-card-block">
                    <div className="footer-info-card-headine-text text-sm text-color-black-700">
                      Office location
                    </div>
                    <div className="footer-info-card-text text-lg text-weight-medium text-color-black-900">
                      {KATEM_PROFILE.officeLocation}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="footer-link-content-block">
              <div className="footer-profile-link-content-block">
                <div className="quix-profile-text text-sm-1 text-color-black-900">
                  Design by{' '}
                  <a
                    href="https://webflow.com/templates/designers/quix-studio"
                    target="_blank"
                    rel="noreferrer"
                    className="span-link"
                  >
                    Quix Studio
                  </a>
                </div>
                <div className="footer-profile-link-hr-line" />
                <a href="#my-work" className="licenses-link-text text-sm-1 text-color-black-900">
                  My Work
                </a>
              </div>
              <div className="copyright-text-block">
                <div className="copyright-text text-sm text-color-black-900">{KATEM_PROFILE.copyright}</div>
              </div>
              <a href="#top" className="download-full-template-blcok w-inline-block">
                <div className="download-text text-sm text-color-black-900">Back to top</div>
                <img
                  loading="lazy"
                  src={KATEM_ASSETS.downloadArrowUrl}
                  alt="Arrow"
                  className="download-arrow"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}