import React from "react";

type SpriteProps = {
  className?: string;
};

/** 5x7 crisp RPG menu selector arrow */
export function PixelCursor({ className = "w-2.5 h-3.5" }: SpriteProps) {
  return (
    <svg
      viewBox="0 0 5 7"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="0" y="0" width="1" height="7" />
      <rect x="1" y="1" width="1" height="5" />
      <rect x="2" y="2" width="1" height="3" />
      <rect x="3" y="3" width="1" height="1" />
    </svg>
  );
}

/** 7x4 stepped bobbing RPG dialog prompt arrow */
export function PixelDialogArrow({ className = "w-3 h-2" }: SpriteProps) {
  return (
    <svg
      viewBox="0 0 7 4"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`animate-pixel-bob ${className}`}
    >
      <rect x="0" y="0" width="7" height="1" />
      <rect x="1" y="1" width="5" height="1" />
      <rect x="2" y="2" width="3" height="1" />
      <rect x="3" y="3" width="1" height="1" />
    </svg>
  );
}

/** 12x12 classic handheld game cartridge icon */
export function PixelCartridge({ className = "w-4 h-4" }: SpriteProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="1" y="0" width="7" height="1" />
      <rect x="1" y="1" width="9" height="1" />
      <rect x="1" y="2" width="10" height="2" />
      <rect x="1" y="4" width="2" height="5" />
      <rect x="9" y="4" width="2" height="5" />
      <rect x="1" y="9" width="10" height="2" />
      <rect x="1" y="11" width="2" height="1" />
      <rect x="4" y="11" width="4" height="1" />
      <rect x="9" y="11" width="2" height="1" />
    </svg>
  );
}

/** 11x8 two-frame stepped pixel cat companion */
export function PixelCat({ className = "w-7 h-5" }: SpriteProps) {
  return (
    <svg
      viewBox="0 0 11 8"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {/* Frame A: idle upright, tail raised */}
      <g className="pixel-frame-a">
        <rect x="2" y="0" width="1" height="1" />
        <rect x="8" y="0" width="1" height="1" />
        <rect x="2" y="1" width="2" height="1" />
        <rect x="7" y="1" width="2" height="1" />
        <rect x="2" y="2" width="7" height="1" />
        <rect x="1" y="3" width="2" height="1" />
        <rect x="4" y="3" width="3" height="1" />
        <rect x="8" y="3" width="2" height="1" />
        <rect x="1" y="4" width="9" height="1" />
        <rect x="2" y="5" width="7" height="1" />
        <rect x="10" y="5" width="1" height="1" />
        <rect x="2" y="6" width="8" height="1" />
        <rect x="2" y="7" width="2" height="1" />
        <rect x="7" y="7" width="2" height="1" />
      </g>

      {/* Frame B: 1px stepped crouch, tail dipped */}
      <g className="pixel-frame-b">
        <rect x="2" y="1" width="1" height="1" />
        <rect x="8" y="1" width="1" height="1" />
        <rect x="2" y="2" width="2" height="1" />
        <rect x="7" y="2" width="2" height="1" />
        <rect x="2" y="3" width="7" height="1" />
        <rect x="1" y="4" width="2" height="1" />
        <rect x="4" y="4" width="3" height="1" />
        <rect x="8" y="4" width="2" height="1" />
        <rect x="1" y="5" width="9" height="1" />
        <rect x="2" y="6" width="8" height="1" />
        <rect x="2" y="7" width="2" height="1" />
        <rect x="7" y="7" width="2" height="1" />
        <rect x="10" y="7" width="1" height="1" />
      </g>
    </svg>
  );
}

/** 7x6 pixel checkmark */
export function PixelCheck({ className = "w-3 h-3" }: SpriteProps) {
  return (
    <svg
      viewBox="0 0 7 6"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="6" y="0" width="1" height="1" />
      <rect x="5" y="1" width="1" height="1" />
      <rect x="0" y="2" width="1" height="1" />
      <rect x="4" y="2" width="1" height="1" />
      <rect x="1" y="3" width="1" height="1" />
      <rect x="3" y="3" width="1" height="1" />
      <rect x="2" y="4" width="1" height="1" />
    </svg>
  );
}
