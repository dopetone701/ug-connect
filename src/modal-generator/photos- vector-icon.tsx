
import type { SVGProps } from "react";

export interface PhotosIconProps
  extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
  strokeWidth?: number;
}

export function PhotosIcon({
  size = 24,
  color = "currentColor",
  strokeWidth = 1.8,
  ...props
}: PhotosIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {/* Image frame */}
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="2.5"
      />

      {/* Sun */}
      <circle
        cx="8.5"
        cy="8.5"
        r="1.6"
      />

      {/* Mountain */}
      <path d="M21 15l-5-5L5 21" />
    </svg>
  );
}

export default PhotosIcon;
