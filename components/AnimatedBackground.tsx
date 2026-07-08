"use client";

import { useEffect, useMemo, useRef } from "react";

const WIDTH = 1700;
const HEIGHT = 1050;

type IslandLine = {
  kind: "island";
  index: number;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  level: number;
  phase: number;
  skew: number;
};
type DriftLine = { kind: "drift"; index: number; baseY: number; phase: number; amplitude: number };
type Line = IslandLine | DriftLine;

function smoothPath(points: Array<[number, number]>, close = false) {
  if (points.length < 2) return "";
  const path = [`M ${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`];

  for (let i = 0; i < points.length - 1; i += 1) {
    const previous = points[Math.max(0, i - 1)];
    const current = points[i];
    const next = points[i + 1];
    const after = points[Math.min(points.length - 1, i + 2)];
    const cp1x = current[0] + (next[0] - previous[0]) / 6;
    const cp1y = current[1] + (next[1] - previous[1]) / 6;
    const cp2x = next[0] - (after[0] - current[0]) / 6;
    const cp2y = next[1] - (after[1] - current[1]) / 6;
    path.push(`C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${next[0].toFixed(1)} ${next[1].toFixed(1)}`);
  }

  if (close) path.push("Z");
  return path.join(" ");
}

function islandPath(line: IslandLine, time: number) {
  const points: Array<[number, number]> = [];
  const segments = 42;
  const levelScale = 1 - line.level * 0.13;
  const driftX = Math.sin(time * 0.07 + line.phase) * 7;
  const driftY = Math.cos(time * 0.06 + line.phase * 1.7) * 5;

  for (let i = 0; i <= segments; i += 1) {
    const angle = (Math.PI * 2 * i) / segments;
    const organic =
      Math.sin(angle * 2.1 + line.phase + time * 0.2) * 15 +
      Math.cos(angle * 3.7 - line.phase * 0.8 + time * 0.15) * 9 +
      Math.sin(angle * 6.2 + time * 0.09 + line.index) * 4;
    const rx = Math.max(20, line.rx * levelScale + organic);
    const ry = Math.max(16, line.ry * levelScale + organic * 0.68);
    const skew = Math.sin(angle + line.skew) * line.skew * 12;
    const x = line.cx + driftX + Math.cos(angle) * rx + skew;
    const y = line.cy + driftY + Math.sin(angle) * ry + Math.cos(angle + line.skew) * line.skew * 10;
    points.push([x, y]);
  }

  return smoothPath(points, true);
}

function driftPath(line: DriftLine, time: number) {
  const points: Array<[number, number]> = [];
  for (let x = -190; x <= WIDTH + 190; x += 86) {
    const broad = Math.sin(x * 0.006 + line.phase + time * 0.09) * line.amplitude;
    const medium = Math.cos(x * 0.012 - line.phase * 0.7 + time * 0.11) * 18;
    const micro = Math.sin(x * 0.028 + line.index + time * 0.07) * 4;
    const diagonal = Math.sin((x + line.baseY) * 0.002 + line.phase) * 76;
    const y = line.baseY + broad + medium + micro + diagonal;
    points.push([x, y]);
  }
  return smoothPath(points);
}

function linePath(line: Line, time: number) {
  return line.kind === "island" ? islandPath(line, time) : driftPath(line, time);
}

export default function AnimatedBackground() {
  const refs = useRef<Array<SVGPathElement | null>>([]);
  const glowRefs = useRef<Array<SVGPathElement | null>>([]);
  const lines = useMemo<Line[]>(() => {
    const islands = [
      { cx: 85, cy: 130, rx: 155, ry: 94, count: 5, phase: 0.2, skew: 0.9 },
      { cx: 455, cy: 95, rx: 205, ry: 86, count: 6, phase: 1.1, skew: 0.45 },
      { cx: 935, cy: 150, rx: 142, ry: 176, count: 5, phase: 2.2, skew: 0.55 },
      { cx: 1390, cy: 178, rx: 190, ry: 118, count: 6, phase: 3.1, skew: 0.72 },
      { cx: 180, cy: 455, rx: 210, ry: 142, count: 6, phase: 4.0, skew: 0.35 },
      { cx: 650, cy: 470, rx: 156, ry: 112, count: 4, phase: 4.8, skew: 0.8 },
      { cx: 1125, cy: 545, rx: 246, ry: 150, count: 7, phase: 5.6, skew: 0.5 },
      { cx: 1615, cy: 520, rx: 150, ry: 214, count: 5, phase: 0.85, skew: 0.65 },
      { cx: 355, cy: 840, rx: 254, ry: 148, count: 6, phase: 1.65, skew: 0.4 },
      { cx: 860, cy: 895, rx: 180, ry: 96, count: 5, phase: 2.85, skew: 0.75 },
      { cx: 1345, cy: 875, rx: 260, ry: 126, count: 6, phase: 3.65, skew: 0.52 }
    ];

    const islandLines = islands.flatMap((island, islandIndex) =>
      Array.from({ length: island.count }, (_, level) => ({
        kind: "island" as const,
        index: islandIndex * 10 + level,
        cx: island.cx,
        cy: island.cy,
        rx: island.rx,
        ry: island.ry,
        level,
        phase: island.phase + level * 0.33,
        skew: island.skew
      }))
    );

    const driftLines = Array.from({ length: 13 }, (_, index) => ({
      kind: "drift" as const,
      index,
      baseY: -170 + index * 104 + (index % 3) * 28,
      phase: index * 0.74,
      amplitude: 42 + (index % 4) * 9
    }));

    return [...driftLines, ...islandLines];
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 768px)").matches;
    let frame = 0;
    let lastMobileFrame = 0;

    const renderLines = (time: number) => {
      lines.forEach((line, index) => {
        const nextPath = linePath(line, time);
        refs.current[index]?.setAttribute("d", nextPath);
        glowRefs.current[index]?.setAttribute("d", nextPath);
      });
    };

    const render = (now: number) => {
      if (mobile && now - lastMobileFrame < 50) {
        frame = window.requestAnimationFrame(render);
        return;
      }
      lastMobileFrame = now;
      const time = reducedMotion ? 0 : now / 1000;
      renderLines(time);
      frame = window.requestAnimationFrame(render);
    };

    if (reducedMotion) {
      renderLines(0);
      return;
    }

    frame = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [lines]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden bg-stone-50 transition-colors duration-500 dark:bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_52%_8%,rgba(255,255,255,0.78),transparent_34%),linear-gradient(180deg,#fbfbf8,#eeeeea)] transition-colors duration-500 dark:bg-[radial-gradient(circle_at_50%_3%,rgba(255,255,255,0.055),transparent_27%),linear-gradient(180deg,#020202,#000_58%,#020202)]" />
      <svg
        className="absolute inset-[-7%] h-[114%] w-[114%] text-black/18 transition-colors duration-500 dark:text-white/55"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <g className="opacity-80 dark:opacity-28" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3.2">
          {lines.map((line, index) => (
            <path
              key={`glow-${line.kind}-${line.index}`}
              ref={(node) => {
                glowRefs.current[index] = node;
              }}
              d={linePath(line, 0)}
              opacity={line.kind === "island" ? 0.2 : 0.1}
            />
          ))}
        </g>
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.35" className="dark:[stroke-width:1.45]">
          {lines.map((line, index) => (
            <path
              key={`${line.kind}-${line.index}`}
              ref={(node) => {
                refs.current[index] = node;
              }}
              d={linePath(line, 0)}
              opacity={line.kind === "island" ? 0.82 : 0.56}
            />
          ))}
        </g>
      </svg>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(248,248,244,0.18),rgba(248,248,244,0.54)_78%,rgba(248,248,244,0.82))] transition-colors duration-500 dark:bg-[radial-gradient(ellipse_at_26%_28%,rgba(0,0,0,0.58),transparent_34%),linear-gradient(180deg,rgba(0,0,0,0.12),rgba(0,0,0,0.20)_62%,rgba(0,0,0,0.30))]" />
    </div>
  );
}
