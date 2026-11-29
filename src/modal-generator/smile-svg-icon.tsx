
import React from "react";

type HappyIconProps = {
  size?: number;
  className?: string;
};

export function HappyIcon({
  size = 24,
  className,
}: HappyIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 128 128"
      fill="none"
      className={className}
    >
      <defs>
        <radialGradient
          id="happyFace"
          cx="34%"
          cy="27%"
          r="75%"
        >
          <stop offset="0%" stopColor="#FFF59D" />
          <stop offset="55%" stopColor="#FFDE45" />
          <stop offset="100%" stopColor="#F5B900" />
        </radialGradient>
      </defs>

      <circle
        cx="64"
        cy="64"
        r="58"
        fill="url(#happyFace)"
      />

      <ellipse
        cx="44"
        cy="48"
        rx="5.2"
        ry="7"
        fill="#493817"
      />

      <ellipse
        cx="84"
        cy="48"
        rx="5.2"
        ry="7"
        fill="#493817"
      />

      <path
        d="M34 70 Q64 111 94 70"
        stroke="#493817"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}
