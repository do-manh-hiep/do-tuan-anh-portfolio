import { FOOTER_CONFIG, PERSONAL_INFO, SITE_ASSETS } from '../data';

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
                    {FOOTER_CONFIG.headline}
                  </div>
                </div>
                <div className="footer-info-content-block">
                  <div className="footer-info-card-block">
                    <div className="footer-info-card-headine-text text-sm text-color-black-700">
                      {FOOTER_CONFIG.emailLabel}
                    </div>
                    <div className="footer-info-card-text text-lg text-weight-medium text-color-black-900">
                      {PERSONAL_INFO.email}
                    </div>
                  </div>
                  <div className="footer-info-card-block">
                    <div className="footer-info-card-headine-text text-sm text-color-black-700">
                      {FOOTER_CONFIG.phoneLabel}
                    </div>
                    <div className="footer-info-card-text text-lg text-weight-medium text-color-black-900">
                      {PERSONAL_INFO.phone}
                    </div>
                  </div>
                  <div className="footer-info-card-block">
                    <div className="footer-info-card-headine-text text-sm text-color-black-700">
                      {FOOTER_CONFIG.officeLabel}
                    </div>
                    <div className="footer-info-card-text text-lg text-weight-medium text-color-black-900">
                      {PERSONAL_INFO.officeLocation}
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
                        placeholder={FOOTER_CONFIG.formNamePlaceholder}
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
                        placeholder={FOOTER_CONFIG.formEmailPlaceholder}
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
                        <option value="">{FOOTER_CONFIG.formServicePlaceholder}</option>
                        {FOOTER_CONFIG.formServiceOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="form-input-block">
                      <textarea
                        id="Project-description"
                        name="Project-description-2"
                        maxLength={5000}
                        data-name="Project Description 2"
                        placeholder={FOOTER_CONFIG.formDescriptionPlaceholder}
                        required
                        className="form-input is-text-area w-input"
                      />
                    </div>
                    <div className="form-submit-button">
                      <input
                        type="submit"
                        data-wait="Please wait..."
                        className="submit-button w-button"
                        value={FOOTER_CONFIG.formSubmitLabel}
                      />
                      <img
                        loading="lazy"
                        src={SITE_ASSETS.submitArrowUrl}
                        alt="Submit button arrow"
                        className="submit-button-arrow"
                      />
                    </div>
                  </form>
                  <div className="w-form-done">
                    <div>{FOOTER_CONFIG.formSuccessMessage}</div>
                  </div>
                  <div className="w-form-fail">
                    <div>{FOOTER_CONFIG.formErrorMessage}</div>
                  </div>
                </div>

                <div className="footer-info-content-block-m">
                  <div className="footer-info-card-block">
                    <div className="footer-info-card-headine-text text-sm text-color-black-700">
                      {FOOTER_CONFIG.emailLabel}
                    </div>
                    <div className="footer-info-card-text text-lg text-weight-medium text-color-black-900">
                      {PERSONAL_INFO.email}
                    </div>
                  </div>
                  <div className="footer-info-card-block">
                    <div className="footer-info-card-headine-text text-sm text-color-black-700">
                      {FOOTER_CONFIG.phoneLabel}
                    </div>
                    <div className="footer-info-card-text text-lg text-weight-medium text-color-black-900">
                      {PERSONAL_INFO.phone}
                    </div>
                  </div>
                  <div className="footer-info-card-block">
                    <div className="footer-info-card-headine-text text-sm text-color-black-700">
                      {FOOTER_CONFIG.officeLabel}
                    </div>
                    <div className="footer-info-card-text text-lg text-weight-medium text-color-black-900">
                      {PERSONAL_INFO.officeLocation}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="footer-link-content-block">
              <div className="footer-profile-link-content-block">
                <div className="quix-profile-text text-sm-1 text-color-black-900">
                  {FOOTER_CONFIG.creditPrefix}{' '}
                  <a href={FOOTER_CONFIG.creditLinkHref} className="span-link">
                    {FOOTER_CONFIG.creditLinkLabel}
                  </a>
                </div>
                <div className="footer-profile-link-hr-line" />
                <a href={FOOTER_CONFIG.secondaryLinkHref} className="licenses-link-text text-sm-1 text-color-black-900">
                  {FOOTER_CONFIG.secondaryLinkLabel}
                </a>
              </div>
              <div className="copyright-text-block">
                <div className="copyright-text text-sm text-color-black-900">{PERSONAL_INFO.copyright}</div>
              </div>
              <a href="#top" className="download-full-template-blcok w-inline-block">
                <div className="download-text text-sm text-color-black-900">{FOOTER_CONFIG.backToTopLabel}</div>
                <img
                  loading="lazy"
                  src={SITE_ASSETS.downloadArrowUrl}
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
