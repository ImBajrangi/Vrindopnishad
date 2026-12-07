import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, ChevronRight, Copy, Search } from 'lucide-react';
import { type GranthaEntry, SITE_CONTENT } from '@/data/landingContent';
import type { CachedLandingState } from '@/lib/landingCache';
import { ImageSlot } from './ImageSlot';
import { MotionRoll, MotionStage, triggerM3Ripple } from './MotionPrimitives';

interface ScriptureExplorerSectionProps {
  activeScope: CachedLandingState['activeScope'];
  activeGranthaId: string;
  onChangeScope: (scope: CachedLandingState['activeScope']) => void;
  onSelectGrantha: (id: string) => void;
}

const SCOPE_OPTIONS: { id: CachedLandingState['activeScope']; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'padavali', label: 'Rasik Padavali' },
  { id: 'mahagranth', label: 'Mahagranths' },
  { id: 'stotra', label: 'Nitya Stotras' },
];

export const ScriptureExplorerSection: React.FC<ScriptureExplorerSectionProps> = ({
  activeScope,
  activeGranthaId,
  onChangeScope,
  onSelectGrantha,
}) => {
  const [query, setQuery] = useState('');
  const [verseScale, setVerseScale] = useState<'md' | 'lg'>('md');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [entryDir, setEntryDir] = useState<1 | -1>(1);

  const handleCopyVerse = async (entry: GranthaEntry) => {
    const text = `${entry.sampleVerse}\n\n${entry.transliteration}\n— ${entry.title} (${entry.author}) · ${entry.pathUrl}`;
    try {
      await navigator.clipboard?.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand?.('copy');
      document.body.removeChild(ta);
    }
    setCopiedId(entry.id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === entry.id ? null : prev));
    }, 2200);
  };

  useEffect(() => {
    SITE_CONTENT.granthas.entries.forEach((entry) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = entry.image.src;
    });
  }, []);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SITE_CONTENT.granthas.entries.filter((entry) => {
      const scopeMatch = activeScope === 'all' || entry.scope === activeScope;
      if (!scopeMatch) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.hindiTitle.includes(q) ||
        entry.author.toLowerCase().includes(q) ||
        entry.ragaOrMeter.toLowerCase().includes(q)
      );
    });
  }, [activeScope, query]);

  const activeEntry: GranthaEntry =
    filteredEntries.find((e) => e.id === activeGranthaId) ??
    filteredEntries[0] ??
    SITE_CONTENT.granthas.entries[0];

  const handleSelectRow = (id: string, idx: number) => {
    const currentIdx = filteredEntries.findIndex((e) => e.id === activeEntry.id);
    setEntryDir(idx >= currentIdx ? 1 : -1);
    onSelectGrantha(id);
  };

  return (
    <section
      id="grantha-explorer"
      className="band band--paper"
      aria-labelledby="grantha-explorer-heading"
    >
      <div className="container">
        <div className="section-intro">
          <div>
            <span className="kicker">{SITE_CONTENT.granthas.eyebrow}</span>
            <h2 id="grantha-explorer-heading" className="section-heading">
              {SITE_CONTENT.granthas.heading}
            </h2>
          </div>
          <p className="section-lead">{SITE_CONTENT.granthas.subtitle}</p>
        </div>

        <div className="reader-controls">
          <div className="reader-tabs" role="group" aria-label="Filter collections">
            {SCOPE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeScope(opt.id)}
                aria-pressed={activeScope === opt.id}
                className={`reader-tab ${activeScope === opt.id ? 'is-active' : ''}`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="reader-search">
            <Search size={15} strokeWidth={1.8} aria-hidden="true" className="reader-search__icon" />
            <label htmlFor="grantha-search" className="sr-only">
              Search granthas, saints, or ragas
            </label>
            <input
              id="grantha-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter works, saints, ragas…"
              className="reader-search__input"
            />
          </div>
        </div>

        <div className="reader-layout">
          <div className="index-column" role="listbox" aria-label="Sacred texts">
            {filteredEntries.length === 0 ? (
              <div className="empty-box">
                <p>No works matched &ldquo;{query}&rdquo;.</p>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() => {
                    setQuery('');
                    onChangeScope('all');
                  }}
                >
                  Reset filters
                </button>
              </div>
            ) : (
              filteredEntries.map((item, idx) => {
                const isSelected = item.id === activeEntry.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onPointerDown={triggerM3Ripple}
                    onClick={() => handleSelectRow(item.id, idx)}
                    className={`index-row ${isSelected ? 'is-active' : ''}`}
                  >
                    <div className="index-row__top">
                      <span className="index-row__hi font-sacred" lang="hi">
                        {item.hindiTitle}
                      </span>
                      <span className="index-row__count">{item.countLabel}</span>
                    </div>
                    <div className="index-row__main">
                      <div>
                        <div className="index-row__title">{item.title}</div>
                        <div className="index-row__author">{item.author}</div>
                      </div>
                      <ChevronRight size={15} strokeWidth={1.8} className="index-row__chevron" aria-hidden="true" />
                    </div>
                  </button>
                );
              })
            )}
          </div>

          <article className="folio-sheet" aria-live="polite">
            <div className="folio-sheet__head">
              <MotionStage stageKey={activeEntry.id} direction={entryDir} className="folio-sheet__head-stage">
                <div className="folio-sheet__head-inner">
                  <div className="folio-sheet__thumb">
                    <ImageSlot slot={activeEntry.image} variant="neutral" />
                  </div>
                  <div className="folio-sheet__meta">
                    <span className="meta-label">{activeEntry.ragaOrMeter}</span>
                    <h3 className="folio-sheet__hi font-sacred" lang="hi">
                      {activeEntry.hindiTitle}
                    </h3>
                    <p className="folio-sheet__author">
                      {activeEntry.title} · {activeEntry.author}
                    </p>
                  </div>
                </div>
              </MotionStage>

              <div className="folio-sheet__tools m3-tool-group" role="group" aria-label="Verse reading controls">
                <button
                  type="button"
                  className="tool-chip m3-tool-btn m3-tool-btn--scale"
                  onPointerDown={triggerM3Ripple}
                  onClick={() => setVerseScale((prev) => (prev === 'md' ? 'lg' : 'md'))}
                  aria-pressed={verseScale === 'lg'}
                  aria-label="Toggle Devanagari verse text size"
                >
                  <MotionRoll valueKey={verseScale} direction={verseScale === 'lg' ? 1 : -1}>
                    <span>{verseScale === 'lg' ? 'A-' : 'A+'}</span>
                  </MotionRoll>
                </button>
                <button
                  type="button"
                  className={`tool-chip m3-tool-btn m3-tool-btn--copy${copiedId === activeEntry.id ? ' is-copied' : ''}`}
                  onPointerDown={triggerM3Ripple}
                  onClick={() => handleCopyVerse(activeEntry)}
                >
                  <MotionRoll valueKey={copiedId === activeEntry.id ? `ok-${activeEntry.id}` : 'copy'} direction={1}>
                    <span className="m3-inline-label">
                      {copiedId === activeEntry.id ? (
                        <>
                          <Check size={14} strokeWidth={2.2} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} strokeWidth={1.9} aria-hidden="true" />
                          <span>Copy Shloka</span>
                        </>
                      )}
                    </span>
                  </MotionRoll>
                </button>
              </div>
            </div>

            <MotionStage stageKey={activeEntry.id} direction={entryDir} className="folio-sheet__body-stage">
              <div className="folio-sheet__body-inner">
                <blockquote
                  className={`folio-sheet__verse font-sacred ${
                    verseScale === 'lg' ? 'folio-sheet__verse--lg' : ''
                  }`}
                  lang="hi"
                >
                  {activeEntry.sampleVerse}
                </blockquote>

                <div className="folio-sheet__purport">
                  <span className="kicker">Bhavarth / Essence</span>
                  <p>{activeEntry.purport}</p>
                </div>
              </div>
            </MotionStage>

            <div className="folio-sheet__foot">
              <a
                href={activeEntry.pathUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--solid"
                onPointerDown={triggerM3Ripple}
              >
                <span>Read Complete Work on Path</span>
                <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
