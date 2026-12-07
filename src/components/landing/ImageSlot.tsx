import React from 'react';
import type { ImageSlotConfig } from '@/data/landingContent';

interface ImageSlotProps {
  slot: ImageSlotConfig;
  className?: string;
  variant?: 'neutral' | 'warm' | 'gold' | 'hero' | 'avatar';
  eager?: boolean;
  hideLabel?: boolean;
  cssVarName?: string;
  children?: React.ReactNode;
}

/**
 * Swappable image slot.
 * Renders a responsive <img> when `slot.src` is provided, or a clean neutral
 * placeholder block labeled "your image" for easy post-handoff replacement.
 */
export const ImageSlot: React.FC<ImageSlotProps> = ({
  slot,
  className = '',
  variant = 'neutral',
  eager = true,
  hideLabel = false,
  cssVarName,
  children,
}) => {
  const hasImage = Boolean(slot.src && slot.src.trim().length > 0);
  const inlineStyle = cssVarName
    ? ({ backgroundImage: `var(${cssVarName})` } as React.CSSProperties)
    : undefined;

  return (
    <div
      className={`image-slot image-slot--${variant} ${className}`.trim()}
      style={inlineStyle}
      role={hasImage ? undefined : 'img'}
      aria-label={hasImage ? undefined : slot.alt}
    >
      {hasImage ? (
        <img
          src={slot.src}
          alt={slot.alt}
          className="image-slot__img"
          style={{
            objectPosition: slot.objectPosition ?? 'center center',
            objectFit: slot.fit ?? 'cover',
          }}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
        />
      ) : (
        !hideLabel && (
          <span className="image-slot__label" aria-hidden="true">
            {slot.placeholderLabel ?? 'your image'}
          </span>
        )
      )}
      {children}
    </div>
  );
};
