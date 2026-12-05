import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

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
 * Material 3 vertical directional roll with liquid WAAPI width morphing for inline label swaps.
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

  const hostRef = useRef<HTMLSpanElement | null>(null);
  const widthAnimRef = useRef<Animation | null>(null);
  const lastWidthRef = useRef<number | null>(null);
  const prevRef = useRef<SnapshotLayer>({ key: keyStr, node: children });
  const timerRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    const host = hostRef.current;

    if (prevRef.current.key === keyStr) {
      prevRef.current.node = children;
      if (host && !widthAnimRef.current) {
        lastWidthRef.current = host.getBoundingClientRect().width;
      }
      return;
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    const fromWidth =
      widthAnimRef.current && host
        ? host.getBoundingClientRect().width
        : (lastWidthRef.current ?? (host ? host.getBoundingClientRect().width : 0));

    if (widthAnimRef.current) {
      widthAnimRef.current.cancel();
      widthAnimRef.current = null;
    }

    const targetWidth = host ? host.getBoundingClientRect().width : 0;

    if (isReducedMotion()) {
      prevRef.current = { key: keyStr, node: children };
      lastWidthRef.current = targetWidth;
      setLeaving(null);
      setAnimating(false);
      return;
    }

    setLeaving({ key: prevRef.current.key, node: prevRef.current.node });
    setAnimating(true);
    prevRef.current = { key: keyStr, node: children };
    lastWidthRef.current = targetWidth;

    if (
      host &&
      typeof host.animate === 'function' &&
      fromWidth > 0 &&
      targetWidth > 0 &&
      Math.abs(fromWidth - targetWidth) > 0.75
    ) {
      const anim = host.animate(
        [{ width: `${fromWidth}px` }, { width: `${targetWidth}px` }],
        {
          duration: 300,
          easing: 'cubic-bezier(0.2, 0, 0, 1)',
        },
      );
      widthAnimRef.current = anim;
      const clearAnim = () => {
        if (widthAnimRef.current === anim) {
          widthAnimRef.current = null;
        }
      };
      anim.addEventListener('finish', clearAnim, { once: true });
      anim.addEventListener('cancel', clearAnim, { once: true });
    }

    timerRef.current = window.setTimeout(() => {
      setLeaving(null);
      setAnimating(false);
      timerRef.current = null;
    }, 290);
  }, [keyStr, children]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      if (widthAnimRef.current) {
        widthAnimRef.current.cancel();
        widthAnimRef.current = null;
      }
    };
  }, []);

  const dirVar = { '--m3-dir': direction } as React.CSSProperties;

  return (
    <span ref={hostRef} className={`m3-roll ${className}`.trim()} style={dirVar}>
      {leaving && (
        <span key={`out-${leaving.key}`} className="m3-roll__layer m3-roll__layer--out" aria-hidden="true">
          {leaving.node}
        </span>
      )}
      <span
        key={`in-${keyStr}`}
        className={`m3-roll__layer m3-roll__layer--in-slot${animating ? ' m3-roll__layer--in' : ''}`}
      >
        {children}
      </span>
    </span>
  );
};

interface MotionStageProps {
  stageKey: string | number;
  morphKey?: string | number;
  disableHeightMorph?: boolean;
  direction?: 1 | -1;
  className?: string;
  children: React.ReactNode;
}

/**
 * Shared directional simultaneous cross-slide + smooth WAAPI height morph stage.
 */
export const MotionStage: React.FC<MotionStageProps> = ({
  stageKey,
  morphKey,
  disableHeightMorph = false,
  direction = 1,
  className = '',
  children,
}) => {
  const keyStr = String(stageKey);
  const morphStr = morphKey !== undefined ? String(morphKey) : '';

  const [leaving, setLeaving] = useState<SnapshotLayer | null>(null);
  const [animating, setAnimating] = useState(false);

  const hostRef = useRef<HTMLDivElement | null>(null);
  const heightAnimRef = useRef<Animation | null>(null);
  const lastHeightRef = useRef<number | null>(null);
  const prevRef = useRef<SnapshotLayer>({ key: keyStr, node: children });
  const prevMorphRef = useRef<string>(morphStr);
  const timerRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    const host = hostRef.current;
    const stageChanged = prevRef.current.key !== keyStr;
    const morphChanged = prevMorphRef.current !== morphStr;

    if (!stageChanged && !morphChanged) {
      prevRef.current.node = children;
      if (host && !heightAnimRef.current) {
        lastHeightRef.current = host.getBoundingClientRect().height;
      }
      return;
    }

    const fromHeight =
      heightAnimRef.current && host
        ? host.getBoundingClientRect().height
        : (lastHeightRef.current ?? (host ? host.getBoundingClientRect().height : 0));

    if (heightAnimRef.current) {
      heightAnimRef.current.cancel();
      heightAnimRef.current = null;
    }

    const targetHeight = host ? host.getBoundingClientRect().height : 0;

    if (stageChanged) {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      if (isReducedMotion()) {
        prevRef.current = { key: keyStr, node: children };
        prevMorphRef.current = morphStr;
        lastHeightRef.current = targetHeight;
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
      }, 370);
    }

    prevMorphRef.current = morphStr;
    lastHeightRef.current = targetHeight;

    if (
      !disableHeightMorph &&
      !isReducedMotion() &&
      host &&
      typeof host.animate === 'function' &&
      fromHeight > 0 &&
      targetHeight > 0 &&
      Math.abs(fromHeight - targetHeight) > 1
    ) {
      const anim = host.animate(
        [{ height: `${fromHeight}px` }, { height: `${targetHeight}px` }],
        {
          duration: stageChanged ? 360 : 280,
          easing: 'cubic-bezier(0.2, 0, 0, 1)',
        },
      );
      heightAnimRef.current = anim;
      const clearAnim = () => {
        if (heightAnimRef.current === anim) {
          heightAnimRef.current = null;
        }
      };
      anim.addEventListener('finish', clearAnim, { once: true });
      anim.addEventListener('cancel', clearAnim, { once: true });
    }
  }, [keyStr, morphStr, disableHeightMorph, children]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      if (heightAnimRef.current) {
        heightAnimRef.current.cancel();
        heightAnimRef.current = null;
      }
    };
  }, []);

  const dirVar = { '--m3-dir': direction } as React.CSSProperties;

  return (
    <div ref={hostRef} className={`m3-stage ${className}`.trim()} style={dirVar}>
      {leaving && (
        <div key={`out-${leaving.key}`} className="m3-stage__layer m3-stage__layer--out" aria-hidden="true">
          {leaving.node}
        </div>
      )}
      <div
        key={`in-${keyStr}`}
        className={`m3-stage__layer m3-stage__layer--in-slot${animating ? ' m3-stage__layer--in' : ''}`}
      >
        {children}
      </div>
    </div>
  );
};
