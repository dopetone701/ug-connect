
import React from "react";

type TaxiIconProps = {
  size?: number;
  className?: string;
};

export function TaxiIcon({
  size = 180,
  className = "",
}: TaxiIconProps) {
  return (
    <svg
      viewBox="0 0 320 210"
      width={size}
      height={size * 210 / 320}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      className={className}
    >
      <defs>
        <linearGradient id="taxiBlue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#70C8FF" />
          <stop offset=".5" stopColor="#3984FF" />
          <stop offset="1" stopColor="#2449D8" />
        </linearGradient>

        <linearGradient id="taxiGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#C5E8FF" />
          <stop offset="1" stopColor="#477DCB" />
        </linearGradient>
      </defs>

      {/* Wheels */}
      <g fill="#22272D" stroke="url(#taxiBlue)" strokeWidth="7">
        <circle cx="83" cy="155" r="23" />
        <circle cx="245" cy="155" r="23" />
      </g>

      {/* Wheel hubs */}
      <g fill="none" stroke="#A9CFFF" strokeWidth="3">
        <circle cx="83" cy="155" r="9" />
        <circle cx="245" cy="155" r="9" />
      </g>

      {/* Main body */}
      <path
        d="M35 137 L43 111 Q46 103 57 100
        L91 95 L119 59 Q125 51 137 51
        H205 Q216 51 224 64 L249 101
        L272 108 Q282 112 284 124
        L287 145 Q287 153 278 153
        H269 A24 24 0 0 0 221 153
        H107 A24 24 0 0 0 59 153
        H42 Q33 153 35 137Z"
        fill="url(#taxiBlue)"
        stroke="#70C8FF"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* Front window */}
      <path
        d="M99 94 L127 62 Q131 58 139 58
        H163 V96Z"
        fill="url(#taxiGlass)"
        stroke="#A9D8FF"
        strokeWidth="3"
      />

      {/* Rear window */}
      <path
        d="M171 58 H204 Q210 58 215 66
        L237 96 H171Z"
        fill="url(#taxiGlass)"
        stroke="#A9D8FF"
        strokeWidth="3"
      />

      {/* Window divider */}
      <path
        d="M167 58 V99"
        stroke="#2454D8"
        strokeWidth="5"
      />

      {/* Taxi roof sign */}
      <path
        d="M147 51 L151 35 Q153 31 158 31
        H190 Q195 31 196 36 L200 51Z"
        fill="url(#taxiBlue)"
        stroke="#A9D8FF"
        strokeWidth="2.5"
      />

      <text
        x="174"
        y="45"
        fill="white"
        fontSize="11"
        fontWeight="bold"
        textAnchor="middle"
      >
        TAXI
      </text>

      {/* Door details */}
      <g
        fill="none"
        stroke="#A9D8FF"
        strokeWidth="2"
      >
        <path d="M171 103 V145" />
        <path d="M105 103 L99 145" />
        <path d="M183 115 H198" />
      </g>

      {/* Headlights */}
      <path
        d="M39 116 L57 111 L55 123 H38Z"
        fill="#D8EDFF"
      />

      {/* Rear lights */}
      <path
        d="M266 112 L281 119 L282 128 H267Z"
        fill="#70C8FF"
      />

      {/* Bumpers */}
      <g
        stroke="#D5E8FF"
        strokeWidth="5"
        strokeLinecap="round"
      >
        <path d="M37 140 H53" />
        <path d="M270 140 H284" />
      </g>
    </svg>
  );
}

export default TaxiIcon;
