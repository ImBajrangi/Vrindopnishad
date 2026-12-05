import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Languages, Pause, Play } from 'lucide-react';
import { SITE_CONTENT } from '@/data/landingContent';
import { ImageSlot } from './ImageSlot';
import { MotionRoll, triggerM3Ripple } from './MotionPrimitives';

type SandhiPole = 'vrinda' | 'upanishad' | 'union';

const AUTO_ADVANCE_MS = 4400;
const TRANSITION_MS = 540;

const SANDHI_VIEWS: Record<
  SandhiPole,
  {
    eyebrowHi: string;
    wordHi: string;
    slideIndex: number;
  }
> = {
  union: {
    eyebrowHi: 'वृन्दा + उपनिषद् = वृन्दोपनिषद् · आ + उ → ओ',
    wordHi: 'वृन्दोपनिषद्',
    slideIndex: 0,
  },
  vrinda: {
    eyebrowHi: 'वृन्दा · श्री वृन्दावन रसिक भक्ति धारा',
    wordHi: 'वृन्दा',
    slideIndex: 1,
  },
  upanishad: {
    eyebrowHi: 'उपनिषद् · सनातन वेद एवं तत्त्व ज्ञान',
    wordHi: 'उपनिषद्',
    slideIndex: 3,
  },
};

function poleForSlide(slideIndex: number): SandhiPole {
  if (slideIndex === 1 || slideIndex === 2) return 'vrinda';
  if (slideIndex === 3) return 'upanishad';
  return 'union';
}

export const HeroSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [exitingIndex, setExitingIndex] = useState<number | null>(null);
  const [exitingPole, setExitingPole] = useState<SandhiPole | null>(null);
  const [hasTransitioned, setHasTransitioned] = useState(false);

  const [showTranslation, setShowTranslation] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [pointerHovered, setPointerHovered] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  const mosaicRef = useRef<HTMLDivElement>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const slides = SITE_CONTENT.hero.slides;
  const current = slides[activeIndex] ?? slides[0];
  const activePole = poleForSlide(activeIndex);

  const isLoopActive = !userPaused && !pointerHovered && !showTranslation && !prefersReduced && !tabHidden;

  const goToSlide = useCallback(
    (nextIndex: number) => {
      if (nextIndex === activeIndex) return;
      const prevPole = poleForSlide(activeIndex);
      const nextPole = poleForSlide(nextIndex);

      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }

      setHasTransitioned(true);
      setExitingIndex(activeIndex);
      setExitingPole(prevPole !== nextPole ? prevPole : null);
      setActiveIndex(nextIndex);

      transitionTimerRef.current = window.setTimeout(() => {
        setExitingIndex(null);
        setExitingPole(null);
        transitionTimerRef.current = null;
      }, TRANSITION_MS);
    },
    [activeIndex],
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const onChange = () => setPrefersReduced(mq.matches);
    mq.addEventListener?.('change', onChange);

    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      mq.removeEventListener?.('change', onChange);
      document.removeEventListener('visibilitychange', onVisibility);
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isLoopActive) return;
    const timer = window.setTimeout(() => {
      goToSlide((activeIndex + 1) % slides.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, goToSlide, isLoopActive, slides.length]);

  useEffect(() => {
    const track = mosaicRef.current;
    if (!track || window.innerWidth > 960) return;
    const tile = track.children[activeIndex] as HTMLElement | undefined;
    if (!tile) return;
    const targetLeft = Math.max(0, tile.offsetLeft - track.clientWidth * 0.12);
    track.scrollTo({ left: targetLeft, behavior: prefersReduced ? 'auto' : 'smooth' });
  }, [activeIndex, prefersReduced]);

  return (
    <section
      id="top"
      className="hero-sanctuary"
      aria-label="Vrindopnishad Digital Sanctuary"
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setPointerHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setPointerHovered(false);
      }}
    >
      <div className="container hero-sanctuary__inner">
        <header className="hero-monument">
          <div className="hero-monument__lockup">
            <div className="hero-monument__kicker-stack" aria-live="polite">
              {(['union', 'vrinda', 'upanishad'] as const).map((pole) => {
                const isCurrent = activePole === pole;
                const isLeaving = exitingPole === pole && !isCurrent;
                return (
                  <p
                    key={pole}
                    className={`hero-monument__kicker font-sacred${
                      isCurrent
                        ? hasTransitioned
                          ? ' is-current is-entering'
                          : ' is-current'
                        : isLeaving
                          ? ' is-leaving'
                          : ''
                    }`}
                    lang="hi"
                    aria-hidden={!isCurrent}
                  >
                    {SANDHI_VIEWS[pole].eyebrowHi}
                  </p>
                );
              })}
            </div>

            <h1 className="hero-monument__word font-sacred" lang="hi" aria-live="polite">
              <span className="sr-only">{SANDHI_VIEWS[activePole].wordHi}</span>
              <span className="hero-monument__stack" aria-hidden="true">
                {(['union', 'vrinda', 'upanishad'] as const).map((pole) => {
                  const isCurrent = activePole === pole;
                  const isLeaving = exitingPole === pole && !isCurrent;
                  return (
                    <span
                      key={pole}
                      className={`hero-monument__layer${
                        isCurrent
                          ? hasTransitioned
                            ? ' is-current is-entering'
                            : ' is-current'
                          : isLeaving
                            ? ' is-leaving'
                            : ''
                      }`}
                    >
                      {SANDHI_VIEWS[pole].wordHi}
                    </span>
                  );
                })}
              </span>
            </h1>
          </div>

          <div className="hero-equation-wrap">
            <span className="hero-equation-spacer" aria-hidden="true" />
            <nav
              className="hero-equation"
              aria-label="वृन्दा और उपनिषद् संगम चयन"
            >
              <button
                type="button"
                onClick={() => goToSlide(SANDHI_VIEWS.vrinda.slideIndex)}
                aria-pressed={activePole === 'vrinda'}
                className={`hero-equation__item${activePole === 'vrinda' ? ' is-active' : ''}`}
              >
                <span className="hero-equation__hi font-sacred" lang="hi">वृन्दा</span>
                <span className="hero-equation__role font-sacred" lang="hi">भक्ति रस</span>
                {activePole === 'vrinda' && isLoopActive && (
                  <span
                    key={`prog-${activeIndex}`}
                    className="hero-equation__progress"
                    aria-hidden="true"
                  />
                )}
              </button>

              <span className="hero-equation__op" aria-hidden="true">+</span>

              <button
                type="button"
                onClick={() => goToSlide(SANDHI_VIEWS.upanishad.slideIndex)}
                aria-pressed={activePole === 'upanishad'}
                className={`hero-equation__item${activePole === 'upanishad' ? ' is-active' : ''}`}
              >
                <span className="hero-equation__hi font-sacred" lang="hi">उपनिषद्</span>
                <span className="hero-equation__role font-sacred" lang="hi">तत्त्व बोध</span>
                {activePole === 'upanishad' && isLoopActive && (
                  <span
                    key={`prog-${activeIndex}`}
                    className="hero-equation__progress"
                    aria-hidden="true"
                  />
                )}
              </button>

              <span className="hero-equation__op" aria-hidden="true">=</span>

              <button
                type="button"
                onClick={() => goToSlide(SANDHI_VIEWS.union.slideIndex)}
                aria-pressed={activePole === 'union'}
                className={`hero-equation__item${activePole === 'union' ? ' is-active' : ''}`}
              >
                <span className="hero-equation__hi font-sacred" lang="hi">वृन्दोपनिषद्</span>
                <span className="hero-equation__role font-sacred" lang="hi">नित्य संगम</span>
                {activePole === 'union' && isLoopActive && (
                  <span
                    key={`prog-${activeIndex}`}
                    className="hero-equation__progress"
                    aria-hidden="true"
                  />
                )}
              </button>
            </nav>

            <button
              type="button"
              className="hero-loop-btn"
              onClick={() => setUserPaused((prev) => !prev)}
              aria-label={userPaused ? 'Resume Sandhi auto loop' : 'Pause Sandhi auto loop'}
              aria-pressed={!userPaused}
              title={userPaused ? 'Resume cycle' : 'Pause cycle'}
            >
              {userPaused ? (
                <Play size={13} strokeWidth={2.2} aria-hidden="true" />
              ) : (
                <Pause size={13} strokeWidth={2.2} aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="hero-sanctuary__actions">
            <a
              href={SITE_CONTENT.brand.pathUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn--solid hero-sanctuary__cta"
              onPointerDown={triggerM3Ripple}
            >
              <span>{SITE_CONTENT.hero.primaryCta}</span>
              <ArrowUpRight size={19} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </header>

        <div className="hero-bento">
          <article className="hero-stage" aria-live="polite">
            <div className="hero-stage__media">
              {slides.map((slide, idx) => {
                const isCurrent = idx === activeIndex;
                const isLeaving = idx === exitingIndex && !isCurrent;
                return (
                  <div
                    key={slide.id}
                    className={`hero-stage__media-layer${
                      isCurrent
                        ? hasTransitioned
                          ? ' is-current is-entering'
                          : ' is-current'
                        : isLeaving
                          ? ' is-leaving'
                          : ''
                    }`}
                    aria-hidden={!isCurrent}
                  >
                    <ImageSlot
                      slot={slide.image}
                      className="hero-stage__img"
                      eager
                      hideLabel
                    />
                  </div>
                );
              })}
            </div>

            <div className="hero-stage__footer">
              <div className="hero-stage__poetry">
                <div className="hero-stage__poetry-stack">
                  {slides.map((slide, idx) => {
                    const isCurrent = idx === activeIndex;
                    const isLeaving = idx === exitingIndex && !isCurrent;
                    return (
                      <div
                        key={slide.id}
                        className={`hero-stage__poetry-layer${
                          isCurrent
                            ? hasTransitioned
                              ? ' is-current is-entering'
                              : ' is-current'
                            : isLeaving
                              ? ' is-leaving'
                              : ''
                        }`}
                        aria-hidden={!isCurrent}
                      >
                        <p className="hero-stage__meta">
                          <span className="hero-stage__tag">{slide.tag}</span>
                          <span>{`${slide.verseSource} · ${slide.raga}`}</span>
                        </p>

                        <div className="hero-stage__poetry-modes">
                          <blockquote
                            className={`hero-stage__verse font-sacred hero-stage__poetry-mode${
                              !showTranslation ? ' is-shown' : ''
                            }`}
                            lang="hi"
                            aria-hidden={showTranslation}
                          >
                            {slide.verseLines.map((line) => (
                              <span key={line} className="hero-stage__verse-line">
                                {line}
                              </span>
                            ))}
                          </blockquote>

                          <p
                            className={`hero-stage__translation hero-stage__poetry-mode${
                              showTranslation ? ' is-shown' : ''
                            }`}
                            aria-hidden={!showTranslation}
                          >
                            {slide.verseTranslation}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="hero-stage__controls">
                <button
                  type="button"
                  className={`tool-chip hero-stage__toggle${showTranslation ? ' is-active' : ''}`}
                  onPointerDown={triggerM3Ripple}
                  onClick={() => setShowTranslation((prev) => !prev)}
                  aria-pressed={showTranslation}
                  title="Switch between Devanagari verse and English meaning"
                >
                  <Languages size={15} strokeWidth={1.9} aria-hidden="true" />
                  <MotionRoll
                    valueKey={showTranslation ? 'script' : 'meaning'}
                    direction={showTranslation ? 1 : -1}
                  >
                    <span>{showTranslation ? 'Script' : 'Meaning'}</span>
                  </MotionRoll>
                </button>

                <a
                  href={current.ctaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--outline btn--sm"
                  onPointerDown={triggerM3Ripple}
                >
                  <span>Read Pad</span>
                  <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          <div
            ref={mosaicRef}
            className="hero-mosaic"
            role="tablist"
            aria-label="Vrindopnishad core experiences"
          >
            {slides.map((slide, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`${slide.title}: ${slide.subtitle}`}
                  className={`hero-tile${selected ? ' is-active' : ''}`}
                  onClick={() => goToSlide(idx)}
                >
                  <span className="hero-tile__thumb">
                    <ImageSlot
                      slot={slide.image}
                      className="hero-tile__img"
                      eager
                      hideLabel
                    />
                  </span>
                  <span className="hero-tile__copy">
                    <span className="hero-tile__title">{slide.title}</span>
                    <span className="hero-tile__sub">{slide.subtitle}</span>
                  </span>
                  {selected && isLoopActive && (
                    <span
                      key={`tile-prog-${activeIndex}`}
                      className="hero-tile__bar"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <dl className="hero-whisper-stats" aria-label="Platform highlights">
          {SITE_CONTENT.hero.metrics.map((m) => (
            <div key={m.label} className="hero-whisper-stat">
              <dt className="hero-whisper-stat__val">{m.value}</dt>
              <dd className="hero-whisper-stat__lbl">{m.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
