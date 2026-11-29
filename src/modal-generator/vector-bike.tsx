
import React from "react";

export function BikeIcon({
  size = 180,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 210"
      width={size}
      height={size * 210 / 320}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="bikeFrame" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#70C8FF"/>
          <stop offset=".48" stopColor="#3984FF"/>
          <stop offset="1" stopColor="#2449D8"/>
        </linearGradient>
        <linearGradient id="bikeMetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D5E8FF"/>
          <stop offset="1" stopColor="#6A9DFF"/>
        </linearGradient>
      </defs>

      {/* Wheels */}
      <g stroke="#8192A9" strokeWidth="3">
        <circle cx="62" cy="151" r="48"/>
        <circle cx="258" cy="151" r="48"/>
      </g>

      {/* Spokes */}
      <g stroke="#596B82" strokeWidth="1.3">
        {Array.from({length: 16}, (_, i) => {
          const a = i * Math.PI / 8;
          return (
            <g key={i}>
              <line
                x1={62 + 5 * Math.cos(a)}
                y1={151 + 5 * Math.sin(a)}
                x2={62 + 45 * Math.cos(a)}
                y2={151 + 45 * Math.sin(a)}
              />
              <line
                x1={258 + 5 * Math.cos(a)}
                y1={151 + 5 * Math.sin(a)}
                x2={258 + 45 * Math.cos(a)}
                y2={151 + 45 * Math.sin(a)}
              />
            </g>
          );
        })}
      </g>

      {/* Main bicycle frame */}
      <g
        stroke="url(#bikeFrame)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M62 151 L117 68 L151 151 L62 151"/>
        <path d="M117 68 L207 75 L151 151"/>
        <path d="M207 75 L258 151"/>
        <path d="M207 75 L219 51"/>
        <path d="M117 68 L108 43"/>
        <path d="M108 43 L83 43"/>
      </g>

      {/* Handlebar */}
      <g stroke="url(#bikeMetal)" strokeWidth="4" strokeLinecap="round">
        <path d="M207 75 L218 51 L239 51"/>
        <path d="M218 51 L229 35"/>
        <path d="M229 35 Q244 29 251 38"/>
      </g>

      {/* Saddle */}
      <g stroke="url(#bikeMetal)" strokeWidth="4" strokeLinecap="round">
        <path d="M108 43 L105 32"/>
        <path d="M88 32 H121 Q125 32 125 36"/>
      </g>

      {/* Crank and pedals */}
      <g stroke="#A9CFFF" strokeWidth="3" strokeLinecap="round">
        <circle cx="151" cy="151" r="13"/>
        <circle cx="151" cy="151" r="5"/>
        <path d="M151 151 L169 165 M151 151 L135 137"/>
        <path d="M169 165 H180 M135 137 H125"/>
      </g>

      {/* Wheel hubs */}
      <g fill="#65B9FF">
        <circle cx="62" cy="151" r="5"/>
        <circle cx="258" cy="151" r="5"/>
      </g>
      <circle cx="151" cy="151" r="5" fill="#3984FF"/>
    </svg>
  );
}
