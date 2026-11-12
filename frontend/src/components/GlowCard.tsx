"use client";

import React, { useRef, useState } from "react";

type PointerPosition = {
  x: number;
  y: number;
};

export interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Soft radial halo that follows the pointer. */
  glowColor?: string;
  /** Tighter gradient rendered on top of the card edge. */
  borderGlowColor?: string;
  backgroundColor?: string;
  borderRadius?: string;
  maxWidth?: string;
}

/**
 * Cursor-tracking card with a radial glow and a luminous edge.
 *
 * Adapted from Olova UI `glow-card` (olovaui.olova.dev/docs/glow-card) to the
 * TRADIA palette, and hardened: runtime borderRadius is applied with inline
 * styles instead of a Tailwind arbitrary value (which cannot be built from a
 * variable), keyboard focus activates the glow, and motion is disabled when
 * `prefers-reduced-motion` is set.
 */
export const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = "",
  glowColor = "rgba(96, 165, 250, 0.28)",
  borderGlowColor = "rgba(147, 197, 253, 0.55)",
  backgroundColor = "#0c101c",
  borderRadius = "24px",
  maxWidth = "420px",
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState<PointerPosition>({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isActive = isHovered || isFocused;
  const innerRadius = `calc(${borderRadius} - 1.5px)`;

  const handlePointerMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const node = cardRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    setPointer({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      data-slot="glow-card"
      onMouseMove={handlePointerMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      className={`relative w-full p-[1.5px] ${className}`}
      style={{ maxWidth, borderRadius }}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-white/5"
        style={{ borderRadius }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 blur-xl transition-opacity duration-500 ease-in-out motion-reduce:transition-none"
        style={{
          borderRadius,
          opacity: isActive ? 1 : 0,
          background: `radial-gradient(300px circle at ${pointer.x}px ${pointer.y}px, ${glowColor}, transparent 50%)`,
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 ease-in-out motion-reduce:transition-none"
        style={{
          borderRadius,
          opacity: isActive ? 1 : 0,
          background: `radial-gradient(350px circle at ${pointer.x}px ${pointer.y}px, ${borderGlowColor}, transparent 40%)`,
        }}
      />

      <div
        className="relative z-10 flex h-full w-full flex-col p-6 sm:p-8"
        style={{ borderRadius: innerRadius, backgroundColor }}
      >
        {children}
      </div>
    </div>
  );
};

export default GlowCard;
