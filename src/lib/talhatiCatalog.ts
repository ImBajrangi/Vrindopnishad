import { NAAD_FEATURED_TRACKS, type PraharKey, type TalhatiTrack } from '@/data/naadFeatured';

const CACHE_KEY = 'vrindopnishad_naad_catalog_v2';
const CACHE_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

let memoryCache: TalhatiTrack[] | null = null;
let inflightPromise: Promise<TalhatiTrack[]> | null = null;

export function getFeaturedTracks(): TalhatiTrack[] {
  return NAAD_FEATURED_TRACKS;
}

export function findTrackForPrahar(tracks: TalhatiTrack[], prahar: string): TalhatiTrack {
  const key = prahar as PraharKey;
  return (
    tracks.find((t) => t.prahar === key && t.embeddable !== false && !t.embedDisabled && t.lines.length > 0) ??
    tracks.find((t) => t.prahar === key && t.embeddable !== false && !t.embedDisabled) ??
    NAAD_FEATURED_TRACKS.find((t) => t.prahar === key) ??
    tracks[0] ??
    NAAD_FEATURED_TRACKS[0]
  );
}

export async function loadTalhatiCatalog(): Promise<TalhatiTrack[]> {
  if (memoryCache) return memoryCache;

  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { savedAt: number; data: TalhatiTrack[] };
        if (parsed.data?.length && Date.now() - parsed.savedAt < CACHE_TTL_MS) {
          memoryCache = parsed.data;
          return memoryCache;
        }
      }
    } catch {
      // Ignore storage parsing / private mode failure
    }
  }

  if (inflightPromise) return inflightPromise;

  inflightPromise = fetch('/data/talhati-kirtans.json')
    .then(async (res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as TalhatiTrack[];
      memoryCache = json;
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data: json }));
        } catch {
          // Ignore quota exceeded
        }
      }
      return json;
    })
    .catch(() => NAAD_FEATURED_TRACKS)
    .finally(() => {
      inflightPromise = null;
    });

  return inflightPromise;
}
