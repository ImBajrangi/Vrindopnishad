import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';
import { SITE_CONTENT } from '@/data/landingContent';
import { getIstClockSnapshot, type IstClockSnapshot } from '@/lib/ashtayamaClock';
import { MotionStage, triggerM3Ripple } from './MotionPrimitives';

type DrawerLevel = 'root' | 'services' | 'ashtayama' | 'path' | 'connect';

const LEVEL_META: Record<DrawerLevel, { title: string; count: string }> = {
  root: { title: 'Vrindopnishad', count: '5 Doors' },
  services: { title: 'Six Living Portals', count: '6 Sites' },
  ashtayama: { title: 'Ashtayama Seva', count: '8 Watches' },
  path: { title: 'Path Sanctuary', count: '6 Scriptures' },
  connect: { title: 'Community & Channels', count: '6 Channels' },
};

const ROOT_MENU_ITEMS: {
  id: 'services' | 'gallery' | 'ashtayama' | 'path' | 'connect';
  idx: string;
  label: string;
  sub: string;
  badge: string;
  targetLevel?: DrawerLevel;
  href?: string;
}[] = [
  {
    id: 'services',
    idx: '01',
    label: 'Services & Portals',
    sub: 'Six live Braj & Sanatan portals',
    badge: '6 ›',
    targetLevel: 'services',
  },
  {
    id: 'gallery',
    idx: '02',
    label: 'Sacred Art Gallery',
    sub: '20 curated Krishna paintings',
    badge: '20',
    href: '#darshan-gallery',
  },
  {
    id: 'ashtayama',
    idx: '03',
    label: 'Live Ashtayama Seva',
    sub: 'Eight-watch daily Braj raga schedule',
    badge: '8 ›',
    targetLevel: 'ashtayama',
  },
  {
    id: 'path',
    idx: '04',
    label: 'Inside Path Sanctuary',
    sub: 'Padavali, Mahagranths & Stotras',
    badge: '6 ›',
    targetLevel: 'path',
  },
  {
    id: 'connect',
    idx: '05',
    label: 'Connect & Channels',
    sub: 'WhatsApp darshan & daily updates',
    badge: '6 ›',
    targetLevel: 'connect',
  },
];

export const SiteHeader: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [menuLevel, setMenuLevel] = useState<DrawerLevel>('root');
  const [menuDir, setMenuDir] = useState<1 | -1>(1);
  const [clock, setClock] = useState<IstClockSnapshot>(() => getIstClockSnapshot());

  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const openDrawer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setClock(getIstClockSnapshot());
    setMenuLevel('root');
    setMenuDir(1);
    setIsClosing(false);
    setDrawerOpen(true);
  };

  const finishClose = (restoreFocus: boolean) => {
    setDrawerOpen(false);
    setIsClosing(false);
    setMenuLevel('root');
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

  const drillInto = (next: DrawerLevel) => {
    setMenuDir(next === 'root' ? -1 : 1);
    setMenuLevel(next);
  };

  const jumpToSection = (sectionId: string, customEventName?: string, customDetail?: string) => {
    if (customEventName && customDetail) {
      window.dispatchEvent(new CustomEvent(customEventName, { detail: customDetail }));
    }
    closeDrawer(false);
    window.setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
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
        if (menuLevel !== 'root') {
          setMenuDir(-1);
          setMenuLevel('root');
        } else {
          closeDrawer(true);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen, menuLevel]);

  const watches = SITE_CONTENT.ashtayama.watches;
  const liveWatch = watches[clock.watchIdx] ?? watches[0];
  const socialLinks = SITE_CONTENT.footer.columns[2].links;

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
              {/* Top Adaptive Bar: Brand Lockup on Root OR Back Pill on Inherited Levels */}
              <div className="drawer-panel__head">
                {menuLevel === 'root' ? (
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
                ) : (
                  <div className="drawer-breadcrumb">
                    <button
                      type="button"
                      className="drawer-back-btn"
                      onPointerDown={triggerM3Ripple}
                      onClick={() => drillInto('root')}
                    >
                      <ChevronLeft size={16} strokeWidth={2.1} aria-hidden="true" />
                      <span>Menu</span>
                    </button>
                    <span className="drawer-breadcrumb__title">
                      {LEVEL_META[menuLevel].title}
                    </span>
                  </div>
                )}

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

              {/* Hierarchical Multi-Level Stage */}
              <div className="drawer-body">
                <MotionStage
                  stageKey={menuLevel}
                  direction={menuDir}
                  disableHeightMorph
                  className="drawer-stage"
                >
                  {menuLevel === 'root' && (
                    <div className="drawer-root-pane">
                      {/* Live Vrindavan IST Prahar Card */}
                      <button
                        type="button"
                        className="drawer-pulse"
                        onPointerDown={triggerM3Ripple}
                        onClick={() =>
                          jumpToSection('ashtayama', 'vrinda:select-watch', liveWatch.id)
                        }
                      >
                        <span className="drawer-pulse__thumb">
                          <img src={liveWatch.image.src} alt="" loading="lazy" />
                        </span>
                        <span className="drawer-pulse__copy">
                          <span className="drawer-pulse__eyebrow">
                            <span className="drawer-pulse__dot" aria-hidden="true" />
                            <span>LIVE · {clock.timeFormatted}</span>
                          </span>
                          <span className="drawer-pulse__title">
                            <span className="font-sacred" lang="hi">
                              {liveWatch.hindiName}
                            </span>{' '}
                            · {liveWatch.name}
                          </span>
                          <span className="drawer-pulse__meta">
                            {liveWatch.timeRange} · {liveWatch.raga}
                          </span>
                        </span>
                        <ChevronRight
                          size={16}
                          strokeWidth={1.9}
                          className="drawer-nav__chevron"
                          aria-hidden="true"
                        />
                      </button>

                      {/* Inherited Primary Navigation Doors */}
                      <nav className="drawer-nav" aria-label="Mobile sections">
                        {ROOT_MENU_ITEMS.map((item) =>
                          item.targetLevel ? (
                            <button
                              key={item.id}
                              type="button"
                              className="drawer-nav__link"
                              onPointerDown={triggerM3Ripple}
                              onClick={() => drillInto(item.targetLevel!)}
                            >
                              <span className="drawer-nav__left">
                                <span className="drawer-nav__idx">{item.idx}</span>
                                <span className="drawer-nav__copy">
                                  <span className="drawer-nav__label">{item.label}</span>
                                  <span className="drawer-nav__sub">{item.sub}</span>
                                </span>
                              </span>
                              <span className="drawer-nav__count">{item.badge}</span>
                            </button>
                          ) : (
                            <a
                              key={item.id}
                              href={item.href}
                              className="drawer-nav__link"
                              onPointerDown={triggerM3Ripple}
                              onClick={() => closeDrawer(false)}
                            >
                              <span className="drawer-nav__left">
                                <span className="drawer-nav__idx">{item.idx}</span>
                                <span className="drawer-nav__copy">
                                  <span className="drawer-nav__label">{item.label}</span>
                                  <span className="drawer-nav__sub">{item.sub}</span>
                                </span>
                              </span>
                              <span className="drawer-nav__count">{item.badge}</span>
                            </a>
                          ),
                        )}
                      </nav>
                    </div>
                  )}

                  {menuLevel === 'services' && (
                    <div className="drawer-sub-pane">
                      <button
                        type="button"
                        className="drawer-banner"
                        onPointerDown={triggerM3Ripple}
                        onClick={() => jumpToSection('ecosystem')}
                      >
                        <div className="drawer-banner__copy">
                          <span className="drawer-banner__kicker">VRINDOPNISHAD ECOSYSTEM</span>
                          <span className="drawer-banner__title">Explore All Six Portals</span>
                        </div>
                        <span className="drawer-banner__icon" aria-hidden="true">
                          <ArrowRight size={17} strokeWidth={2} />
                        </span>
                      </button>

                      <div className="drawer-sub-list">
                        {SITE_CONTENT.ecosystem.projects.map((proj) => (
                          <a
                            key={proj.id}
                            href={proj.href}
                            target="_blank"
                            rel="noreferrer"
                            className="drawer-sub-card"
                            onPointerDown={triggerM3Ripple}
                          >
                            <span className="drawer-sub-card__thumb">
                              <img src={proj.image.src} alt="" loading="lazy" />
                            </span>
                            <span className="drawer-sub-card__copy">
                              <span className="drawer-sub-card__hi font-sacred" lang="hi">
                                {proj.hindiName}
                              </span>
                              <span className="drawer-sub-card__title">{proj.name}</span>
                              <span className="drawer-sub-card__meta">{proj.domain}</span>
                            </span>
                            <ArrowUpRight
                              size={16}
                              strokeWidth={1.9}
                              className="drawer-nav__chevron"
                              aria-hidden="true"
                            />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {menuLevel === 'ashtayama' && (
                    <div className="drawer-sub-pane">
                      <button
                        type="button"
                        className="drawer-banner"
                        onPointerDown={triggerM3Ripple}
                        onClick={() => jumpToSection('ashtayama')}
                      >
                        <div className="drawer-banner__copy">
                          <span className="drawer-banner__kicker">VRINDAVAN SEVA TIMETABLE</span>
                          <span className="drawer-banner__title">Jump to Live Prahar Clock</span>
                        </div>
                        <span className="drawer-banner__icon" aria-hidden="true">
                          <ArrowRight size={17} strokeWidth={2} />
                        </span>
                      </button>

                      <div className="drawer-sub-list">
                        {watches.map((w, idx) => {
                          const isLive = idx === clock.watchIdx;
                          return (
                            <button
                              key={w.id}
                              type="button"
                              className={`drawer-sub-card${isLive ? ' is-live' : ''}`}
                              onPointerDown={triggerM3Ripple}
                              onClick={() => jumpToSection('ashtayama', 'vrinda:select-watch', w.id)}
                            >
                              <span className="drawer-sub-card__thumb">
                                <img src={w.image.src} alt="" loading="lazy" />
                              </span>
                              <span className="drawer-sub-card__copy">
                                <span className="drawer-sub-card__top">
                                  <span className="drawer-sub-card__hi font-sacred" lang="hi">
                                    {w.hindiName}
                                  </span>
                                  {isLive && <span className="drawer-live-tag">Now</span>}
                                </span>
                                <span className="drawer-sub-card__title">{w.name} Prahar</span>
                                <span className="drawer-sub-card__meta">
                                  {w.timeRange} · {w.raga}
                                </span>
                              </span>
                              <ChevronRight
                                size={16}
                                strokeWidth={1.9}
                                className="drawer-nav__chevron"
                                aria-hidden="true"
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {menuLevel === 'path' && (
                    <div className="drawer-sub-pane">
                      <button
                        type="button"
                        className="drawer-banner"
                        onPointerDown={triggerM3Ripple}
                        onClick={() => jumpToSection('grantha-explorer')}
                      >
                        <div className="drawer-banner__copy">
                          <span className="drawer-banner__kicker">47,914+ SACRED VERSES</span>
                          <span className="drawer-banner__title">Open Manuscript Previewer</span>
                        </div>
                        <span className="drawer-banner__icon" aria-hidden="true">
                          <ArrowRight size={17} strokeWidth={2} />
                        </span>
                      </button>

                      <div className="drawer-sub-list">
                        {SITE_CONTENT.granthas.entries.map((entry) => (
                          <button
                            key={entry.id}
                            type="button"
                            className="drawer-sub-card"
                            onPointerDown={triggerM3Ripple}
                            onClick={() =>
                              jumpToSection('grantha-explorer', 'vrinda:select-grantha', entry.id)
                            }
                          >
                            <span className="drawer-sub-card__thumb">
                              <img src={entry.image.src} alt="" loading="lazy" />
                            </span>
                            <span className="drawer-sub-card__copy">
                              <span className="drawer-sub-card__hi font-sacred" lang="hi">
                                {entry.hindiTitle}
                              </span>
                              <span className="drawer-sub-card__title">{entry.title}</span>
                              <span className="drawer-sub-card__meta">{entry.countLabel}</span>
                            </span>
                            <ChevronRight
                              size={16}
                              strokeWidth={1.9}
                              className="drawer-nav__chevron"
                              aria-hidden="true"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {menuLevel === 'connect' && (
                    <div className="drawer-sub-pane">
                      <button
                        type="button"
                        className="drawer-banner"
                        onPointerDown={triggerM3Ripple}
                        onClick={() => jumpToSection('connect')}
                      >
                        <div className="drawer-banner__copy">
                          <span className="drawer-banner__kicker">STAY CONNECTED</span>
                          <span className="drawer-banner__title">Subscribe to Festival Notes</span>
                        </div>
                        <span className="drawer-banner__icon" aria-hidden="true">
                          <ArrowRight size={17} strokeWidth={2} />
                        </span>
                      </button>

                      <div className="drawer-sub-list">
                        {socialLinks.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="drawer-sub-row"
                            onPointerDown={triggerM3Ripple}
                          >
                            <span className="drawer-sub-row__label">{link.label}</span>
                            <ArrowUpRight
                              size={16}
                              strokeWidth={1.9}
                              className="drawer-nav__chevron"
                              aria-hidden="true"
                            />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </MotionStage>
              </div>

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
                <p className="drawer-panel__meta">
                  47,914+ Verses · 6 Portals · 8 Daily Sevas
                </p>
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
