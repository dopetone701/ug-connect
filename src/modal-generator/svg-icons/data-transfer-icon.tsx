
import React from "react";

interface DataTransferIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
}

export default function DataTransferIcon({
  size = 36,
  color = "#F5F5F5",
  strokeWidth = 2.5,
  className,
}: DataTransferIconProps) {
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
      {/* Upward arrow */}
      <path
        d="M9 29V6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />

      <path
        d="M2.5 12.5L9 6L15.5 12.5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Downward arrow */}
      <path
        d="M27 7V30"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />

      <path
        d="M20.5 23.5L27 30L33.5 23.5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
