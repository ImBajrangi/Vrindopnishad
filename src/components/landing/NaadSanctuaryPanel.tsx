import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bell,
  Check,
  Copy,
  Maximize2,
  Minimize2,
  Music,
  Pause,
  Play,
  Radio,
  Search,
} from 'lucide-react';
import { ROOT_PITCH_HZ, type RootPitchKey, naadAudioEngine } from '@/lib/naadAudioEngine';
import type { NaadPlayerState } from '@/lib/useNaadPlayer';
import { formatTimeClock } from '@/lib/youtubeBridge';

interface NaadSanctuaryPanelProps {
  naad: NaadPlayerState;
}

type CatalogScope = 'featured' | 'playable' | 'lyrics';

const PITCH_KEYS: RootPitchKey[] = ['C#', 'D', 'E', 'G#'];
const SWARA_NAMES = ['Sa', 'Re', 'Ga', 'Ma', 'Pa', 'Dha', 'Ni', "Sa'"];

function formatViews(views: number): string {
  if (views >= 1_000_000) return `${(views / 1_000_000).toFixed(1)}M`;
  if (views >= 1_000) return `${Math.round(views / 1_000)}K`;
  return String(views);
}

export const NaadSanctuaryPanel: React.FC<NaadSanctuaryPanelProps> = ({ naad }) => {
  const {
    catalog,
    catalogLoaded,
    catalogLoading,
    activeTrack,
    playbackMode,
    isPlaying,
    isLoadingStream,
    noticeText,
    currentTime,
    duration,
    activeLineIdx,
    tanpuraOn,
    pitchKey,
    tanpuraVolume,
    stageContainerRef,
    playTrack,
    togglePlayPause,
    seekToTime,
    selectLine,
    toggleTanpura,
    setPitchKey,
    setTanpuraVolume,
    ringBell,
    loadFullCatalog,
  } = naad;

  const [scope, setScope] = useState<CatalogScope>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [lyricScale, setLyricScale] = useState<'md' | 'lg'>('md');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedStage, setExpandedStage] = useState(false);

  const handleScopeSwitch = async (next: CatalogScope) => {
    setScope(next);
    if (next !== 'featured' && !catalogLoaded) {
      await loadFullCatalog();
    }
  };

  const handlePlayActive = async () => {
    await togglePlayPause();
  };

  const handleCopyLyrics = async () => {
    const body =
      activeTrack.lines.length > 0
        ? activeTrack.lines.join('\n')
        : activeTrack.fullTitle;
    const text = `${activeTrack.title}\n\n${body}\n\n— ${activeTrack.author} (${activeTrack.raga}) · https://www.youtube.com/watch?v=${activeTrack.id}`;
    try {
      await navigator.clipboard?.writeText(text);
      setCopiedId(activeTrack.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === activeTrack.id ? null : prev));
      }, 2200);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  const filteredTracks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let pool = catalog;
    if (scope === 'featured') {
      pool = catalog.filter((t) => t.embeddable !== false).slice(0, 8);
    } else if (scope === 'playable') {
      pool = catalog.filter((t) => t.embeddable !== false);
    } else if (scope === 'lyrics') {
      pool = catalog.filter((t) => t.lines.length > 0);
    }
    if (!q) return pool.slice(0, scope === 'featured' ? 8 : 75);
    return catalog
      .filter((t) => {
        if (scope === 'playable' && t.embeddable === false) return false;
        if (scope === 'lyrics' && t.lines.length === 0) return false;
        return (
          t.title.toLowerCase().includes(q) ||
          t.fullTitle.toLowerCase().includes(q) ||
          t.raga.toLowerCase().includes(q) ||
          t.author.toLowerCase().includes(q) ||
          t.prahar.toLowerCase().includes(q)
        );
      })
      .slice(0, 75);
  }, [catalog, scope, searchQuery]);

  const progressPct = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  return (
    <div id="naad-sanctuary" className="naad-studio" aria-labelledby="naad-studio-heading">
      <div className="naad-studio__head">
        <div>
          <span className="kicker">NAAD SANCTUARY · VRINDOPNISHAD AUDIO &amp; RAGA</span>
          <h3 id="naad-studio-heading" className="naad-studio__title font-sacred" lang="hi">
            {activeTrack.title}
          </h3>
          <p className="naad-studio__sub">
            {activeTrack.author} · {activeTrack.grantha} · <strong>{activeTrack.raga}</strong>
          </p>
        </div>

        <div className="naad-studio__head-actions">
          <button
            type="button"
            className="btn btn--solid btn--sm"
            disabled={isLoadingStream}
            aria-busy={isLoadingStream}
            onClick={() => void handlePlayActive()}
          >
            {isLoadingStream ? (
              <span className="btn-spinner" aria-hidden="true" />
            ) : isPlaying ? (
              <Pause size={15} strokeWidth={2.1} aria-hidden="true" />
            ) : (
              <Play size={15} strokeWidth={2.1} aria-hidden="true" />
            )}
            <span>{isPlaying ? 'Pause Sanctuary' : 'Play Raga & Lyrics'}</span>
          </button>

          <a
            href={`https://www.youtube.com/watch?v=${activeTrack.id}`}
            target="_blank"
            rel="noreferrer"
            className="btn btn--outline btn--sm"
          >
            <span>Listen on YouTube</span>
            <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className={`naad-grid ${expandedStage ? 'naad-grid--expanded' : ''}`}>
        {/* Left column: distraction-free obsidian visual stage + real Web Audio Tanpura deck */}
        <div className="naad-console">
          <div className={`naad-stage ${playbackMode === 'youtube' ? 'is-live' : ''}`}>
            <div ref={stageContainerRef} className="naad-stage__host" />
            {playbackMode !== 'youtube' && (
              <div className="naad-stage__cover">
                <p className="naad-stage__eyebrow">
                  {playbackMode === 'guided'
                    ? `GUIDED ${activeTrack.raga.toUpperCase()} · LIVE`
                    : `${activeTrack.prahar.toUpperCase()} PRAHAR · ${activeTrack.raga.toUpperCase()}`}
                </p>
                <p className="naad-stage__cover-title font-sacred" lang="hi">
                  {playbackMode === 'guided' && activeLineIdx >= 0 && activeTrack.lines[activeLineIdx]
                    ? activeTrack.lines[activeLineIdx]
                    : activeTrack.title}
                </p>
                <p className="naad-stage__cover-meta">
                  {activeTrack.author} · {formatViews(activeTrack.views)} views ·{' '}
                  {formatTimeClock(activeTrack.durationSec)}
                </p>
                <div className="naad-stage__cover-actions">
                  <button
                    type="button"
                    className="btn btn--solid btn--sm"
                    disabled={isLoadingStream}
                    aria-busy={isLoadingStream}
                    onClick={() => void handlePlayActive()}
                  >
                    {isLoadingStream ? (
                      <span className="btn-spinner" aria-hidden="true" />
                    ) : isPlaying ? (
                      <Pause size={14} strokeWidth={2.1} aria-hidden="true" />
                    ) : (
                      <Play size={14} strokeWidth={2.1} aria-hidden="true" />
                    )}
                    <span>
                      {isPlaying
                        ? 'Pause'
                        : playbackMode === 'guided'
                          ? 'Resume Raga Guide'
                          : 'Start Raga Sanctuary'}
                    </span>
                  </button>
                </div>
              </div>
            )}

            <button
              type="button"
              className="naad-stage__expand"
              onClick={() => setExpandedStage((prev) => !prev)}
              aria-label={expandedStage ? 'Compact stage width' : 'Expand stage width'}
              title={expandedStage ? 'Compact stage' : 'Expand stage'}
            >
              {expandedStage ? (
                <Minimize2 size={14} strokeWidth={1.9} aria-hidden="true" />
              ) : (
                <Maximize2 size={14} strokeWidth={1.9} aria-hidden="true" />
              )}
            </button>
          </div>

          {noticeText && (
            <p className="naad-error" role="status">
              {noticeText}
            </p>
          )}

          {/* Acoustic Web Audio Tanpura & Ghanta Console */}
          <div className="naad-acoustic">
            <div className="naad-acoustic__row">
              <button
                type="button"
                className={`tool-chip ${tanpuraOn ? 'is-active' : ''}`}
                onClick={toggleTanpura}
                aria-pressed={tanpuraOn}
              >
                <Radio size={14} strokeWidth={1.9} aria-hidden="true" />
                <span>{tanpuraOn ? 'Tanpura On' : 'Tanpura Drone'}</span>
              </button>

              <button type="button" className="tool-chip" onClick={ringBell}>
                <Bell size={14} strokeWidth={1.9} aria-hidden="true" />
                <span>Ghanta Chime</span>
              </button>
            </div>

            <div className="naad-acoustic__pitch-row">
              <span className="meta-label">Tonic Sa</span>
              <div className="naad-pitch-group" role="group" aria-label="Select Tanpura root pitch">
                {PITCH_KEYS.map((pk) => (
                  <button
                    key={pk}
                    type="button"
                    className={`naad-pitch-btn ${pitchKey === pk ? 'is-active' : ''}`}
                    aria-pressed={pitchKey === pk}
                    title={ROOT_PITCH_HZ[pk].label}
                    onClick={() => setPitchKey(pk)}
                  >
                    {pk}
                  </button>
                ))}
              </div>

              <label className="naad-volume-label">
                <span className="sr-only">Tanpura volume</span>
                <input
                  type="range"
                  min={0.04}
                  max={0.7}
                  step={0.02}
                  value={tanpuraVolume}
                  onChange={(e) => setTanpuraVolume(parseFloat(e.target.value))}
                  className="naad-volume-slider"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Right column: Synced Interactive Devanagari Lyrics */}
        <div className="naad-lyrics-panel">
          <div className="naad-lyrics-head">
            <div className="naad-lyrics-head__meta">
              <span className="kicker">SYNCED PADAVALI · TAP LINE TO SOUND {activeTrack.raga.toUpperCase()}</span>
              <span className="naad-clock">
                {formatTimeClock(currentTime)} / {formatTimeClock(duration)}
              </span>
            </div>

            <div className="folio-sheet__tools">
              <button
                type="button"
                className="tool-chip"
                onClick={() => setLyricScale((prev) => (prev === 'md' ? 'lg' : 'md'))}
                aria-pressed={lyricScale === 'lg'}
                aria-label="Toggle kirtan lyrics size"
              >
                {lyricScale === 'lg' ? 'A-' : 'A+'}
              </button>
              <button type="button" className="tool-chip" onClick={handleCopyLyrics}>
                {copiedId === activeTrack.id ? (
                  <>
                    <Check size={13} strokeWidth={2.2} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} strokeWidth={1.9} aria-hidden="true" />
                    <span>Copy Pad</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div
            className="naad-scrub"
            role="slider"
            tabIndex={0}
            aria-label="Seek kirtan timeline"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(currentTime)}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              if (rect.width > 0 && duration > 0) {
                seekToTime(((e.clientX - rect.left) / rect.width) * duration);
              }
            }}
          >
            <div className="naad-scrub__fill" style={{ width: `${progressPct}%` }} />
          </div>

          {activeTrack.lines.length > 0 ? (
            <div
              className={`naad-lines ${lyricScale === 'lg' ? 'naad-lines--lg' : ''}`}
              role="list"
              aria-label="Synchronized kirtan verses"
            >
              {activeTrack.lines.map((line, idx) => {
                const isActive = idx === activeLineIdx;
                return (
                  <button
                    key={`${activeTrack.id}-l-${idx}`}
                    type="button"
                    role="listitem"
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => selectLine(idx)}
                    className={`naad-line ${isActive ? 'is-active' : ''}`}
                  >
                    <span className="naad-line__num">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="naad-line__text font-sacred" lang="hi">
                      {line}
                    </span>
                    <span className="naad-line__note" aria-hidden="true">
                      <Music size={12} strokeWidth={1.9} />
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="naad-no-lyrics">
              <p>
                Sacred Satsang recording in the Naad archive. Switch to any of the{' '}
                <strong>131 lyric-verified recordings</strong> below for synced couplets, or pluck the{' '}
                <strong>{activeTrack.raga}</strong> swaras directly:
              </p>
              <div className="naad-swara-pad" role="group" aria-label="Interactive Raga swara notes">
                {SWARA_NAMES.map((sw, idx) => (
                  <button
                    key={sw}
                    type="button"
                    className="naad-swara-key"
                    onClick={() => naadAudioEngine.playSwaraNote(activeTrack.raga, pitchKey, idx)}
                  >
                    {sw}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTrack.purport && (
            <div className="naad-purport">
              <span className="kicker">Bhavarth / Meditation</span>
              <p>{activeTrack.purport}</p>
            </div>
          )}
        </div>
      </div>

      {/* Cached 277-track Sacred Kirtan Browser */}
      <div className="naad-catalog">
        <div className="naad-catalog__bar">
          <div className="reader-tabs" role="group" aria-label="Filter sacred kirtan collection">
            <button
              type="button"
              className={`reader-tab ${scope === 'featured' ? 'is-active' : ''}`}
              onClick={() => void handleScopeSwitch('featured')}
            >
              8 Prahar Ready
            </button>
            <button
              type="button"
              className={`reader-tab ${scope === 'playable' ? 'is-active' : ''}`}
              disabled={catalogLoading && scope === 'playable'}
              aria-busy={catalogLoading && scope === 'playable'}
              onClick={() => void handleScopeSwitch('playable')}
            >
              {catalogLoading && scope === 'playable' && (
                <span className="btn-spinner btn-spinner--dark" aria-hidden="true" />
              )}
              <span>Verified Playable Videos (74)</span>
            </button>
            <button
              type="button"
              className={`reader-tab ${scope === 'lyrics' ? 'is-active' : ''}`}
              disabled={catalogLoading && scope === 'lyrics'}
              aria-busy={catalogLoading && scope === 'lyrics'}
              onClick={() => void handleScopeSwitch('lyrics')}
            >
              {catalogLoading && scope === 'lyrics' && (
                <span className="btn-spinner btn-spinner--dark" aria-hidden="true" />
              )}
              <span>With Verified Lyrics (90)</span>
            </button>
          </div>

          <div className="reader-search">
            <Search size={14} strokeWidth={1.8} aria-hidden="true" className="reader-search__icon" />
            <label htmlFor="naad-catalog-search" className="sr-only">
              Search verified sacred kirtans by title, saint, or raga
            </label>
            <input
              id="naad-catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (!catalogLoaded && e.target.value.trim().length > 0) {
                  void loadFullCatalog();
                }
              }}
              placeholder="Search verified kirtans, saints, ragas…"
              className="reader-search__input"
            />
          </div>
        </div>

        <div className="naad-track-list" role="listbox" aria-label="Sacred kirtan recordings">
          {filteredTracks.length === 0 ? (
            <div className="empty-box">
              <p>No kirtans matched &ldquo;{searchQuery}&rdquo;.</p>
            </div>
          ) : (
            filteredTracks.map((trk) => {
              const selected = trk.id === activeTrack.id;
              return (
                <button
                  key={trk.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    void playTrack(trk, { chime: false, startTanpura: tanpuraOn });
                  }}
                  className={`naad-track-row ${selected ? 'is-active' : ''}`}
                >
                  <div className="naad-track-row__main">
                    <span className="naad-track-row__title font-sacred" lang="hi">
                      {trk.title}
                    </span>
                    <span className="naad-track-row__meta">
                      {trk.raga} · {trk.prahar} · {formatViews(trk.views)} views ·{' '}
                      {formatTimeClock(trk.durationSec)}
                      {trk.lines.length > 0 ? ` · ${trk.lines.length} Lines` : ''}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
