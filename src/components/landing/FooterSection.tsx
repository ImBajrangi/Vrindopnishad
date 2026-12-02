import React from 'react';
import { SITE_CONTENT } from '@/data/landingContent';

export const FooterSection: React.FC = () => {
  return (
    <footer id="footer" className="editorial-footer">
      <div className="container">
        <div className="editorial-footer__top">
          <div className="editorial-footer__brand">
            <div className="brand-lockup">
              <span className="brand-lockup__mark" aria-hidden="true">
                <img src="/logo/official-logo.svg" alt="" width={22} height={22} />
              </span>
              <span className="brand-lockup__text">
                <span className="brand-lockup__en">{SITE_CONTENT.brand.name}</span>
                <span className="brand-lockup__hi font-sacred" lang="hi">
                  {SITE_CONTENT.brand.hindi}
                </span>
              </span>
            </div>
            <p className="editorial-footer__tagline">{SITE_CONTENT.brand.tagline}</p>
          </div>

          <div className="editorial-footer__cols">
            {SITE_CONTENT.footer.columns.map((col) => (
              <div key={col.heading} className="editorial-footer__col">
                <h3 className="editorial-footer__heading">{col.heading}</h3>
                <ul className="editorial-footer__list">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noreferrer' : undefined}
                        className="editorial-footer__link"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="editorial-footer__bottom">
          <p className="editorial-footer__copy">{SITE_CONTENT.brand.copyright}</p>
          <a
            href={SITE_CONTENT.brand.pathUrl}
            target="_blank"
            rel="noreferrer"
            className="editorial-footer__domain"
          >
            {SITE_CONTENT.brand.pathDomain}
          </a>
        </div>
      </div>

      <div className="container">
        <p className="editorial-footer__dedication font-sacred" lang="hi">
          वृन्दोपनिषद् · श्री वृन्दावन धाम
        </p>
        <p className="editorial-footer__colophon" aria-hidden="true">
          {SITE_CONTENT.brand.name}
        </p>
      </div>
    </footer>
  );
};
