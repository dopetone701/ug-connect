
import React from "react";

type ParentalControlsIconProps = {
  size?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
};

export default function ParentalControlsIcon({
  size = 36,
  color = "#F5F5F5",
  strokeWidth = 2.5,
  className,
}: ParentalControlsIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Shield */}
      <path
        d="M18 2.5L30 7V16.5C30 24 24.7 29.8 18 33.5C11.3 29.8 6 24 6 16.5V7L18 2.5Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />

      {/* Adult */}
      <circle
        cx="15"
        cy="12"
        r="3.3"
        stroke={color}
        strokeWidth={strokeWidth}
      />

      <path
        d="M8.5 23C9.2 19.5 11.5 17.5 15 17.5C18.5 17.5 20.8 19.5 21.5 23"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />

      {/* Child: solid silhouette */}
      <circle cx="24" cy="17" r="2.3" fill={color} />

      <path
        d="M20 26C20.4 22.4 21.8 20 24 20C26.2 20 27.6 22.4 28 26Z"
        fill={color}
      />
    </svg>
  );
}
