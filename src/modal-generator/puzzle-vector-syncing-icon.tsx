
"use client";

import {
  useEffect,
  useId,
  useState,
} from "react";

import type {
  CSSProperties,
  SVGProps,
} from "react";


/* =========================================================
   UG CONNECT PUZZLE SYNC
   Reusable animated SVG syncing component
   ========================================================= */


export interface UGConnectPuzzleSyncProps
  extends Omit<
    SVGProps<SVGSVGElement>,
    "color" | "width" | "height" | "viewBox"
  > {

  /** Icon dimensions: 48, 64, "3rem", "100%", etc. */
  size?: number | string;

  /** Optional fixed colour instead of DNA colour cycling. */
  color?: string;

  /** Animation multiplier. 1 = normal speed. */
  speed?: number;

  /** Enable or disable animation. */
  animated?: boolean;

  /** Enable or disable glow. */
  glow?: boolean;

  /** Additional CSS class. */
  className?: string;

  /** Additional inline styles. */
  style?: CSSProperties;

  /** Accessible label. */
  ariaLabel?: string;
}


/* =========================================================
   DNA COLOUR PALETTE
   ========================================================= */

const DNA_COLORS = [
  "hsl(147 100% 26%)",
  "hsl(357 84% 50%)",
  "hsl(45 100% 50%)",
  "hsl(150 12% 96%)",
  "hsl(160 28% 5%)",
];


/* =========================================================
   PUZZLE EDGES

   0 = TOP
   1 = RIGHT
   2 = BOTTOM
   3 = LEFT
   ========================================================= */

type Edge = 0 | 1 | 2 | 3;

const ALL_EDGES: Edge[] = [0, 1, 2, 3];


/* =========================================================
   ARM GEOMETRY
   ========================================================= */

const ARM_PATHS: Record<Edge, string> = {

  0: `
    M64 40
    C60 25 69 12 81 12
    C93 12 102 25 98 40
    Z
  `,

  1: `
    M124 63
    C140 60 152 69 152 80
    C152 91 140 100 124 97
    Z
  `,

  2: `
    M64 120
    C60 135 69 148 81 148
    C93 148 102 135 98 120
    Z
  `,

  3: `
    M38 63
    C22 60 10 69 10 80
    C10 91 22 100 38 97
    Z
  `,
};


/* =========================================================
   ARM TRANSFORM ORIGINS
   ========================================================= */

const ARM_ORIGINS: Record<Edge, string> = {
  0: "81px 39px",
  1: "124px 80px",
  2: "81px 121px",
  3: "38px 80px",
};


/* =========================================================
   PUZZLE STATE
   ========================================================= */

interface PuzzleState {
  curvedEdges: Edge[];
  visibleArms: Edge[];
  colorIndex: number;
  rotation: number;
}


/* =========================================================
   INITIAL STATE
   ========================================================= */

const INITIAL_STATE: PuzzleState = {
  curvedEdges: [0],
  visibleArms: [1, 2, 3],
  colorIndex: 1,
  rotation: 0,
};


/* =========================================================
   RANDOM UTILITIES
   ========================================================= */

function randomIndex(length: number): number {
  return Math.floor(Math.random() * length);
}


function shuffleEdges(): Edge[] {
  const result = [...ALL_EDGES];

  for (let i = result.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);

    [result[i], result[j]] = [
      result[j],
      result[i],
    ];
  }

  return result;
}


function getEdgeSignature(edges: Edge[]): string {
  return [...edges]
    .sort((a, b) => a - b)
    .join("-");
}


/* =========================================================
   GENERATE A NEW CURVE COUNT

   1, 2, 3 or 4 curves.
   The previous count cannot repeat immediately.
   ========================================================= */

function chooseCurveCount(
  previousCount: number
): number {

  const choices = [1, 2, 3, 4].filter(
    count => count !== previousCount
  );

  return choices[randomIndex(choices.length)];
}


/* =========================================================
   CREATE THE CENTRE SQUARE

   Each selected edge becomes a real inward
   negative puzzle curve.

   Everything is drawn as one continuous
   filled SVG path.

   No stroke is used.
   ========================================================= */

function createPuzzlePath(
  selectedEdges: Edge[]
): string {

  const hasTop = selectedEdges.includes(0);
  const hasRight = selectedEdges.includes(1);
  const hasBottom = selectedEdges.includes(2);
  const hasLeft = selectedEdges.includes(3);

  let d = "M42 35";


  /* TOP EDGE */

  if (hasTop) {

    d += `
      H64
      C64 35 64 51 81 51
      C98 51 98 35 98 35
      H120
    `;

  } else {

    d += " H120";

  }


  /* TOP RIGHT CORNER */

  d += " Q130 35 130 45";


  /* RIGHT EDGE */

  if (hasRight) {

    d += `
      V63
      C130 63 114 63 114 80
      C114 97 130 97 130 97
      V115
    `;

  } else {

    d += " V115";

  }


  /* BOTTOM RIGHT CORNER */

  d += " Q130 125 120 125";


  /* BOTTOM EDGE */

  if (hasBottom) {

    d += `
      H98
      C98 125 98 109 81 109
      C64 109 64 125 64 125
      H42
    `;

  } else {

    d += " H42";

  }


  /* BOTTOM LEFT CORNER */

  d += " Q32 125 32 115";


  /* LEFT EDGE */

  if (hasLeft) {

    d += `
      V97
      C32 97 48 97 48 80
      C48 63 32 63 32 63
      V45
    `;

  } else {

    d += " V45";

  }


  /* TOP LEFT CORNER */

  d += " Q32 35 42 35 Z";


  return d.replace(/\s+/g, " ").trim();
}


/* =========================================================
   GENERATE A COMPLETE NEW PUZZLE STATE

   Rules:

   1. Curve count changes.
   2. Curve positions change.
   3. Arms only use clean faces.
   4. Arm count is random.
   5. Colour changes.
   6. Rotation changes by 90 degrees.
   ========================================================= */

function createNextPuzzleState(
  previous: PuzzleState
): PuzzleState {

  const curveCount = chooseCurveCount(
    previous.curvedEdges.length
  );

  let curvedEdges: Edge[] = [];

  let signature = "";
  let attempts = 0;

  do {

    const shuffled = shuffleEdges();

    curvedEdges = shuffled.slice(0, curveCount);

    signature = getEdgeSignature(curvedEdges);

    attempts++;

  } while (
    signature === getEdgeSignature(previous.curvedEdges) &&
    attempts < 12
  );


  /* CLEAN FACES */

  const cleanEdges = ALL_EDGES.filter(
    edge => !curvedEdges.includes(edge)
  );


  /* ARMS ONLY ON CLEAN FACES */

  let visibleArms: Edge[] = [];

  if (cleanEdges.length > 0) {

    const shuffledClean = [...cleanEdges].sort(
      () => Math.random() - 0.5
    );

    const armCount =
      randomIndex(cleanEdges.length) + 1;

    visibleArms = shuffledClean.slice(
      0,
      armCount
    );

  }


  /* NEW ROTATION */

  const direction =
    Math.random() < 0.5 ? 1 : -1;


  return {

    curvedEdges,

    visibleArms,

    colorIndex:
      (previous.colorIndex + 1) % DNA_COLORS.length,

    rotation:
      previous.rotation + direction * 90,

  };
}


/* =========================================================
   MAIN COMPONENT
   ========================================================= */

export function UGConnectPuzzleSync({

  size = 48,

  color,

  speed = 1,

  animated = true,

  glow = true,

  className,

  style,

  ariaLabel = "UG Connect syncing",

  ...svgProps

}: UGConnectPuzzleSyncProps) {


  /* UNIQUE ANIMATION ID */

  const rawId = useId();

  const animationId = rawId.replace(
    /[^a-zA-Z0-9_-]/g,
    ""
  );


  /* SAFE SPEED */

  const safeSpeed = Number.isFinite(speed)
    ? Math.min(5, Math.max(0.1, speed))
    : 1;


  /* PUZZLE STATE */

  const [puzzle, setPuzzle] =
    useState<PuzzleState>(INITIAL_STATE);


  /* RELEASE ANIMATION */

  const [releasing, setReleasing] =
    useState(false);


  /* CURRENT COLOUR */

  const currentColor =
    color ?? DNA_COLORS[puzzle.colorIndex];


  /* CENTRE GEOMETRY */

  const centerPath = createPuzzlePath(
    puzzle.curvedEdges
  );


  /* =======================================================
     ANIMATION TIMING
     ======================================================= */

  const armDuration = 250 / safeSpeed;

  const rotationDuration = 350 / safeSpeed;

  const colorDuration = 500 / safeSpeed;

  const releaseDuration = 400 / safeSpeed;

  const nextCycleDuration =
    750 / safeSpeed;


  /* =======================================================
     ANIMATION LIFECYCLE

     Uses one recursive timeout.

     Cleanup prevents stale timers and updates
     after the component unmounts.
     ======================================================= */

  useEffect(() => {

    if (!animated) {
      setReleasing(false);
      return;
    }

    let mounted = true;

    let cycleTimer:
      ReturnType<typeof setTimeout> | null = null;

    let releaseTimer:
      ReturnType<typeof setTimeout> | null = null;


    function runCycle() {

      if (!mounted) return;


      /* RELEASE START */

      setReleasing(true);


      /* GENERATE NEXT SHAPE */

      setPuzzle(previous =>
        createNextPuzzleState(previous)
      );


      /* RELEASE END */

      releaseTimer = setTimeout(() => {

        if (!mounted) return;

        setReleasing(false);

      }, releaseDuration);


      /* NEXT ROTATION */

      const randomDelay =
        Math.random() * (250 / safeSpeed);


      cycleTimer = setTimeout(
        runCycle,
        nextCycleDuration + randomDelay
      );

    }


    /* START THE FIRST CYCLE */

    cycleTimer = setTimeout(
      runCycle,
      nextCycleDuration
    );


    /* COMPLETE CLEANUP */

    return () => {

      mounted = false;

      if (cycleTimer !== null) {
        clearTimeout(cycleTimer);
      }

      if (releaseTimer !== null) {
        clearTimeout(releaseTimer);
      }

    };

  }, [
    animated,
    safeSpeed,
    releaseDuration,
    nextCycleDuration,
  ]);


  /* =======================================================
     SHARED SHAPE STYLE
     ======================================================= */

  const pathStyle: CSSProperties = {
    fill: currentColor,
    stroke: "none",
    strokeWidth: 0,
    transition: `fill ${colorDuration}ms ease`,
  };


  /* =======================================================
     SVG ROOT STYLE
     ======================================================= */

  const rootStyle: CSSProperties = {

    display: "inline-block",

    width: size,

    height: size,

    flexShrink: 0,

    overflow: "visible",

    verticalAlign: "middle",

    filter: glow
      ? "drop-shadow(0 0 8px hsl(147 100% 26% / 0.25))"
      : "none",

    ...style,

  };


  /* =======================================================
     ARM VISIBILITY AND TRANSFORM
     ======================================================= */

  function getArmStyle(
    edge: Edge
  ): CSSProperties {

    const visible =
      puzzle.visibleArms.includes(edge);

    const isVertical =
      edge === 0 || edge === 2;

    return {

      transformOrigin: ARM_ORIGINS[edge],

      transform: visible
        ? "scale(1)"
        : isVertical
          ? "scaleY(.04)"
          : "scaleX(.04)",

      opacity: visible ? 1 : 0,

      pointerEvents: "none",

      transition: `
        transform ${armDuration}ms cubic-bezier(.2, 1.5, .35, 1),
        opacity ${180 / safeSpeed}ms ease,
        fill ${colorDuration}ms ease
      `,

    };

  }


  /* =======================================================
     RENDER
     ======================================================= */

  return (

    <>

      <style>
        {`

          @keyframes ugPuzzleBreathe-${animationId} {

            0%, 100% {
              transform: scale(1);
            }

            35% {
              transform: scale(.97);
            }

            70% {
              transform: scale(1.035);
            }

          }


          @keyframes ugPuzzleRelease-${animationId} {

            0% {
              transform: scale(.86);
            }

            45% {
              transform: scale(1.09);
            }

            75% {
              transform: scale(.93);
            }

            100% {
              transform: scale(1);
            }

          }


          @keyframes ugPuzzleGlow-${animationId} {

            0%, 100% {
              filter: drop-shadow(
                0 0 5px hsl(147 100% 26% / 0.25)
              );
            }

            50% {
              filter: drop-shadow(
                0 0 15px hsl(147 100% 26% / 0.45)
              );
            }

          }

        `}
      </style>


      <svg

        {...svgProps}

        viewBox="0 0 160 160"

        width={size}

        height={size}

        xmlns="http://www.w3.org/2000/svg"

        role="img"

        aria-label={ariaLabel}

        className={className}

        style={rootStyle}

      >

        {/* ================================================
            BREATHING LAYER
            ================================================ */}

        <g
          style={{

            transformBox: "view-box",

            transformOrigin: "80px 80px",

            animation: !animated
              ? "none"
              : releasing
                ? `ugPuzzleRelease-${animationId} ${releaseDuration}ms ease-out`
                : `ugPuzzleBreathe-${animationId} ${1400 / safeSpeed}ms ease-in-out infinite`,

          }}
        >

          {/* ================================================
              ROTATING PUZZLE ASSEMBLY
              ================================================ */}

          <g
            style={{

              transformBox: "view-box",

              transformOrigin: "80px 80px",

              transform: `rotate(${puzzle.rotation}deg)`,

              transition: animated
                ? `transform ${rotationDuration}ms cubic-bezier(.3, .8, .3, 1)`
                : "none",

            }}
          >

            {/* ============================================
                CENTRE SQUARE
                ============================================ */}

            <path

              d={centerPath}

              fill={currentColor}

              stroke="none"

              strokeWidth={0}

              style={pathStyle}

            />


            {/* ============================================
                FOUR CONDITIONAL ARMS
                ============================================ */}

            {ALL_EDGES.map(edge => (

              <path

                key={edge}

                d={ARM_PATHS[edge]}

                fill={currentColor}

                stroke="none"

                strokeWidth={0}

                style={{

                  ...pathStyle,

                  ...getArmStyle(edge),

                }}

              />

            ))}

          </g>

        </g>

      </svg>

    </>

  );

}


/* =========================================================
   DEFAULT EXPORT
   ========================================================= */

export default UGConnectPuzzleSync;
