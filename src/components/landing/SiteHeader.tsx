import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SITE_CONTENT } from '@/data/landingContent';
import { triggerM3Ripple } from './MotionPrimitives';

export const SiteHeader: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => closeRef.current?.focus(), 10);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const closeDrawer = () => {
    setDrawerOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <header className="masthead">
      <div className="container masthead__inner">
        <a href="#top" className="brand-lockup" aria-label="Vrindopnishad home">
          <span className="brand-lockup__mark" aria-hidden="true">
            <img src="/logo/official-logo.svg" alt="" width={22} height={22} />
          </span>
          <span className="brand-lockup__text">
            <span className="brand-lockup__en">{SITE_CONTENT.brand.name}</span>
            <span className="brand-lockup__hi font-sacred" lang="hi">
              {SITE_CONTENT.brand.hindi}
            </span>
          </span>
        </a>

        <nav className="masthead__nav" aria-label="Primary navigation">
          {SITE_CONTENT.nav.map((item) => (
            <a key={item.href} href={item.href} className="masthead__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="masthead__actions">
          <a
            href={SITE_CONTENT.brand.pathUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn--solid btn--sm"
            onPointerDown={triggerM3Ripple}
          >
            <span>Open Path</span>
            <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </a>

          <button
            ref={triggerRef}
            type="button"
            className="icon-btn header-menu-btn"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
          >
            <Menu size={20} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          className="drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDrawer();
          }}
        >
          <div className="drawer-panel">
            <div className="drawer-panel__head">
              <span className="kicker">{SITE_CONTENT.brand.name}</span>
              <button
                ref={closeRef}
                type="button"
                className="icon-btn"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
              >
                <X size={20} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>

            <nav className="drawer-nav" aria-label="Mobile sections">
              {SITE_CONTENT.nav.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="drawer-nav__link"
                  onClick={() => setDrawerOpen(false)}
                >
                  <span className="drawer-nav__idx">0{idx + 1}</span>
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>

            <div className="drawer-panel__foot">
              <a
                href={SITE_CONTENT.brand.pathUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--solid btn--full"
              >
                <span>Open path.vrindopnishad.in</span>
                <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
