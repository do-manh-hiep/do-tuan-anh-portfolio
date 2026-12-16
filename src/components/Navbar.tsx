import { HEADER_CONFIG, NAV_LINKS, SITE_ASSETS } from '../data';
import { ThemeSwitcher } from './ThemeSwitcher';

export function Navbar() {
  return (
    <div
      data-animation="default"
      data-collapse="medium"
      data-duration="400"
      data-easing="ease"
      data-easing2="ease"
      role="banner"
      className="navbar w-nav"
    >
      <div className="global-wrapper w-container">
        <div className="global-padding">
          <div className="nav-wrapper">
            <a href="/" aria-current="page" className="logo-link w-nav-brand w--current">
              {HEADER_CONFIG.logoImageUrl ? (
                <img
                  loading="lazy"
                  src={HEADER_CONFIG.logoImageUrl}
                  alt={HEADER_CONFIG.nickname}
                  className="logo-image-2"
                />
              ) : (
                <span className="katem-brand-nickname">{HEADER_CONFIG.nickname}</span>
              )}
            </a>
            <nav role="navigation" className="nav-menu w-nav-menu">
              <div className="menu-wrapper">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    data-w-id="415fedae-7a39-3483-fc08-15081331ba4b"
                    href={item.href}
                    className="nav-footer-link-block-2 w-inline-block"
                  >
                    <div className="nav-footer-link-wrapper-2">
                      <div className="nav-footer-text-block-2 text-sm-3 text-style-no_wrap-2 text-color-black-900-2">
                        {item.label}
                      </div>
                      <div className="nav-footer-text-block-2 text-sm-3 text-color-black-900-2">
                        {item.label}
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              <div className="katem-nav-right-actions">
                <ThemeSwitcher />
                <a href={HEADER_CONFIG.ctaHref} className="button-normal-black-wrapper-2 w-inline-block">
                  <div className="button-normal-black-text-2 text-sm text-weight-medium-2 text-style-no_wrap text-color-white-2">
                    {HEADER_CONFIG.ctaLabel}
                  </div>
                  <div className="button-normal-white-arrow-block-2">
                    <img
                      loading="lazy"
                      src={SITE_ASSETS.arrowBlackUrl}
                      alt="Arrow"
                      className="button-normal-black-arrow-image-black-2"
                    />
                    <img
                      loading="lazy"
                      src={SITE_ASSETS.arrowWhiteUrl}
                      alt="Arrow"
                      className="button-normal-black-arrow-image-white-2"
                    />
                  </div>
                </a>
              </div>
            </nav>
            <div className="menu-button w-nav-button">
              <div className="icon-2 w-icon-nav-menu" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}