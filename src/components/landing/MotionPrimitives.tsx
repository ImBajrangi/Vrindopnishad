import React, { useEffect, useRef, useState } from 'react';

function isReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true
  );
}

/**
 * Triggers a Material 3 radial press ripple on interactive buttons and surface tiles.
 */
export function triggerM3Ripple(event: React.PointerEvent<HTMLElement>): void {
  if (typeof window === 'undefined' || isReducedMotion()) return;
  const host = event.currentTarget;
  const rect = host.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;

  const diameter = Math.hypot(rect.width, rect.height) * 2;
  const circle = document.createElement('span');
  circle.className = 'm3-ripple';
  circle.style.width = `${diameter}px`;
  circle.style.height = `${diameter}px`;
  circle.style.left = `${event.clientX - rect.left - diameter / 2}px`;
  circle.style.top = `${event.clientY - rect.top - diameter / 2}px`;

  host.appendChild(circle);
  circle.addEventListener('animationend', () => circle.remove(), { once: true });
}

interface SnapshotLayer {
  key: string;
  node: React.ReactNode;
}

interface MotionRollProps {
  valueKey: string | number;
  direction?: 1 | -1;
  className?: string;
  children: React.ReactNode;
}

/**
 * Material 3 vertical directional roll for inline label/state swaps (e.g. A+ <-> A-, Copy <-> Copied).
 */
export const MotionRoll: React.FC<MotionRollProps> = ({
  valueKey,
  direction = 1,
  className = '',
  children,
}) => {
  const keyStr = String(valueKey);
  const [leaving, setLeaving] = useState<SnapshotLayer | null>(null);
  const [animating, setAnimating] = useState(false);
  const prevRef = useRef<SnapshotLayer>({ key: keyStr, node: children });
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (prevRef.current.key === keyStr) {
      prevRef.current.node = children;
      return;
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    if (isReducedMotion()) {
      prevRef.current = { key: keyStr, node: children };
      setLeaving(null);
      setAnimating(false);
      return;
    }

    setLeaving({ key: prevRef.current.key, node: prevRef.current.node });
    setAnimating(true);
    prevRef.current = { key: keyStr, node: children };

    timerRef.current = window.setTimeout(() => {
      setLeaving(null);
      setAnimating(false);
      timerRef.current = null;
    }, 280);
  }, [keyStr, children]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const dirVar = { '--m3-dir': direction } as React.CSSProperties;

  return (
    <span className={`m3-roll ${className}`.trim()} style={dirVar}>
      {leaving && (
        <span key={`out-${leaving.key}`} className="m3-roll__layer m3-roll__layer--out" aria-hidden="true">
          {leaving.node}
        </span>
      )}
      <span
        key={`in-${keyStr}`}
        className={`m3-roll__layer${animating ? ' m3-roll__layer--in' : ''}`}
      >
        {children}
      </span>
    </span>
  );
};

interface MotionStageProps {
  stageKey: string | number;
  direction?: 1 | -1;
  className?: string;
  children: React.ReactNode;
}

/**
 * Shared directional simultaneous cross-slide + fade stage for panels, watches, granthas, and plates.
 */
export const MotionStage: React.FC<MotionStageProps> = ({
  stageKey,
  direction = 1,
  className = '',
  children,
}) => {
  const keyStr = String(stageKey);
  const [leaving, setLeaving] = useState<SnapshotLayer | null>(null);
  const [animating, setAnimating] = useState(false);
  const prevRef = useRef<SnapshotLayer>({ key: keyStr, node: children });
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (prevRef.current.key === keyStr) {
      prevRef.current.node = children;
      return;
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    if (isReducedMotion()) {
      prevRef.current = { key: keyStr, node: children };
      setLeaving(null);
      setAnimating(false);
      return;
    }

    setLeaving({ key: prevRef.current.key, node: prevRef.current.node });
    setAnimating(true);
    prevRef.current = { key: keyStr, node: children };

    timerRef.current = window.setTimeout(() => {
      setLeaving(null);
      setAnimating(false);
      timerRef.current = null;
    }, 380);
  }, [keyStr, children]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const dirVar = { '--m3-dir': direction } as React.CSSProperties;

  return (
    <div className={`m3-stage ${className}`.trim()} style={dirVar}>
      {leaving && (
        <div key={`out-${leaving.key}`} className="m3-stage__layer m3-stage__layer--out" aria-hidden="true">
          {leaving.node}
        </div>
      )}
      <div
        key={`in-${keyStr}`}
        className={`m3-stage__layer${animating ? ' m3-stage__layer--in' : ''}`}
      >
        {children}
      </div>
    </div>
  );
};
