import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, ChevronRight, Menu, X } from 'lucide-react';
import { SITE_CONTENT } from '@/data/landingContent';
import { triggerM3Ripple } from './MotionPrimitives';

export const SiteHeader: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const openDrawer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsClosing(false);
    setDrawerOpen(true);
  };

  const finishClose = (restoreFocus: boolean) => {
    setDrawerOpen(false);
    setIsClosing(false);
    closeTimerRef.current = null;
    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  };

  const closeDrawer = (restoreFocus = true) => {
    if (!drawerOpen || isClosing) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;

    if (reduced) {
      finishClose(restoreFocus);
      return;
    }

    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      finishClose(restoreFocus);
    }, 230);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => closeRef.current?.focus(), 40);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDrawer(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const drawerNode =
    drawerOpen && typeof document !== 'undefined'
      ? createPortal(
          <div
            id="mobile-nav-drawer"
            className={`drawer-backdrop${isClosing ? ' is-closing' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeDrawer(true);
            }}
          >
            <div className={`drawer-panel${isClosing ? ' is-closing' : ''}`}>
              <div className="drawer-panel__head">
                <a
                  href="#top"
                  className="brand-lockup"
                  onClick={() => closeDrawer(false)}
                >
                  <span className="brand-lockup__mark" aria-hidden="true">
                    <img src="/logo/official-logo.svg" alt="" width={20} height={20} />
                  </span>
                  <span className="brand-lockup__text">
                    <span className="brand-lockup__en">{SITE_CONTENT.brand.name}</span>
                    <span className="brand-lockup__hi font-sacred" lang="hi">
                      {SITE_CONTENT.brand.hindi}
                    </span>
                  </span>
                </a>
                <button
                  ref={closeRef}
                  type="button"
                  className="icon-btn drawer-close-btn"
                  onPointerDown={triggerM3Ripple}
                  onClick={() => closeDrawer(true)}
                  aria-label="Close navigation menu"
                >
                  <X size={19} strokeWidth={1.9} aria-hidden="true" />
                </button>
              </div>

              <nav className="drawer-nav" aria-label="Mobile sections">
                {SITE_CONTENT.nav.map((item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="drawer-nav__link"
                    onPointerDown={triggerM3Ripple}
                    onClick={() => closeDrawer(false)}
                  >
                    <span className="drawer-nav__left">
                      <span className="drawer-nav__idx">0{idx + 1}</span>
                      <span className="drawer-nav__label">{item.label}</span>
                    </span>
                    <ChevronRight size={17} strokeWidth={1.8} className="drawer-nav__chevron" aria-hidden="true" />
                  </a>
                ))}
              </nav>

              <div className="drawer-panel__foot">
                <a
                  href={SITE_CONTENT.brand.pathUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--solid btn--full"
                  onPointerDown={triggerM3Ripple}
                >
                  <span>Open path.vrindopnishad.in</span>
                  <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                </a>
                <p className="drawer-panel__meta">15,213+ Braj Scriptures · 8 Daily Sevas</p>
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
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
              className="btn btn--solid btn--sm masthead__cta"
              onPointerDown={triggerM3Ripple}
            >
              <span>Open Path</span>
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
            </a>

            <button
              ref={triggerRef}
              type="button"
              className="icon-btn header-menu-btn"
              onPointerDown={triggerM3Ripple}
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen && !isClosing}
              aria-controls="mobile-nav-drawer"
            >
              <Menu size={20} strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      {drawerNode}
    </>
  );
};
