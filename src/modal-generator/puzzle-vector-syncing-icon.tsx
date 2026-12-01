
import React, {
  CSSProperties,
  SVGProps,
  useEffect,
  useId,
  useMemo,
  useState
} from "react";

export interface UGConnectPuzzleSyncProps
  extends Omit<SVGProps<SVGSVGElement>, "color"> {
  size?: number | string;
  color?: string;
  speed?: number;
  animated?: boolean;
  glow?: boolean;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
  ariaLabel?: string;
}

type Edge = 0 | 1 | 2 | 3;

const DNA_COLORS = [
  "hsl(147 100% 26%)",
  "hsl(357 84% 50%)",
  "hsl(45 100% 50%)",
  "hsl(150 12% 96%)",
  "hsl(160 28% 5%)"
];

const ARM_PATHS = [
  `
    M64 40
    C60 25 69 12 81 12
    C93 12 102 25 98 40
    Z
  `,
  `
    M124 63
    C140 60 152 69 152 80
    C152 91 140 100 124 97
    Z
  `,
  `
    M64 120
    C60 135 69 148 81 148
    C93 148 102 135 98 120
    Z
  `,
  `
    M38 63
    C22 60 10 69 10 80
    C10 91 22 100 38 97
    Z
  `
];

function shuffleEdges(): Edge[] {
  const edges: Edge[] = [0, 1, 2, 3];

  for (let i = edges.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [edges[i], edges[j]] = [edges[j], edges[i]];
  }

  return edges;
}

function createPuzzlePath(
  selectedEdges: Edge[]
): string {
  const hasTop = selectedEdges.includes(0);
  const hasRight = selectedEdges.includes(1);
  const hasBottom = selectedEdges.includes(2);
  const hasLeft = selectedEdges.includes(3);

  let d = "M42 35";

  // TOP FACE
  d += hasTop
    ? `
      H64
      C64 35 64 51 81 51
      C98 51 98 35 98 35
      H120
    `
    : " H120";

  // TOP RIGHT CORNER
  d += " Q130 35 130 45";

  // RIGHT FACE
  d += hasRight
    ? `
      V63
      C130 63 114 63 114 80
      C114 97 130 97 130 97
      V115
    `
    : " V115";

  // BOTTOM RIGHT CORNER
  d += " Q130 125 120 125";

  // BOTTOM FACE
  d += hasBottom
    ? `
      H98
      C98 125 98 109 81 109
      C64 109 64 125 64 125
      H42
    `
    : " H42";

  // BOTTOM LEFT CORNER
  d += " Q32 125 32 115";

  // LEFT FACE
  d += hasLeft
    ? `
      V97
      C32 97 48 97 48 80
      C48 63 32 63 32 63
      V45
    `
    : " V45";

  // TOP LEFT CORNER
  d += " Q32 35 42 35 Z";

  return d.replace(/\s+/g, " ").trim();
}

interface PuzzleState {
  curvedEdges: Edge[];
  visibleArms: Edge[];
  colorIndex: number;
  rotation: number;
}

function createNextPuzzleState(
  previous: PuzzleState
): PuzzleState {
  const curveCounts = [1, 2, 3, 4].filter(
    count => count !== previous.curvedEdges.length
  );

  const curveCount =
    curveCounts[
      Math.floor(Math.random() * curveCounts.length)
    ];

  const shuffled = shuffleEdges();

  const curvedEdges = shuffled.slice(
    0,
    curveCount
  );

  const cleanEdges = ([0, 1, 2, 3] as Edge[]).filter(
    edge => !curvedEdges.includes(edge)
  );

  const shuffledClean = [...cleanEdges].sort(
    () => Math.random() - 0.5
  );

  const armCount =
    cleanEdges.length === 0
      ? 0
      : Math.floor(
          Math.random() * cleanEdges.length
        ) + 1;

  const visibleArms =
    shuffledClean.slice(0, armCount);

  return {
    curvedEdges,
    visibleArms,
    colorIndex:
      (previous.colorIndex + 1) % DNA_COLORS.length,
    rotation:
      previous.rotation +
      (Math.random() < 0.5 ? 90 : -90)
  };
}

const INITIAL_STATE: PuzzleState = {
  curvedEdges: [0],
  visibleArms: [1, 2, 3],
  colorIndex: 1,
  rotation: 0
};

export function UGConnectPuzzleSync({
  size = 48,
  color,
  speed = 1,
  animated = true,
  glow = true,
  className,
  style,
  onClick,
  ariaLabel = "UG Connect syncing",
  ...svgProps
}: UGConnectPuzzleSyncProps) {

  const reactId = useId();

  const [puzzle, setPuzzle] =
    useState<PuzzleState>(INITIAL_STATE);

  const [release, setRelease] =
    useState(false);

  const safeSpeed = Math.max(0.1, speed);

  const timing = useMemo(() => ({
    arm: 250 / safeSpeed,
    rotation: 350 / safeSpeed,
    color: 500 / safeSpeed,
    release: 400 / safeSpeed,
    cycle: 750 / safeSpeed
  }), [safeSpeed]);

  useEffect(() => {
    if (!animated) return;

    let mounted = true;
    let cycleTimer: ReturnType<typeof setTimeout>;
    let releaseTimer: ReturnType<typeof setTimeout>;

    const runCycle = () => {
      if (!mounted) return;

      setRelease(false);

      requestAnimationFrame(() => {
        if (!mounted) return;

        setRelease(true);

        setPuzzle(previous =>
          createNextPuzzleState(previous)
        );
      });

      cycleTimer = setTimeout(
        runCycle,
        timing.cycle + Math.random() * (250 / safeSpeed)
      );
    };

    cycleTimer = setTimeout(
      runCycle,
      timing.cycle
    );

    releaseTimer = setTimeout(() => {
      if (mounted) setRelease(false);
    }, timing.release);

    return () => {
      mounted = false;
      clearTimeout(cycleTimer);
      clearTimeout(releaseTimer);
    };
  }, [animated, timing, safeSpeed]);

  useEffect(() => {
    if (!animated) {
      setRelease(false);
    }
  }, [animated]);

  const currentColor =
    color ?? DNA_COLORS[puzzle.colorIndex];

  const centerPath = useMemo(
    () => createPuzzlePath(puzzle.curvedEdges),
    [puzzle.curvedEdges]
  );

  const armOrigins = [
    "81px 39px",
    "124px 80px",
    "81px 121px",
    "38px 80px"
  ];

  const armTransforms = [
    "scaleY(.04)",
    "scaleX(.04)",
    "scaleY(.04)",
    "scaleX(.04)"
  ];

  const armStyles: CSSProperties[] = [
    {
      transformOrigin: armOrigins[0],
      transform: puzzle.visibleArms.includes(0)
        ? "scaleY(1)"
        : armTransforms[0]
    },
    {
      transformOrigin: armOrigins[1],
      transform: puzzle.visibleArms.includes(1)
        ? "scaleX(1)"
        : armTransforms[1]
    },
    {
      transformOrigin: armOrigins[2],
      transform: puzzle.visibleArms.includes(2)
        ? "scaleY(1)"
        : armTransforms[2]
    },
    {
      transformOrigin: armOrigins[3],
      transform: puzzle.visibleArms.includes(3)
        ? "scaleX(1)"
        : armTransforms[3]
    }
  ];

  const animationStyle = `
    @keyframes ugPuzzleBreathe-${reactId} {
      0%, 100% { transform: scale(1); }
      35% { transform: scale(.97); }
      70% { transform: scale(1.035); }
    }

    @keyframes ugPuzzleRelease-${reactId} {
      0% { transform: scale(.86); }
      45% { transform: scale(1.09); }
      75% { transform: scale(.93); }
      100% { transform: scale(1); }
    }

    @keyframes ugPuzzleGlow-${reactId} {
      0%, 100% {
        filter: drop-shadow(0 0 5px var(--ug-puzzle-glow));
      }
      50% {
        filter: drop-shadow(0 0 15px var(--ug-puzzle-glow-strong));
      }
    }
  `;

  const rootStyle: CSSProperties = {
    width: size,
    height: size,
    display: "inline-block",
    flexShrink: 0,
    overflow: "visible",
    verticalAlign: "middle",
    cursor: onClick ? "pointer" : undefined,
    "--ug-puzzle-glow": glow
      ? "hsl(147 100% 26% / 0.25)"
      : "transparent",
    "--ug-puzzle-glow-strong": glow
      ? "hsl(147 100% 26% / 0.45)"
      : "transparent",
    ...style
  } as CSSProperties;

  const commonPathStyle: CSSProperties = {
    fill: currentColor,
    stroke: "none",
    strokeWidth: 0,
    transition: `fill ${timing.color}ms ease`
  };

  return (
    <>
      <style>{animationStyle}</style>

      <svg
        {...svgProps}
        viewBox="0 0 160 160"
        width={size}
        height={size}
        xmlns="http://www.w3.org/2000/svg"
        role={onClick ? "button" : "img"}
        aria-label={ariaLabel}
        aria-hidden={svgProps["aria-hidden"]}
        className={className}
        style={rootStyle}
        onClick={onClick}
      >
        <g
          style={{
            transformOrigin: "80px 80px",
            animation: animated
              ? `ugPuzzleBreathe-${reactId} 1.4s ease-in-out infinite`
              : "none"
          }}
        >
          <g
            style={{
              transformOrigin: "80px 80px",
              transform: `rotate(${puzzle.rotation}deg)`,
              transition: `transform ${timing.rotation}ms cubic-bezier(.3, .8, .3, 1)`
            }}
          >

            {/* CENTRE SQUARE */}
            <path
              d={centerPath}
              style={commonPathStyle}
            />

            {/* FOUR CONDITIONAL ARMS */}
            {ARM_PATHS.map((path, index) => {
              const edge = index as Edge;

              const visible =
                puzzle.visibleArms.includes(edge);

              return (
                <path
                  key={edge}
                  d={path}
                  style={{
                    ...commonPathStyle,
                    ...armStyles[index],
                    opacity: visible ? 1 : 0,
                    transition: `
                      transform ${timing.arm}ms cubic-bezier(.2, 1.5, .35, 1),
                      opacity ${180 / safeSpeed}ms ease,
                      fill ${timing.color}ms ease
                    `
                  }}
                />
              );
            })}

          </g>
        </g>

        {/* OUTER GLOW */}
        {glow && (
          <style>{`
            svg[aria-label="${ariaLabel}"] {
              filter: drop-shadow(0 0 8px var(--ug-puzzle-glow));
            }
          `}</style>
        )}
      </svg>
    </>
  );
}

export default UGConnectPuzzleSync;
