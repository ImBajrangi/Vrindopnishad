export interface CachedLandingState {
  activeGranthaId: string;
  activeScope: 'all' | 'padavali' | 'mahagranth' | 'stotra';
  subscribedEmail: string | null;
}

const STORAGE_KEY = 'vrindopnishad_landing_v2';

const DEFAULT_STATE: CachedLandingState = {
  activeGranthaId: 'hit-chaurasi',
  activeScope: 'all',
  subscribedEmail: null,
};

export function readLandingCache(): CachedLandingState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<CachedLandingState>;
    return {
      activeGranthaId: parsed.activeGranthaId ?? DEFAULT_STATE.activeGranthaId,
      activeScope: parsed.activeScope ?? DEFAULT_STATE.activeScope,
      subscribedEmail: parsed.subscribedEmail ?? null,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function writeLandingCache(patch: Partial<CachedLandingState>): CachedLandingState {
  const current = readLandingCache();
  const next: CachedLandingState = {
    ...current,
    ...patch,
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota or private-mode errors cleanly
    }
  }
  return next;
}
