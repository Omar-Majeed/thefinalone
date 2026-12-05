"use client";

import { useRef } from "react";
import { motion, useInView, useTransform, type MotionValue } from "framer-motion";
import {
  at,
  Box,
  facingRight,
  flat,
  GLOW,
  GREEN,
  NAVY,
  Poly,
  SOFT,
  TILE,
  type Faces,
} from "@/components/ui/iso";
import { cn } from "@/lib/utils";
import styles from "./AboutScenes.module.css";

function Scene({ viewBox, label, children, className }: { viewBox: string; label: string; children: React.ReactNode; className?: string }) {
  return (
    <svg viewBox={viewBox} role="img" aria-label={label} className={cn(styles.scene, className)}>
      {children}
    </svg>
  );
}

const STEP = 2.6;
const HEIGHTS = [0, 0.7, 1.4, 2.1];
const SLAB = 0.35;

/* --------------------------------------------------------------- hero */

/** Four rising steps; a green block climbs them, over and over. */
export function ForwardScene() {
  // Packet stops: the front-right corner area of each step's top.
  const stops = HEIGHTS.map((h, i) => at([1.55, -i * STEP + 1.55, h + SLAB]));
  const frames = stops
    .map((p, i) => {
      const pct = (i / (stops.length - 1)) * 70;
      const hop = i > 0 ? `${pct - 70 / (stops.length - 1) / 2}% { transform: translate(${(stops[i - 1].x + p.x) / 2}px, ${Math.min(stops[i - 1].y, p.y) - 34}px) }` : "";
      return `${hop} ${pct}% { transform: translate(${p.x}px, ${p.y}px); opacity: 1 }`;
    })
    .join(" ");
  const last = stops[stops.length - 1];
  const keyframes = `@keyframes about-packet { ${frames} 82% { transform: translate(${last.x}px, ${last.y - 10}px); opacity: 0 } 100% { transform: translate(${stops[0].x}px, ${stops[0].y}px); opacity: 0 } }`;

  return (
    <Scene viewBox="-130 -400 600 520" label="A block climbing four rising steps">
      <style>{keyframes}</style>
      {[3, 2, 1, 0].map((i) => {
        const y = -i * STEP;
        const h = HEIGHTS[i];
        const top = h + SLAB;
        return (
          <g key={i} className={styles.float} style={{ animationDelay: `${i * 0.4}s` }}>
            <Poly points={flat(0.2, 2.6, y + 0.2, y + 2.6, -0.6)} fill="rgba(17,24,39,0.06)" />
            <Box at={[0, y, h]} size={[2.4, 2.4, SLAB]} faces={i === 3 ? SOFT : TILE} />
            {i === 0 && (
              <>
                <Box at={[0.25, y + 0.25, top]} size={[0.16, 1.4, 0.9]} faces={NAVY} />
                <Poly points={facingRight(0.411, y + 0.35, y + 1.55, top + 0.12, top + 0.8)} fill="#f7fbf6" />
                <Poly points={facingRight(0.411, y + 0.45, y + 1.45, top + 0.6, top + 0.72)} fill="#5abb4a" />
              </>
            )}
            {i === 1 && <Box at={[0.25, y + 0.25, top]} size={[0.9, 0.9, 0.9]} faces={NAVY} />}
            {i === 2 &&
              [0, 1].map((level) => (
                <Box key={level} at={[0.25, y + 0.25, top + level * 0.5]} size={[1, 1, 0.42]} faces={NAVY} />
              ))}
            {i === 3 &&
              [0.5, 0.9, 1.4].map((bar, b) => (
                <Box key={bar} at={[0.25 + b * 0.42, y + 0.3, top]} size={[0.3, 0.4, bar]} faces={b === 2 ? GREEN : NAVY} />
              ))}
          </g>
        );
      })}
      <g
        className="motion-safe:[animation:about-packet_6s_cubic-bezier(0.45,0,0.55,1)_infinite]"
        style={{ transform: `translate(${stops[0].x}px, ${stops[0].y}px)` }}
      >
        <Box at={[-0.28, -0.28, 0]} size={[0.56, 0.56, 0.56]} faces={GREEN} />
      </g>
    </Scene>
  );
}

/* --------------------------------------------------------------- who we are */

function Person({ x, y, faces }: { x: number; y: number; faces: Faces }) {
  return (
    <>
      <Box at={[x, y, 0.25]} size={[0.62, 0.62, 0.95]} faces={faces} />
      <Box at={[x + 0.1, y + 0.1, 1.28]} size={[0.42, 0.42, 0.42]} faces={faces} />
    </>
  );
}

/** Engineers, designers and growth strategists at one shared screen. */
export function TeamScene() {
  const rows = [
    [0.55, 2.0, 1.95, 2.25],
    [0.9, 2.0, 1.55, 1.75],
    [0.9, 1.4, 1.15, 1.35],
  ];
  return (
    <Scene viewBox="-250 -40 500 360" label="Three people working together at a shared screen">
      <Box at={[0, 0, 0]} size={[6, 4.4, 0.25]} faces={TILE} />
      <Box at={[0.4, 0.5, 0.25]} size={[0.2, 3.4, 2.4]} faces={NAVY} />
      <Poly points={facingRight(0.601, 0.7, 3.7, 0.45, 2.5)} fill="#f7fbf6" />
      {rows.map(([y1, y2, z1, z2], i) => (
        <g key={i}>
          <Poly points={facingRight(0.601, 0.9 + y1 - 0.55, 0.9 + y2, z1, z2)} fill={i === 0 ? "#5abb4a" : "#cfe7c9"} />
          <Poly points={facingRight(0.601, 0.9 + y1 - 0.55, 0.9 + y2, z1, z2)} fill={GLOW} className={styles.glow} delay={i * 1.6} />
        </g>
      ))}
      <Box at={[1.9, 0.9, 0.25]} size={[1.6, 2.6, 0.5]} faces={SOFT} />
      <Person x={4.2} y={0.6} faces={NAVY} />
      <Person x={4.5} y={1.95} faces={GREEN} />
      <Person x={4.2} y={3.3} faces={NAVY} />
    </Scene>
  );
}

/* --------------------------------------------------------------- mindset */

/** Five pedestals, one per principle. The active one rises and turns green. */
export function PrinciplesScene({ active }: { active: number }) {
  const objects = [
    (f: Faces) => (
      <>
        <Box at={[0.35, 0.35, 0.25]} size={[0.5, 0.5, 0.5]} faces={f} />
        <Box at={[0.95, 0.35, 0.25]} size={[0.5, 0.5, 0.5]} faces={f} />
        <Box at={[0.65, 0.65, 0.75]} size={[0.5, 0.5, 0.5]} faces={f} />
      </>
    ),
    (f: Faces) => <Box at={[0.6, 0.6, 0.25]} size={[0.6, 0.6, 1.9]} faces={f} />,
    (f: Faces) => <Box at={[0.5, 0.3, 0.25]} size={[0.16, 1.2, 1.1]} faces={f} />,
    (f: Faces) => (
      <>
        <Box at={[0.3, 0.3, 0.25]} size={[1.2, 1.2, 0.4]} faces={f} />
        <Box at={[0.45, 0.45, 0.65]} size={[0.9, 0.9, 0.4]} faces={f} />
        <Box at={[0.6, 0.6, 1.05]} size={[0.6, 0.6, 0.4]} faces={f} />
      </>
    ),
    (f: Faces) => (
      <>
        {[0.5, 0.95, 1.5].map((h, b) => (
          <Box key={h} at={[0.3 + b * 0.42, 0.6, 0.25]} size={[0.32, 0.5, h]} faces={f} />
        ))}
      </>
    ),
  ];
  return (
    <Scene viewBox="-120 -110 560 400" label="Five pedestals, one for each principle">
      {objects.map((draw, i) => {
        const x = i * 2.1;
        const on = i === active;
        return (
          <g key={i} className={styles.lift} style={{ transform: `translateY(${on ? -16 : 0}px)` }}>
            <g transform={`translate(${at([x, 0, 0]).x} ${at([x, 0, 0]).y})`}>
              <Box at={[0, 0, 0]} size={[1.8, 1.8, 0.25]} faces={on ? SOFT : TILE} />
              {draw(on ? GREEN : NAVY)}
            </g>
          </g>
        );
      })}
    </Scene>
  );
}

/* --------------------------------------------------------------- philosophy */

const LAYER_FACES = [NAVY, SOFT, NAVY, GREEN];

/** Four layers that settle into a stack as the matching lines scroll in. */
export function LayersScene({ progress, ranges }: { progress: MotionValue<number>; ranges: [number, number][] }) {
  return (
    <Scene viewBox="-200 -170 400 400" label="Four layers stacking into one system">
      {LAYER_FACES.map((faces, i) => (
        <Layer key={i} faces={faces} z={i * 0.85} progress={progress} range={ranges[i]} />
      ))}
    </Scene>
  );
}

function Layer({ faces, z, progress, range }: { faces: Faces; z: number; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [-36, 0]);
  return (
    <motion.g style={{ opacity, y }}>
      <Box at={[0, 0, z]} size={[4, 4, 0.4]} faces={faces} />
    </motion.g>
  );
}

/* --------------------------------------------------------------- proof */

/** Bars that grow from the floor when the section comes into view. */
export function GrowthScene() {
  const ref = useRef<SVGSVGElement>(null);
  const grown = useInView(ref, { once: true, amount: 0.5 });
  const bars = [0.8, 1.4, 2.0, 2.8];
  return (
    <svg ref={ref} viewBox="-200 -150 420 360" role="img" aria-label="Bars growing taller" className={cn(styles.scene, grown && styles.grown)}>
      <Box at={[0, 0, 0]} size={[5.2, 2.6, 0.25]} faces={TILE} />
      {bars.map((h, i) => (
        <g key={h} className={styles.rise} style={{ transitionDelay: `${i * 0.15}s` }}>
          <Box at={[0.4 + i * 1.2, 0.7, 0.25]} size={[0.8, 1.2, h]} faces={i === bars.length - 1 ? GREEN : i === 2 ? SOFT : NAVY} />
        </g>
      ))}
      <Poly points={flat(4, 4.8, 0.7, 1.9, 3.05)} fill={GLOW} className={styles.glow} />
    </svg>
  );
}

/* --------------------------------------------------------------- process */

const PATH: [number, number][] = [
  [0, 0],
  [2.3, 0],
  [4.6, 0],
  [4.6, 2.5],
  [2.3, 2.5],
  [0, 2.5],
];

/** Six tiles in the order of the process. Done ones turn pale, the current one rises. */
export function ProcessScene({ active }: { active: number }) {
  const order = [0, 1, 2, 5, 4, 3]; // back to front
  return (
    <Scene viewBox="-170 -70 480 330" label="Six steps of the delivery process">
      {order.map((i) => {
        const [x, y] = PATH[i];
        const on = i === active;
        const done = i < active;
        return (
          <g key={i} className={styles.lift} style={{ transform: `translateY(${on ? -18 : 0}px)` }}>
            <Box at={[x, y, 0]} size={[1.9, 1.9, on ? 0.55 : 0.3]} faces={on ? GREEN : done ? SOFT : TILE} />
            {on && <Box at={[x + 0.6, y + 0.6, 0.55]} size={[0.7, 0.7, 0.7]} faces={NAVY} />}
          </g>
        );
      })}
    </Scene>
  );
}
