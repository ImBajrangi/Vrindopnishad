import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { NAAD_FEATURED_TRACKS, type TalhatiTrack } from '@/data/naadFeatured';
import { naadAudioEngine, type RootPitchKey } from '@/lib/naadAudioEngine';
import { findTrackForPrahar, loadTalhatiCatalog } from '@/lib/talhatiCatalog';
import { loadYouTubeIframeAPI, type YTPlayerInstance } from '@/lib/youtubeBridge';

export type PlaybackMode = 'idle' | 'stream' | 'youtube' | 'guided';

export interface NaadPlayerState {
  catalog: TalhatiTrack[];
  catalogLoaded: boolean;
  catalogLoading: boolean;
  activeTrack: TalhatiTrack;
  playbackMode: PlaybackMode;
  isPlaying: boolean;
  isLoadingStream: boolean;
  noticeText: string | null;
  currentTime: number;
  duration: number;
  activeLineIdx: number;
  tanpuraOn: boolean;
  pitchKey: RootPitchKey;
  tanpuraVolume: number;
  dockVisible: boolean;
  stageContainerRef: React.RefObject<HTMLDivElement>;
  playTrack: (track: TalhatiTrack, options?: { chime?: boolean; startTanpura?: boolean }) => Promise<void>;
  playPrahar: (praharId: string, overrideRaga?: string) => Promise<void>;
  togglePlayPause: () => Promise<void>;
  seekToTime: (seconds: number) => void;
  selectLine: (lineIdx: number) => void;
  toggleTanpura: () => void;
  setPitchKey: (key: RootPitchKey) => void;
  setTanpuraVolume: (vol: number) => void;
  ringBell: () => void;
  loadFullCatalog: () => Promise<TalhatiTrack[]>;
  dismissDock: () => void;
}

const MELODIC_MOTIF = [0, 2, 4, 2, 5, 4, 3, 1, 0, 4, 6, 7, 5, 4, 2, 0];

export function useNaadPlayer(): NaadPlayerState {
  const [catalog, setCatalog] = useState<TalhatiTrack[]>(NAAD_FEATURED_TRACKS);
  const [catalogLoaded, setCatalogLoaded] = useState(false);
  const [catalogLoading, setCatalogLoading] = useState(false);

  const [activeTrack, setActiveTrack] = useState<TalhatiTrack>(NAAD_FEATURED_TRACKS[0]);
  const [playbackMode, setPlaybackMode] = useState<PlaybackMode>('idle');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingStream, setIsLoadingStream] = useState(false);
  const [noticeText, setNoticeText] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(NAAD_FEATURED_TRACKS[0].durationSec || 480);
  const [manualLineIdx, setManualLineIdx] = useState(0);

  const [tanpuraOn, setTanpuraOn] = useState(false);
  const [pitchKey, setPitchKeyState] = useState<RootPitchKey>('D');
  const [tanpuraVolume, setTanpuraVolumeState] = useState(0.24);
  const [dockVisible, setDockVisible] = useState(false);

  const stageContainerRef = useRef<HTMLDivElement>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const loadedVideoIdRef = useRef<string | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const blockedEmbedIdsRef = useRef<Set<string>>(new Set());
  const motifStepRef = useRef(0);

  useEffect(() => {
    naadAudioEngine.updateTanpuraTuning(activeTrack.raga, pitchKey);
  }, [activeTrack.raga, pitchKey]);

  const teardownYoutube = useCallback(() => {
    try {
      ytPlayerRef.current?.destroy();
    } catch {
      // Already destroyed
    }
    ytPlayerRef.current = null;
    loadedVideoIdRef.current = null;
    if (stageContainerRef.current) {
      stageContainerRef.current.innerHTML = '';
    }
  }, []);

  // Poll playback progress ONLY while playing
  useEffect(() => {
    if (!isPlaying) return;

    if (playbackMode === 'guided') {
      const guidedDur = Math.max(48, (activeTrack.lines.length || 6) * 8);
      setDuration(guidedDur);

      const clockTimer = window.setInterval(() => {
        setCurrentTime((prev) => {
          const next = prev + 0.5;
          return next >= guidedDur ? 0 : next;
        });
      }, 500);

      // Gentle Bansuri Raga phrasing every 2.4s while Guided Padavali is active
      naadAudioEngine.playBansuriNote(
        activeTrack.raga,
        pitchKey,
        MELODIC_MOTIF[motifStepRef.current % MELODIC_MOTIF.length]
      );
      const melodyTimer = window.setInterval(() => {
        motifStepRef.current += 1;
        naadAudioEngine.playBansuriNote(
          activeTrack.raga,
          pitchKey,
          MELODIC_MOTIF[motifStepRef.current % MELODIC_MOTIF.length]
        );
      }, 2400);

      return () => {
        window.clearInterval(clockTimer);
        window.clearInterval(melodyTimer);
      };
    }

    const id = window.setInterval(() => {
      if (playbackMode === 'stream' && audioElRef.current) {
        setCurrentTime(audioElRef.current.currentTime || 0);
        if (audioElRef.current.duration) {
          setDuration(audioElRef.current.duration);
        }
        return;
      }
      const p = ytPlayerRef.current;
      if (!p) return;
      try {
        const t = p.getCurrentTime();
        const d = p.getDuration();
        if (Number.isFinite(t)) setCurrentTime(t);
        if (Number.isFinite(d) && d > 0) setDuration(d);
      } catch {
        // Player initializing
      }
    }, 450);

    return () => window.clearInterval(id);
  }, [isPlaying, playbackMode, activeTrack.lines.length, activeTrack.raga, pitchKey]);

  useEffect(() => {
    return () => {
      naadAudioEngine.stopTanpura();
      teardownYoutube();
      if (audioElRef.current) {
        audioElRef.current.pause();
      }
    };
  }, [teardownYoutube]);

  const loadFullCatalog = useCallback(async () => {
    if (catalogLoaded) return catalog;
    setCatalogLoading(true);
    try {
      const full = await loadTalhatiCatalog();
      setCatalog(full);
      setCatalogLoaded(true);
      return full;
    } finally {
      setCatalogLoading(false);
    }
  }, [catalog, catalogLoaded]);

  const enterGuidedMode = useCallback(
    (track: TalhatiTrack, reason?: string) => {
      teardownYoutube();
      blockedEmbedIdsRef.current.add(track.id);
      const guidedDur = Math.max(48, (track.lines.length || 6) * 8);
      setPlaybackMode('guided');
      setDuration(guidedDur);
      setCurrentTime(0);
      setIsPlaying(true);
      setDockVisible(true);
      setNoticeText(
        reason ||
          'Guided Raga Sanctuary active (external video restricts inline playback — synced acoustic Raga + Padavali playing).'
      );
      const started = naadAudioEngine.startTanpura(track.raga, pitchKey, tanpuraVolume);
      if (started) setTanpuraOn(true);
    },
    [pitchKey, tanpuraVolume, teardownYoutube]
  );

  const startOrCueYoutube = useCallback(
    async (track: TalhatiTrack) => {
      if (track.embedDisabled || track.embeddable === false || blockedEmbedIdsRef.current.has(track.id)) {
        enterGuidedMode(track);
        return;
      }

      const YT = await loadYouTubeIframeAPI();
      const mountEl = stageContainerRef.current;
      if (!mountEl) {
        enterGuidedMode(track);
        return;
      }

      if (ytPlayerRef.current) {
        if (loadedVideoIdRef.current !== track.id) {
          loadedVideoIdRef.current = track.id;
          ytPlayerRef.current.loadVideoById(track.id);
        } else {
          ytPlayerRef.current.playVideo();
        }
        setPlaybackMode('youtube');
        setIsPlaying(true);
        return;
      }

      await new Promise<void>((resolve) => {
        loadedVideoIdRef.current = track.id;
        const hostTarget = document.createElement('div');
        mountEl.innerHTML = '';
        mountEl.appendChild(hostTarget);

        let settled = false;
        const failTimer = window.setTimeout(() => {
          if (!settled) {
            settled = true;
            enterGuidedMode(track);
            resolve();
          }
        }, 7000);

        ytPlayerRef.current = new YT.Player(hostTarget, {
          videoId: track.id,
          host: 'https://www.youtube-nocookie.com',
          playerVars: {
            autoplay: 1,
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            iv_load_policy: 3,
          },
          events: {
            onReady: (e) => {
              if (settled) return;
              settled = true;
              window.clearTimeout(failTimer);
              setPlaybackMode('youtube');
              try {
                e.target.playVideo();
                setIsPlaying(true);
              } catch {
                // Autoplay paused by mobile browser policy until direct user tap inside player
              }
              resolve();
            },
            onStateChange: (e) => {
              if (e.data === YT.PlayerState.PLAYING) {
                setPlaybackMode('youtube');
                setIsPlaying(true);
                setNoticeText(null);
              } else if (e.data === YT.PlayerState.PAUSED) {
                setIsPlaying(false);
              } else if (e.data === YT.PlayerState.ENDED) {
                setIsPlaying(false);
                setCurrentTime(0);
              }
            },
            onError: () => {
              if (!settled) {
                settled = true;
                window.clearTimeout(failTimer);
              }
              enterGuidedMode(track);
              resolve();
            },
          },
        });
      });
    },
    [enterGuidedMode]
  );

  const playTrack = useCallback(
    async (track: TalhatiTrack, options?: { chime?: boolean; startTanpura?: boolean }) => {
      setActiveTrack(track);
      setDuration(track.durationSec || 480);
      setCurrentTime(0);
      setManualLineIdx(0);
      setNoticeText(null);
      setDockVisible(true);

      if (options?.chime) {
        naadAudioEngine.playTempleBell();
      }
      if (options?.startTanpura) {
        const started = naadAudioEngine.startTanpura(track.raga, pitchKey, tanpuraVolume);
        if (started) setTanpuraOn(true);
      }

      if (track.streamUrl) {
        teardownYoutube();
        setIsLoadingStream(true);
        try {
          if (!audioElRef.current) {
            audioElRef.current = new Audio();
            audioElRef.current.addEventListener('ended', () => setIsPlaying(false));
          }
          audioElRef.current.src = track.streamUrl;
          await audioElRef.current.play();
          setPlaybackMode('stream');
          setIsPlaying(true);
        } catch {
          enterGuidedMode(track, 'Audio stream paused — Guided Raga accompaniment active.');
        } finally {
          setIsLoadingStream(false);
        }
        return;
      }

      if (audioElRef.current && !audioElRef.current.paused) {
        audioElRef.current.pause();
      }

      setIsLoadingStream(true);
      try {
        await startOrCueYoutube(track);
      } finally {
        setIsLoadingStream(false);
      }
    },
    [pitchKey, tanpuraVolume, teardownYoutube, enterGuidedMode, startOrCueYoutube]
  );

  const playPrahar = useCallback(
    async (praharId: string, overrideRaga?: string) => {
      const list = catalogLoaded ? catalog : await loadFullCatalog().catch(() => catalog);
      const track = findTrackForPrahar(list, praharId);
      const tunedTrack: TalhatiTrack = overrideRaga
        ? { ...track, raga: overrideRaga }
        : track;
      await playTrack(tunedTrack, { chime: true, startTanpura: true });
    },
    [catalog, catalogLoaded, loadFullCatalog, playTrack]
  );

  const togglePlayPause = useCallback(async () => {
    setDockVisible(true);
    if (playbackMode === 'guided') {
      if (isPlaying) {
        setIsPlaying(false);
      } else {
        const started = naadAudioEngine.startTanpura(activeTrack.raga, pitchKey, tanpuraVolume);
        if (started) setTanpuraOn(true);
        setIsPlaying(true);
      }
      return;
    }

    if (playbackMode === 'stream' && audioElRef.current) {
      if (audioElRef.current.paused) {
        setIsLoadingStream(true);
        try {
          await audioElRef.current.play();
          setIsPlaying(true);
        } finally {
          setIsLoadingStream(false);
        }
      } else {
        audioElRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }

    if (playbackMode === 'youtube' && ytPlayerRef.current) {
      try {
        const state = ytPlayerRef.current.getPlayerState();
        if (state === 1) {
          ytPlayerRef.current.pauseVideo();
          setIsPlaying(false);
        } else {
          ytPlayerRef.current.playVideo();
          setIsPlaying(true);
        }
        return;
      } catch {
        // Fallback below
      }
    }

    await playTrack(activeTrack);
  }, [playbackMode, isPlaying, activeTrack, pitchKey, tanpuraVolume, playTrack]);

  const seekToTime = useCallback(
    (seconds: number) => {
      const clamped = Math.max(0, Math.min(duration || 60, seconds));
      setCurrentTime(clamped);
      if (playbackMode === 'stream' && audioElRef.current) {
        audioElRef.current.currentTime = clamped;
        return;
      }
      if (playbackMode === 'youtube' && ytPlayerRef.current) {
        try {
          ytPlayerRef.current.seekTo(clamped, true);
        } catch {
          // Ignore seek errors while loading
        }
      }
    },
    [duration, playbackMode]
  );

  const selectLine = useCallback(
    (lineIdx: number) => {
      naadAudioEngine.playSwaraNote(activeTrack.raga, pitchKey, lineIdx);
      setManualLineIdx(lineIdx);
      if (activeTrack.lines.length > 0 && duration > 0) {
        if (playbackMode === 'guided') {
          setCurrentTime((lineIdx / activeTrack.lines.length) * duration + 0.1);
          return;
        }
        const introOffset = Math.min(18, duration * 0.05);
        const effective = Math.max(20, duration * 0.87);
        const targetTime = introOffset + (lineIdx / activeTrack.lines.length) * effective;
        if (playbackMode === 'youtube' || playbackMode === 'stream') {
          seekToTime(targetTime);
        }
      }
    },
    [activeTrack.raga, activeTrack.lines.length, duration, pitchKey, playbackMode, seekToTime]
  );

  const toggleTanpura = useCallback(() => {
    setDockVisible(true);
    if (tanpuraOn) {
      naadAudioEngine.stopTanpura();
      setTanpuraOn(false);
    } else {
      const started = naadAudioEngine.startTanpura(activeTrack.raga, pitchKey, tanpuraVolume);
      setTanpuraOn(started);
    }
  }, [tanpuraOn, activeTrack.raga, pitchKey, tanpuraVolume]);

  const setPitchKey = useCallback(
    (key: RootPitchKey) => {
      setPitchKeyState(key);
      naadAudioEngine.playSwaraNote(activeTrack.raga, key, 0);
    },
    [activeTrack.raga]
  );

  const setTanpuraVolume = useCallback((vol: number) => {
    setTanpuraVolumeState(vol);
    naadAudioEngine.setTanpuraVolume(vol);
  }, []);

  const ringBell = useCallback(() => {
    naadAudioEngine.playTempleBell();
  }, []);

  const dismissDock = useCallback(() => {
    setDockVisible(false);
    setIsPlaying(false);
    try {
      ytPlayerRef.current?.pauseVideo();
    } catch {
      // Ignore
    }
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
    if (tanpuraOn) {
      naadAudioEngine.stopTanpura();
      setTanpuraOn(false);
    }
  }, [tanpuraOn]);

  const activeLineIdx = useMemo(() => {
    const count = activeTrack.lines.length;
    if (count === 0) return -1;
    if (!isPlaying && currentTime === 0) {
      return Math.min(count - 1, Math.max(0, manualLineIdx));
    }
    if (playbackMode === 'guided') {
      const ratio = duration > 0 ? Math.max(0, Math.min(0.999, currentTime / duration)) : 0;
      return Math.min(count - 1, Math.floor(ratio * count));
    }
    const introOffset = Math.min(18, duration * 0.05);
    const effective = Math.max(20, duration * 0.87);
    const ratio = Math.max(0, Math.min(0.999, (currentTime - introOffset) / effective));
    return Math.min(count - 1, Math.floor(ratio * count));
  }, [activeTrack.lines.length, isPlaying, currentTime, duration, manualLineIdx, playbackMode]);

  return {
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
    dockVisible,
    stageContainerRef,
    playTrack,
    playPrahar,
    togglePlayPause,
    seekToTime,
    selectLine,
    toggleTanpura,
    setPitchKey,
    setTanpuraVolume,
    ringBell,
    loadFullCatalog,
    dismissDock,
  };
}
