import React, { useState } from 'react';
import { ArrowUpRight, Volume2 } from 'lucide-react';
import { SITE_CONTENT } from '@/data/landingContent';
import type { TalhatiTrack } from '@/data/naadFeatured';
import { ImageSlot } from './ImageSlot';

interface HeroSectionProps {
  onListenPrahar?: (praharId: TalhatiTrack['prahar']) => void | Promise<void>;
  activeListeningPrahar?: TalhatiTrack['prahar'] | null;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onListenPrahar,
  activeListeningPrahar = null,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [busySource, setBusySource] = useState<'slide' | 'stage' | null>(null);

  const slides = SITE_CONTENT.hero.slides;
  const current = slides[activeIndex] ?? slides[0];

  const handleListen = async (
    praharId: TalhatiTrack['prahar'],
    source: 'slide' | 'stage',
  ) => {
    if (busySource) return;
    setBusySource(source);
    try {
      await Promise.resolve(onListenPrahar?.(praharId));
      await new Promise((resolve) => window.setTimeout(resolve, 160));
    } finally {
      setBusySource(null);
    }
  };

  const isCurrentPlaying = activeListeningPrahar === current.praharId;
  const [leadTitle, accentTitle] = SITE_CONTENT.hero.headline.split('. ');

  return (
    <section
      id="top"
      className="hero-sanctuary"
      aria-label="Vrindopnishad Digital Sanctuary"
    >
      <div className="container hero-sanctuary__inner">
        <div className="hero-sanctuary__intro">
          <h1 className="hero-sanctuary__title">
            <span>{accentTitle ? `${leadTitle}. ` : SITE_CONTENT.hero.headline}</span>
            {accentTitle && (
              <span className="hero-sanctuary__accent">{accentTitle}</span>
            )}
          </h1>

          <p className="hero-sanctuary__lead">{SITE_CONTENT.hero.description}</p>

          <div className="hero-sanctuary__actions">
            <a
              href={SITE_CONTENT.brand.pathUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn--solid"
            >
              <span>{SITE_CONTENT.hero.primaryCta}</span>
              <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
            </a>

            <button
              type="button"
              className={`btn btn--outline${isCurrentPlaying ? ' is-active-audio' : ''}`}
              onClick={() => void handleListen(current.praharId, 'slide')}
              aria-busy={busySource === 'slide'}
              disabled={busySource !== null}
            >
              {busySource === 'slide' ? (
                <span className="btn-spinner" aria-hidden="true" />
              ) : (
                <Volume2 size={16} strokeWidth={1.9} aria-hidden="true" />
              )}
              <span>{isCurrentPlaying ? `Playing ${current.raga}` : `Listen ${current.raga}`}</span>
            </button>
          </div>
        </div>

        <div className="hero-bento">
          <article className="hero-stage" aria-live="polite">
            <div className="hero-stage__media">
              <ImageSlot
                slot={current.image}
                className="hero-stage__img"
                eager
                hideLabel
              />
            </div>

            <div className="hero-stage__footer">
              <div className="hero-stage__poetry">
                <p className="hero-stage__meta">
                  <span className="hero-stage__tag">{current.tag}</span>
                  <span>{`${current.verseSource} · ${current.raga}`}</span>
                </p>
                <blockquote className="hero-stage__verse font-sacred" lang="hi">
                  {current.verseLines.map((line) => (
                    <span key={line} className="hero-stage__verse-line">
                      {line}
                    </span>
                  ))}
                </blockquote>
              </div>

              <div className="hero-stage__controls">
                <a
                  href={current.ctaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--outline btn--sm"
                >
                  <span>Read Pad</span>
                  <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  className={`icon-btn${isCurrentPlaying ? ' is-playing' : ''}`}
                  onClick={() => void handleListen(current.praharId, 'stage')}
                  aria-label={`Play ${current.raga} for ${current.title}`}
                  aria-busy={busySource === 'stage'}
                  disabled={busySource !== null}
                >
                  {busySource === 'stage' ? (
                    <span className="btn-spinner" aria-hidden="true" />
                  ) : (
                    <Volume2 size={17} strokeWidth={1.9} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </article>

          <div className="hero-mosaic" role="tablist" aria-label="Featured Vrindopnishad darshans">
            {slides.map((slide, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Spotlight ${slide.title} (${slide.tag})`}
                  className={`hero-tile${selected ? ' is-active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="hero-tile__thumb">
                    <ImageSlot
                      slot={slide.image}
                      className="hero-tile__img"
                      eager
                      hideLabel
                    />
                  </span>
                  <span className="hero-tile__title">{slide.title}</span>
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
