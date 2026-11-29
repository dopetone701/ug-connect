
import type { SVGProps } from "react";

export interface RetryIconProps
  extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
  strokeWidth?: number;
}

export function RetryIcon({
  size = 24,
  color = "currentColor",
  strokeWidth = 1.8,
  ...props
}: RetryIconProps) {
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
      {/* Upper circular arrow */}
      <path d="M20 12a8 8 0 0 0-14.8-4.1" />
      <path d="M5.2 7.9H9" />
      <path d="M5.2 7.9V4.1" />

      {/* Lower circular arrow */}
      <path d="M4 12a8 8 0 0 0 14.8 4.1" />
      <path d="M18.8 16.1H15" />
      <path d="M18.8 16.1v3.8" />
    </svg>
  );
}

export default RetryIcon;
