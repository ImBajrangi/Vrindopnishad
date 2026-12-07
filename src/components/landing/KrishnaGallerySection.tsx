import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { KRISHNA_GALLERY } from '@/data/landingContent';
import { ImageSlot } from './ImageSlot';
import { MotionRoll, MotionStage, triggerM3Ripple } from './MotionPrimitives';

export const KrishnaGallerySection: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [lightboxDir, setLightboxDir] = useState<1 | -1>(1);
  const closeRef = useRef<HTMLButtonElement>(null);

  const featuredItems = KRISHNA_GALLERY.slice(0, 5);
  const archiveItems = KRISHNA_GALLERY.slice(5);
  const activeArt = lightboxIdx !== null ? KRISHNA_GALLERY[lightboxIdx] : null;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => closeRef.current?.focus(), 10);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxDir(1);
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % KRISHNA_GALLERY.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxDir(-1);
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + KRISHNA_GALLERY.length) % KRISHNA_GALLERY.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIdx]);

  return (
    <section id="darshan-gallery" className="band band--paper" aria-labelledby="gallery-heading">
      <div className="container">
        <div className="section-intro">
          <div>
            <span className="kicker">CHITRA VRINDA · SACRED ART ARCHIVE</span>
            <h2 id="gallery-heading" className="section-heading">
              Shri Krishna Bhav Darshan
            </h2>
          </div>

          <div className="gallery-actions">
            <button
              type="button"
              className="btn btn--outline btn--sm gallery-toggle-btn"
              onPointerDown={triggerM3Ripple}
              onClick={() => setShowAll((prev) => !prev)}
            >
              <MotionRoll valueKey={showAll ? 'all' : 'salon'} direction={showAll ? 1 : -1}>
                <span>
                  {showAll ? 'Show Highlights' : `View All ${KRISHNA_GALLERY.length} Plates`}
                </span>
              </MotionRoll>
            </button>
            <a
              href="https://pic.vrindopnishad.in/"
              target="_blank"
              rel="noreferrer"
              className="btn btn--text btn--sm"
            >
              <span>pic.vrindopnishad.in</span>
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Asymmetric Museum Salon: Plate 01 (2x2) + Plates 02-05 (2x2 quadrant) */}
        <div className="salon-grid">
          {featuredItems.map((art, idx) => (
            <button
              key={art.id}
              type="button"
              className={`sheet-item ${idx === 0 ? 'sheet-item--featured' : ''}`}
              onClick={() => setLightboxIdx(idx)}
              aria-label={`Inspect ${art.title}`}
            >
              <div className="sheet-item__frame">
                <ImageSlot
                  slot={{
                    src: art.src,
                    alt: art.alt,
                    objectPosition: art.objectPosition,
                    fit: art.fit,
                  }}
                  variant="neutral"
                />
              </div>
              <div className="sheet-item__meta">
                <span className="sheet-item__num">{String(idx + 1).padStart(2, '0')}</span>
                <div className="sheet-item__titles">
                  <span className="sheet-item__hi font-sacred" lang="hi">
                    {art.hindiTitle}
                  </span>
                  <span className="sheet-item__en">{art.title}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Remaining 9 Plates (06..14) form an exact 3x3 archive grid */}
        {showAll && (
          <div className="archive-sheet">
            {archiveItems.map((art, idx) => {
              const globalIdx = idx + 5;
              return (
                <button
                  key={art.id}
                  type="button"
                  className="sheet-item"
                  onClick={() => setLightboxIdx(globalIdx)}
                  aria-label={`Inspect ${art.title}`}
                >
                  <div className="sheet-item__frame">
                    <ImageSlot
                      slot={{
                        src: art.src,
                        alt: art.alt,
                        objectPosition: art.objectPosition,
                        fit: art.fit,
                      }}
                      variant="neutral"
                      eager={false}
                    />
                  </div>
                  <div className="sheet-item__meta">
                    <span className="sheet-item__num">{String(globalIdx + 1).padStart(2, '0')}</span>
                    <div className="sheet-item__titles">
                      <span className="sheet-item__hi font-sacred" lang="hi">
                        {art.hindiTitle}
                      </span>
                      <span className="sheet-item__en">{art.title}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {activeArt && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeArt.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
        >
          <div className="lightbox-panel">
            <div className="lightbox-top">
              <div>
                <p className="lightbox-top__hi font-sacred" lang="hi">
                  {activeArt.hindiTitle}
                </p>
                <p className="lightbox-top__title">{activeArt.title}</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                className="icon-btn icon-btn--dark"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close artwork viewer"
              >
                <X size={20} strokeWidth={1.9} aria-hidden="true" />
              </button>
            </div>

            <div className="lightbox-canvas">
              <MotionStage stageKey={activeArt.id} direction={lightboxDir} disableHeightMorph className="lightbox-stage">
                <img src={activeArt.src} alt={activeArt.alt} className="lightbox-img" />
              </MotionStage>
            </div>

            <div className="lightbox-strip" role="listbox" aria-label="Jump to plate">
              {KRISHNA_GALLERY.map((art, idx) => (
                <button
                  key={art.id}
                  type="button"
                  role="option"
                  aria-selected={idx === lightboxIdx}
                  aria-label={art.title}
                  onClick={() => {
                    if (lightboxIdx !== null) {
                      setLightboxDir(idx >= lightboxIdx ? 1 : -1);
                    }
                    setLightboxIdx(idx);
                  }}
                  className={`lightbox-thumb ${idx === lightboxIdx ? 'is-active' : ''}`}
                >
                  <img src={art.src} alt="" />
                </button>
              ))}
            </div>

            <div className="lightbox-foot">
              <button
                type="button"
                className="btn btn--outline-dark btn--sm"
                onPointerDown={triggerM3Ripple}
                onClick={() => {
                  setLightboxDir(-1);
                  setLightboxIdx((prev) =>
                    prev === null
                      ? null
                      : (prev - 1 + KRISHNA_GALLERY.length) % KRISHNA_GALLERY.length
                  );
                }}
              >
                <ChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
                <span>Previous</span>
              </button>

              <span className="lightbox-counter">
                {String((lightboxIdx ?? 0) + 1).padStart(2, '0')} / {KRISHNA_GALLERY.length}
              </span>

              <button
                type="button"
                className="btn btn--outline-dark btn--sm"
                onPointerDown={triggerM3Ripple}
                onClick={() => {
                  setLightboxDir(1);
                  setLightboxIdx((prev) =>
                    prev === null ? null : (prev + 1) % KRISHNA_GALLERY.length
                  );
                }}
              >
                <span>Next</span>
                <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
