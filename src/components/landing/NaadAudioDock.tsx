import React from 'react';
import { Bell, Pause, Play, Radio, X } from 'lucide-react';
import type { NaadPlayerState } from '@/lib/useNaadPlayer';
import { formatTimeClock } from '@/lib/youtubeBridge';

interface NaadAudioDockProps {
  naad: NaadPlayerState;
}

export const NaadAudioDock: React.FC<NaadAudioDockProps> = ({ naad }) => {
  if (!naad.dockVisible) return null;

  const {
    activeTrack,
    isPlaying,
    isLoadingStream,
    currentTime,
    duration,
    activeLineIdx,
    tanpuraOn,
    pitchKey,
    togglePlayPause,
    seekToTime,
    toggleTanpura,
    ringBell,
    dismissDock,
  } = naad;

  const progressPct = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;
  const activeLyric =
    activeLineIdx >= 0 && activeTrack.lines[activeLineIdx]
      ? activeTrack.lines[activeLineIdx]
      : `${activeTrack.raga} · ${activeTrack.author}`;

  const handleBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || duration <= 0) return;
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    seekToTime(ratio * duration);
  };

  return (
    <aside className="naad-dock" aria-label="Vrindopnishad Audio Sanctuary Player">
      <div
        className="naad-dock__progress-track"
        role="slider"
        tabIndex={0}
        aria-label="Kirtan playback position"
        aria-valuemin={0}
        aria-valuemax={Math.round(duration)}
        aria-valuenow={Math.round(currentTime)}
        onClick={handleBarClick}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') seekToTime(currentTime + 10);
          if (e.key === 'ArrowLeft') seekToTime(currentTime - 10);
        }}
      >
        <div className="naad-dock__progress-fill" style={{ width: `${progressPct}%` }} />
      </div>

      <div className="naad-dock__inner">
        <div className="naad-dock__info">
          <div className="naad-dock__title-row">
            <span className="naad-dock__title font-sacred" lang="hi">
              {activeTrack.title}
            </span>
            <span className="naad-dock__raga">{activeTrack.raga}</span>
          </div>
          <p className="naad-dock__lyric font-sacred" lang="hi">
            {activeLyric}
          </p>
        </div>

        <div className="naad-dock__actions">
          <span className="naad-dock__time">
            {formatTimeClock(currentTime)} / {formatTimeClock(duration)}
          </span>

          <button
            type="button"
            className="naad-dock__btn naad-dock__btn--primary"
            onClick={() => void togglePlayPause()}
            disabled={isLoadingStream}
            aria-busy={isLoadingStream}
            aria-label={isPlaying ? 'Pause Kirtan' : 'Play Kirtan'}
          >
            {isLoadingStream ? (
              <span className="btn-spinner" aria-hidden="true" />
            ) : isPlaying ? (
              <Pause size={15} strokeWidth={2.1} aria-hidden="true" />
            ) : (
              <Play size={15} strokeWidth={2.1} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className={`naad-dock__btn ${tanpuraOn ? 'is-active' : ''}`}
            onClick={toggleTanpura}
            aria-pressed={tanpuraOn}
            title={`Toggle ${pitchKey} Tanpura Drone`}
          >
            <Radio size={14} strokeWidth={1.9} aria-hidden="true" />
            <span className="naad-dock__label">{tanpuraOn ? `Tanpura (${pitchKey})` : 'Tanpura'}</span>
          </button>

          <button
            type="button"
            className="naad-dock__btn"
            onClick={ringBell}
            aria-label="Sound temple bell"
            title="Sound Vrindavan Ghanta"
          >
            <Bell size={14} strokeWidth={1.9} aria-hidden="true" />
          </button>

          <a href="#naad-sanctuary" className="naad-dock__link">
            Lyrics
          </a>

          <button
            type="button"
            className="naad-dock__btn naad-dock__btn--close"
            onClick={dismissDock}
            aria-label="Close audio sanctuary player"
          >
            <X size={15} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
};
