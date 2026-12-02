import React, { useCallback, useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SITE_CONTENT } from '@/data/landingContent';
import { ImageSlot } from './ImageSlot';

const SLIDE_MS = 5200;

export const HeroSection: React.FC = () => {
  const slides = SITE_CONTENT.hero.slides;
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeSlide = slides[slideIndex] ?? slides[0];

  const stepSlide = useCallback(
    (delta: number) => {
      setSlideIndex((prev) => (prev + delta + slides.length) % slides.length);
    },
    [slides.length]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (paused) return;

    const timer = window.setInterval(() => {
      stepSlide(1);
    }, SLIDE_MS);

    return () => window.clearInterval(timer);
  }, [paused, stepSlide]);

  return (
    <section id="top" className="hero-editorial-band" aria-label="Vrindopnishad flagship introduction">
      {/* Silent artwork preload */}
      <div className="sr-only" aria-hidden="true">
        {slides.map((s) => (
          <img key={s.id} src={s.image.src} alt="" />
        ))}
      </div>

      <div className="container">
        <div className="hero-masthead-copy">
          <div className="hero-masthead-main">
            <span className="kicker">VRINDOPNISHAD / PATH.VRINDOPNISHAD.IN</span>
            <h1 className="hero-display-title">Where Braj poetry &amp; living devotion meet.</h1>
          </div>

          <div className="hero-masthead-aside">
            <p className="hero-sacred-motto font-sacred" lang="hi">
              नित्य नव वृन्दावन रस
            </p>
            <a href="#ashtayama" className="hero-live-badge">
              <span className="live-dot" aria-hidden="true" />
              <span>Live IST Ashtayama Seva</span>
              <ArrowDown size={13} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-spread">
          <div className="hero-spread__left">
            <div className="hero-spread__body">
              <p className="hero-lead">{SITE_CONTENT.hero.description}</p>

              <div className="hero-cta-row">
                <a
                  href={SITE_CONTENT.brand.pathUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--solid"
                >
                  <span>{SITE_CONTENT.hero.primaryCta}</span>
                  <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                </a>
                <a href="#ecosystem" className="btn btn--outline">
                  <span>{SITE_CONTENT.hero.secondaryCta}</span>
                  <ArrowDown size={15} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>
            </div>

            <dl className="hero-facts">
              {SITE_CONTENT.hero.metrics.map((metric) => (
                <div key={metric.label} className="hero-fact">
                  <dt className="hero-fact__val">{metric.value}</dt>
                  <dd className="hero-fact__lbl">{metric.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div
            className="hero-spread__right"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <figure className="gallery-plate">
              <div className="gallery-plate__frame">
                <ImageSlot slot={activeSlide.image} variant="neutral" eager />
              </div>

              <figcaption className="gallery-plate__caption">
                <div className="gallery-plate__meta">
                  <span className="kicker kicker--tilak">{activeSlide.tag}</span>
                  <h2 className="gallery-plate__title">{activeSlide.title}</h2>
                  <p className="gallery-plate__sub">{activeSlide.subtitle}</p>
                </div>

                <div className="gallery-plate__controls">
                  <div className="plate-dots" role="tablist" aria-label="Select highlight artwork">
                    {slides.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === slideIndex}
                        aria-label={`Show ${s.title}`}
                        onClick={() => setSlideIndex(idx)}
                        className={`plate-dot ${idx === slideIndex ? 'is-active' : ''}`}
                      />
                    ))}
                  </div>
                  <span className="plate-index">
                    {String(slideIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                  </span>
                  <div className="plate-arrows" role="group" aria-label="Slide controls">
                    <button
                      type="button"
                      className="icon-btn icon-btn--sm"
                      onClick={() => stepSlide(-1)}
                      aria-label="Previous highlight"
                    >
                      <ChevronLeft size={16} strokeWidth={1.9} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="icon-btn icon-btn--sm"
                      onClick={() => stepSlide(1)}
                      aria-label="Next highlight"
                    >
                      <ChevronRight size={16} strokeWidth={1.9} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
