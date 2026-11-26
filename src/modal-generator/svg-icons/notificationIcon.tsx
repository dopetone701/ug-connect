
import React from "react";

interface NotificationIconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
}

export default function NotificationIcon({
  size = 36,
  color = "#F5F5F5",
  strokeWidth = 2.5,
  className,
}: NotificationIconProps) {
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
      {/* Rounded square body */}
      <path
        d="
          M11 8.5H7.5
          C5.84 8.5 4.5 9.84 4.5 11.5
          V28.5
          C4.5 30.16 5.84 31.5 7.5 31.5
          H24.5
          C26.16 31.5 27.5 30.16 27.5 28.5
          V15.5
        "
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Separate top edge */}
      <path
        d="M11 8.5H20"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />

      {/* Notification dot */}
      <circle
        cx="27.5"
        cy="8.5"
        r="5.5"
        fill={color}
      />
    </svg>
  );
}
