import { SITE_CONTENT } from '@/data/landingContent';

export interface IstClockSnapshot {
  watchIdx: number;
  timeFormatted: string;
  progressPct: number;
}

/**
 * Computes the active Vrindavan Ashtayama prahar watch, formatted IST clock, and watch progress.
 */
export function getIstClockSnapshot(): IstClockSnapshot {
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
      : istHour >= w.startHour && istHour < w.endHour,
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
