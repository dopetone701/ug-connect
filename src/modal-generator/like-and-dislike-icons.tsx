
import type { SVGProps } from "react";

export interface FeedbackIconProps
  extends SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
  strokeWidth?: number;
}

export function LikeIcon({
  size = 24,
  color = "currentColor",
  strokeWidth = 1.7,
  ...props
}: FeedbackIconProps) {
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
      {...props}
    >
      <path d="M7 10v11H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3Z" />
      <path d="M7 10l5-7a2 2 0 0 1 2 2l-1 5h5.5a2 2 0 0 1 2 2.4l-1.5 7a2 2 0 0 1-2 1.6H7" />
    </svg>
  );
}

export function DislikeIcon({
  size = 24,
  color = "currentColor",
  strokeWidth = 1.7,
  ...props
}: FeedbackIconProps) {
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
      {...props}
    >
      <path d="M7 14V3H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3Z" />
      <path d="M7 14l5 7a2 2 0 0 0 2-2l-1-5h5.5a2 2 0 0 0 2-2.4l-1.5-7a2 2 0 0 0-2-1.6H7" />
    </svg>
  );
}
