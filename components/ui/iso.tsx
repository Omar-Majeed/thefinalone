/**
 * Isometric drawing kit shared by the services hero and the About page.
 * Everything is plain SVG from coordinates: crisp at any size, no images.
 */

export type Point = readonly [x: number, y: number, z?: number];
export type Faces = { top: string; left: string; right: string };

export const UNIT = 50;

/** Projects a point in the scene onto the flat SVG canvas. */
export function project([x, y, z = 0]: Point) {
  return {
    x: ((x - y) * 0.866 * UNIT).toFixed(1),
    y: (((x + y) * 0.5 - z) * UNIT).toFixed(1),
  };
}

/** Same as project, as numbers, for positioning moving parts. */
export function at(point: Point) {
  const p = project(point);
  return { x: Number(p.x), y: Number(p.y) };
}

export const TILE: Faces = { top: "#ffffff", left: "#dde8db", right: "#c9d9c6" };
export const NAVY: Faces = { top: "#2b3a52", left: "#1b2638", right: "#131c2b" };
export const GREEN: Faces = { top: "#7fd070", left: "#5abb4a", right: "#48953b" };
export const PALE: Faces = { top: "#eef6ec", left: "#d5e6d1", right: "#bfd6ba" };
export const SOFT: Faces = { top: "#cfe9c8", left: "#b2d9a8", right: "#9bc98f" };
export const GLOW = "#c6f7ba";

type Animated = { className?: string; delay?: number };

const delayStyle = (delay?: number) =>
  delay === undefined ? undefined : { animationDelay: `${delay}s` };

export function Poly({ points, fill, className, delay }: Animated & { points: Point[]; fill: string }) {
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

export function Line({ from, to, className, delay }: Animated & { from: Point; to: Point }) {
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
export const flat = (x1: number, x2: number, y1: number, y2: number, z: number): Point[] => [
  [x1, y1, z],
  [x2, y1, z],
  [x2, y2, z],
  [x1, y2, z],
];

/** Upright rectangle on a plane facing lower right. */
export const facingRight = (x: number, y1: number, y2: number, z1: number, z2: number): Point[] => [
  [x, y1, z1],
  [x, y2, z1],
  [x, y2, z2],
  [x, y1, z2],
];

/** Upright rectangle on a plane facing lower left. */
export const facingLeft = (y: number, x1: number, x2: number, z1: number, z2: number): Point[] => [
  [x1, y, z1],
  [x2, y, z1],
  [x2, y, z2],
  [x1, y, z2],
];

export function Box({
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
