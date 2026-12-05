import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { SITE_CONTENT } from '@/data/landingContent';
import { ImageSlot } from './ImageSlot';
import { MotionRoll, MotionStage, triggerM3Ripple } from './MotionPrimitives';

interface IstClockSnapshot {
  watchIdx: number;
  timeFormatted: string;
  progressPct: number;
}

function getIstClockSnapshot(): IstClockSnapshot {
  const now = new Date();
  const istMinutes = (now.getUTCHours() * 60 + now.getUTCMinutes() + 330) % 1440;
  const istHour = istMinutes / 60;
  const hh24 = Math.floor(istMinutes / 60);
  const mm = istMinutes % 60;
  const period = hh24 >= 12 ? 'PM' : 'AM';
  const hh12 = hh24 % 12 === 0 ? 12 : hh24 % 12;
  const timeFormatted = `${String(hh12).padStart(2, '0')}:${String(mm).padStart(2, '0')} ${period} IST`;

  const watches = SITE_CONTENT.ashtayama.watches;
  let watchIdx = watches.findIndex((w) =>
    w.id === 'shayana'
      ? istHour >= 20 || istHour < 4
      : istHour >= w.startHour && istHour < w.endHour
  );

  // Mid-day temple Vishram repose (13:00–15:30 IST) maps under Rajbhog seva
  if (watchIdx < 0 && istHour >= 13 && istHour < 15.5) {
    watchIdx = watches.findIndex((w) => w.id === 'rajbhog');
  }
  if (watchIdx < 0) watchIdx = 0;

  const current = watches[watchIdx];
  let elapsed = 0;
  let duration = 2;
  if (current.id === 'shayana') {
    duration = 8;
    elapsed = istHour >= 20 ? istHour - 20 : istHour + 4;
  } else if (current.id === 'rajbhog') {
    duration = 5;
    elapsed = Math.min(5, Math.max(0, istHour - 10.5));
  } else {
    duration = Math.max(1, current.endHour - current.startHour);
    elapsed = Math.max(0, istHour - current.startHour);
  }
  const progressPct = Math.min(100, Math.max(4, Math.round((elapsed / duration) * 100)));

  return { watchIdx, timeFormatted, progressPct };
}

export const AshtayamaSection: React.FC = () => {
  const watches = SITE_CONTENT.ashtayama.watches;
  const [clock, setClock] = useState<IstClockSnapshot>(() => getIstClockSnapshot());
  const [selectedIdx, setSelectedIdx] = useState<number>(() => getIstClockSnapshot().watchIdx);
  const [watchDir, setWatchDir] = useState<1 | -1>(1);

  useEffect(() => {
    const sync = () => setClock(getIstClockSnapshot());
    sync();
    const timer = window.setInterval(sync, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const activeWatch = watches[selectedIdx] ?? watches[0];
  const liveWatch = watches[clock.watchIdx] ?? watches[0];

  const selectWatchIdx = (nextIdx: number, explicitDir?: 1 | -1) => {
    if (nextIdx === selectedIdx) return;
    setWatchDir(explicitDir ?? (nextIdx > selectedIdx ? 1 : -1));
    setSelectedIdx(nextIdx);
  };

  const stepWatch = (delta: number) => {
    const nextIdx = (selectedIdx + delta + watches.length) % watches.length;
    selectWatchIdx(nextIdx, delta >= 0 ? 1 : -1);
  };

  return (
    <section id="ashtayama" className="band band--stone" aria-labelledby="ashtayama-heading">
      <div className="container">
        <div className="section-intro">
          <div>
            <span className="kicker">{SITE_CONTENT.ashtayama.eyebrow}</span>
            <h2 id="ashtayama-heading" className="section-heading">
              {SITE_CONTENT.ashtayama.heading}
            </h2>
          </div>
          <p className="section-lead">{SITE_CONTENT.ashtayama.subtitle}</p>
        </div>

        <div className="clock-bar">
          <div className="clock-bar__meta">
            <Clock size={14} strokeWidth={2} aria-hidden="true" />
            <span>Vrindavan · {clock.timeFormatted}</span>
            <span className="clock-bar__sep" aria-hidden="true">·</span>
            <span>Active: {liveWatch.name} ({clock.progressPct}%)</span>
          </div>

          <div
            className="ratio-bar"
            role="group"
            aria-label="24-hour Ashtayama prahar ratio bar"
          >
            {watches.map((watch, idx) => {
              const durationHours =
                watch.id === 'shayana'
                  ? 8
                  : watch.id === 'rajbhog'
                    ? 5
                    : Math.max(1, watch.endHour - watch.startHour);
              const isSelected = idx === selectedIdx;
              const isLive = idx === clock.watchIdx;
              return (
                <button
                  key={watch.id}
                  type="button"
                  title={`${watch.name} · ${watch.timeRange}`}
                  aria-label={`${watch.name} (${watch.timeRange})`}
                  onClick={() => selectWatchIdx(idx)}
                  className={`ratio-bar__seg ${isLive ? 'is-live' : ''} ${isSelected ? 'is-selected' : ''
                    }`.trim()}
                  style={{ flexGrow: durationHours }}
                >
                  {isLive && (
                    <span
                      className="ratio-bar__fill"
                      style={{ width: `${clock.progressPct}%` }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean editorial horizontal timetable strip */}
        <div className="timetable-strip" role="tablist" aria-label="Eight daily Braj watches">
          {watches.map((watch, idx) => {
            const isSelected = idx === selectedIdx;
            const startLabel = watch.timeRange.split('–')[0].trim();
            return (
              <button
                key={watch.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedIdx(idx)}
                className={`timetable-tab ${isSelected ? 'is-active' : ''}`}
              >
                <span className="timetable-tab__top">
                  <span className="timetable-tab__num">0{idx + 1}</span>
                  <span className="timetable-tab__name">{watch.name}</span>
                </span>
                <span className="timetable-tab__time">{startLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Clean White Museum Folio Card */}
        <article className="watch-folio" aria-live="polite">
          <div className="watch-folio__grid">
            <MotionStage
              stageKey={activeWatch.id}
              direction={watchDir}
              disableHeightMorph
              className="watch-folio__media-stage"
            >
              <div className="watch-folio__media">
                <ImageSlot slot={activeWatch.image} variant="neutral" />
              </div>
            </MotionStage>

            <div className="watch-folio__body">
              <MotionStage
                stageKey={activeWatch.id}
                direction={watchDir}
                className="watch-folio__copy-stage"
              >
                <div className="watch-folio__copy">
                  <div>
                    <span className="meta-label">{activeWatch.timeRange}</span>
                    <p className="watch-folio__hi font-sacred" lang="hi">
                      {activeWatch.hindiName}
                    </p>
                    <h3 className="watch-folio__title">{activeWatch.name} Prahar Seva</h3>
                    <p className="watch-folio__mood">{activeWatch.mood}</p>
                  </div>

                  <dl className="watch-folio__kv">
                    <div className="kv-item">
                      <dt className="kv-item__k">Prescribed Raga</dt>
                      <dd className="kv-item__v">{activeWatch.raga}</dd>
                    </div>
                    <div className="kv-item">
                      <dt className="kv-item__k">Featured Reading</dt>
                      <dd className="kv-item__v">{activeWatch.featuredPada}</dd>
                    </div>
                  </dl>
                </div>
              </MotionStage>

              <div className="watch-folio__actions">
                <div className="watch-folio__cta-row">
                  <a
                    href={SITE_CONTENT.brand.pathUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--solid"
                    onPointerDown={triggerM3Ripple}
                  >
                    <MotionRoll valueKey={activeWatch.id} direction={watchDir}>
                      <span>Read {activeWatch.name} Seva</span>
                    </MotionRoll>
                    <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
                  </a>
                </div>

                <div className="plate-arrows m3-tool-group" role="group" aria-label="Step prahar watches">
                  <button
                    type="button"
                    className="icon-btn m3-group-btn"
                    onPointerDown={triggerM3Ripple}
                    onClick={() => stepWatch(-1)}
                    aria-label="Previous prahar watch"
                  >
                    <ChevronLeft size={17} strokeWidth={1.9} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="icon-btn m3-group-btn"
                    onPointerDown={triggerM3Ripple}
                    onClick={() => stepWatch(1)}
                    aria-label="Next prahar watch"
                  >
                    <ChevronRight size={17} strokeWidth={1.9} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
