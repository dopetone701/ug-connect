
import React from "react";

interface AccountIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
}

export default function AccountIcon({
  size = 36,
  color = "#F5F5F5",
  strokeWidth = 2.5,
  className,
}: AccountIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {/* Key head and one-sided teeth */}
      <path
        d="
          M18 2.5
          A8 8 0 0 1 20.5 18.1
          V21
          L24 24.5
          L20.5 28
          L24 31.5
          L18 34.5
          L15.5 31.5
          V18.1
          A8 8 0 0 1 18 2.5
          Z
        "
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Keyhole */}
      <circle
        cx="18"
        cy="9.5"
        r="2"
        fill={color}
      />
    </svg>
  );
}
