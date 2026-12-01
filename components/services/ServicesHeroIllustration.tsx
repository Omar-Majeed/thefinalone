import type { ReactNode } from "react";
import styles from "./ServicesHeroIllustration.module.css";

/**
 * Isometric scene for the /services hero: web, mobile, AI and growth, each
 * connected to a central backend. Drawn from plain coordinates so it stays
 * crisp at any size and needs no image request. Motion is CSS only.
 */

type Point = readonly [x: number, y: number, z?: number];
type Faces = { top: string; left: string; right: string };

const UNIT = 50;

/** Projects a point in the scene onto the flat SVG canvas. */
function project([x, y, z = 0]: Point) {
  return {
    x: ((x - y) * 0.866 * UNIT).toFixed(1),
    y: (((x + y) * 0.5 - z) * UNIT).toFixed(1),
  };
}

const TILE: Faces = { top: "#ffffff", left: "#dde8db", right: "#c9d9c6" };
const NAVY: Faces = { top: "#2b3a52", left: "#1b2638", right: "#131c2b" };
const GREEN: Faces = { top: "#7fd070", left: "#5abb4a", right: "#48953b" };
const PALE: Faces = { top: "#eef6ec", left: "#d5e6d1", right: "#bfd6ba" };
const GLOW = "#c6f7ba";

type Animated = { className?: string; delay?: number };

const delayStyle = (delay?: number) =>
  delay === undefined ? undefined : { animationDelay: `${delay}s` };

function Poly({ points, fill, className, delay }: Animated & { points: Point[]; fill: string }) {
  return (
    <polygon
      points={points
        .map(project)
        .map((p) => `${p.x},${p.y}`)
        .join(" ")}
      fill={fill}
      className={className}
      style={delayStyle(delay)}
    />
  );
}

function Line({ from, to, className, delay }: Animated & { from: Point; to: Point }) {
  const a = project(from);
  const b = project(to);
  return (
    <line
      x1={a.x}
      y1={a.y}
      x2={b.x}
      y2={b.y}
      pathLength={100}
      className={className}
      style={delayStyle(delay)}
    />
  );
}

/** Flat rectangle lying on a surface at height z. */
const flat = (x1: number, x2: number, y1: number, y2: number, z: number): Point[] => [
  [x1, y1, z],
  [x2, y1, z],
  [x2, y2, z],
  [x1, y2, z],
];

/** Upright rectangle on a plane facing lower right. */
const facingRight = (x: number, y1: number, y2: number, z1: number, z2: number): Point[] => [
  [x, y1, z1],
  [x, y2, z1],
  [x, y2, z2],
  [x, y1, z2],
];

/** Upright rectangle on a plane facing lower left. */
const facingLeft = (y: number, x1: number, x2: number, z1: number, z2: number): Point[] => [
  [x1, y, z1],
  [x2, y, z1],
  [x2, y, z2],
  [x1, y, z2],
];

function Box({
  at: [x, y, z],
  size: [w, d, h],
  faces,
}: {
  at: [number, number, number];
  size: [number, number, number];
  faces: Faces;
}) {
  return (
    <>
      <Poly fill={faces.left} points={facingLeft(y + d, x, x + w, z, z + h)} />
      <Poly fill={faces.right} points={facingRight(x + w, y, y + d, z, z + h)} />
      <Poly fill={faces.top} points={flat(x, x + w, y, y + d, z + h)} />
    </>
  );
}

const BASE = 0.22; // tile thickness: everything on a tile starts at this height

function Tile({
  x,
  y,
  size = 2.6,
  children,
}: {
  x: number;
  y: number;
  size?: number;
  children: ReactNode;
}) {
  return (
    <g>
      <Box at={[x, y, 0]} size={[size, size, BASE]} faces={TILE} />
      {children}
    </g>
  );
}

/** One pulse of light per connection, 1.2s apart. The glow uses the same delay. */
const WEB = 0;
const GROWTH = 1.2;
const AI = 2.4;
const MOBILE = 3.6;

const LINKS: { from: Point; to: Point; delay: number }[] = [
  { from: [3.6, 5], to: [2.3, 5], delay: WEB },
  { from: [5, 3.6], to: [5, 2.3], delay: GROWTH },
  { from: [6.4, 5], to: [7.7, 5], delay: AI },
  { from: [5, 6.4], to: [5, 7.7], delay: MOBILE },
];

const GRID = Array.from({ length: 11 }, (_, i) => i);
const BARS = [0.7, 1.15, 1.6, 2.2];
const SCREEN = 1.065; // front of the upright web screen
const PHONE = 0.421; // top of the phone

/** Growth: rising chart */
function GrowthDevice() {
  return (
    <Tile x={3.7} y={-0.3}>
      {BARS.map((height, i) => (
        <Box
          key={height}
          at={[4.05 + i * 0.52, 0.8, BASE]}
          size={[0.36, 0.5, height]}
          faces={i === BARS.length - 1 ? GREEN : PALE}
        />
      ))}
      <Poly points={flat(5.61, 5.97, 0.8, 1.3, BASE + 2.2)} fill={GLOW} className={styles.glow} delay={GROWTH} />
    </Tile>
  );
}

/** Web: upright screen */
function WebDevice() {
  return (
    <Tile x={-0.3} y={3.7}>
      <Box at={[0.8, 4.75, BASE]} size={[0.4, 0.5, 0.35]} faces={NAVY} />
      <Box at={[0.9, 3.9, 0.5]} size={[0.16, 2.2, 1.75]} faces={NAVY} />
      <Poly points={facingRight(SCREEN, 4.02, 5.98, 0.62, 2.13)} fill="#f7fbf6" />
      <Poly points={facingRight(SCREEN, 4.2, 5.8, 1.75, 1.95)} fill="#5abb4a" />
      <Poly points={facingRight(SCREEN, 4.2, 5.8, 1.75, 1.95)} fill={GLOW} className={styles.glow} delay={WEB} />
      <Poly points={facingRight(SCREEN, 4.2, 4.78, 0.8, 1.56)} fill="#cfe7c9" />
      <Poly points={facingRight(SCREEN, 4.95, 5.8, 1.42, 1.56)} fill="#9fb0a0" />
      <Poly points={facingRight(SCREEN, 4.95, 5.8, 1.14, 1.28)} fill="#c9d6c8" />
      <Poly points={facingRight(SCREEN, 5.35, 5.8, 0.8, 1)} fill="#2b3a52" />
    </Tile>
  );
}

/** Backend: server stack */
function BackendDevice() {
  return (
    <Tile x={3.6} y={3.6} size={2.8}>
      {[0, 1, 2].map((level) => {
        const z = BASE + 0.12 + level * 0.7;
        return (
          <g key={level}>
            <Box at={[4.1, 4.1, z]} size={[1.8, 1.8, 0.54]} faces={NAVY} />
            <Poly
              points={facingLeft(5.901, 4.28, 4.44, z + 0.2, z + 0.36)}
              fill="#5abb4a"
              className={styles.led}
              delay={level * 0.8}
            />
            <Poly points={facingLeft(5.901, 4.54, 4.7, z + 0.2, z + 0.36)} fill="#43546f" />
            <Poly points={facingLeft(5.901, 4.8, 4.96, z + 0.2, z + 0.36)} fill="#43546f" />
            <Poly points={facingRight(5.901, 4.4, 5.6, z + 0.23, z + 0.32)} fill="#34445c" />
          </g>
        );
      })}
      <Box at={[4.45, 4.45, 2.28]} size={[1.1, 1.1, 0.16]} faces={GREEN} />
    </Tile>
  );
}

/** AI: chip */
function AiDevice() {
  return (
    <Tile x={7.7} y={3.7}>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Box at={[8, 4.35 + i * 0.4, BASE]} size={[2, 0.14, 0.1]} faces={PALE} />
          <Box at={[8.32 + i * 0.4, 4, BASE]} size={[0.14, 2, 0.1]} faces={PALE} />
        </g>
      ))}
      <Box at={[8.28, 4.28, BASE]} size={[1.44, 1.44, 0.34]} faces={NAVY} />
      <Box at={[8.65, 4.65, 0.56]} size={[0.7, 0.7, 0.1]} faces={GREEN} />
      <Poly points={flat(8.65, 9.35, 4.65, 5.35, 0.66)} fill={GLOW} className={styles.glow} delay={AI} />
    </Tile>
  );
}

/** Mobile: phone */
function MobileDevice() {
  return (
    <Tile x={3.7} y={7.7}>
      <Box at={[4.35, 7.9, BASE]} size={[1.3, 2.2, 0.2]} faces={NAVY} />
      <Poly points={flat(4.45, 5.55, 8.02, 9.98, PHONE)} fill="#f7fbf6" />
      <Poly points={flat(4.58, 5.42, 8.16, 8.65, PHONE)} fill="#5abb4a" />
      <Poly points={flat(4.58, 5.42, 8.16, 8.65, PHONE)} fill={GLOW} className={styles.glow} delay={MOBILE} />
      <Poly points={flat(4.58, 4.96, 8.8, 9.2, PHONE)} fill="#cfe7c9" />
      <Poly points={flat(5.04, 5.42, 8.8, 9.2, PHONE)} fill="#cfe7c9" />
      <Poly points={flat(4.58, 5.42, 9.34, 9.48, PHONE)} fill="#c9d6c8" />
      <Poly points={flat(4.58, 5.2, 9.6, 9.74, PHONE)} fill="#c9d6c8" />
    </Tile>
  );
}

export function ServicesHeroIllustration() {
  return (
    <svg
      viewBox="-300 -20 600 470"
      aria-hidden="true"
      focusable="false"
      className={styles.scene}
    >
      {GRID.map((i) => (
        <g key={i}>
          <Line from={[i, 0]} to={[i, 10]} className={styles.grid} />
          <Line from={[0, i]} to={[10, i]} className={styles.grid} />
        </g>
      ))}

      {LINKS.map((link) => (
        <g key={link.delay}>
          <Line from={link.from} to={link.to} className={styles.link} />
          <Line from={link.from} to={link.to} className={styles.pulse} delay={link.delay} />
        </g>
      ))}

      <GrowthDevice />
      <WebDevice />
      <BackendDevice />
      <AiDevice />
      <MobileDevice />
    </svg>
  );
}

const GROUP_ART = {
  build: { viewBox: "-290 0 233 222", Device: WebDevice },
  "design-ai": { viewBox: "57 203 233 222", Device: AiDevice },
  grow: { viewBox: "57 0 233 222", Device: GrowthDevice },
};

/** One device from the hero scene, used beside its service group. */
export function ServiceGroupArt({ group }: { group: keyof typeof GROUP_ART }) {
  const { viewBox, Device } = GROUP_ART[group];
  return (
    <svg viewBox={viewBox} aria-hidden="true" focusable="false" className={styles.art}>
      <Device />
    </svg>
  );
}
