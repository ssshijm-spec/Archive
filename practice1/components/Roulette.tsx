"use client";

import { useEffect, useRef, useState } from "react";
import type { Segment } from "@/lib/roulette";
import { formatWon, getSegmentAngle, pickWinner } from "@/lib/roulette";

type Props = {
  segments: Segment[];
  onResult: (segment: Segment) => void;
};

const SIZE = 360;
const RADIUS = SIZE / 2 - 6;
const CENTER = SIZE / 2;
const SPIN_MS = 5000;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

function arcPath(startAngle: number, endAngle: number): string {
  const start = polarToCartesian(CENTER, CENTER, RADIUS, endAngle);
  const end = polarToCartesian(CENTER, CENTER, RADIUS, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? "0" : "1";
  return [
    `M ${CENTER} ${CENTER}`,
    `L ${start.x} ${start.y}`,
    `A ${RADIUS} ${RADIUS} 0 ${largeArc} 0 ${end.x} ${end.y}`,
    "Z",
  ].join(" ");
}

export default function Roulette({ segments, onResult }: Props) {
  const [angle, setAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const angleRef = useRef(0);
  const pendingRef = useRef<Segment | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const segAngle = getSegmentAngle(segments.length);

  function handleSpin() {
    if (spinning || segments.length < 2) return;
    const { winnerIndex, finalAngleDeg } = pickWinner(segments, angleRef.current);
    pendingRef.current = segments[winnerIndex];
    angleRef.current = finalAngleDeg;
    setSpinning(true);
    setAngle(finalAngleDeg);
    timerRef.current = window.setTimeout(() => {
      setSpinning(false);
      if (pendingRef.current) onResult(pendingRef.current);
    }, SPIN_MS);
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative" style={{ width: SIZE, height: SIZE }}>
        <div
          className="absolute left-1/2 z-10 -translate-x-1/2"
          style={{ top: -4 }}
          aria-hidden
        >
          <svg width="32" height="36" viewBox="0 0 32 36">
            <polygon
              points="16,36 0,0 32,0"
              fill="#fb7185"
              stroke="#fff1f2"
              strokeWidth="2"
            />
          </svg>
        </div>
        <svg
          width={SIZE}
          height={SIZE}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="drop-shadow-[0_0_24px_rgba(99,102,241,0.35)]"
        >
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS + 4}
            fill="none"
            stroke="#1f2937"
            strokeWidth="6"
          />
          <g
            style={{
              transform: `rotate(${angle}deg)`,
              transformOrigin: `${CENTER}px ${CENTER}px`,
              transition: spinning
                ? `transform ${SPIN_MS}ms cubic-bezier(0.17, 0.67, 0.12, 0.99)`
                : "none",
            }}
          >
            {segments.map((seg, i) => {
              const start = i * segAngle;
              const end = start + segAngle;
              const mid = start + segAngle / 2;
              const labelPos = polarToCartesian(
                CENTER,
                CENTER,
                RADIUS * 0.62,
                mid,
              );
              const formatted = formatWon(seg.label);
              return (
                <g key={seg.id}>
                  <path
                    d={arcPath(start, end)}
                    fill={seg.color}
                    stroke="#0f172a"
                    strokeWidth="2"
                  />
                  <text
                    x={labelPos.x}
                    y={labelPos.y}
                    fill="#0f172a"
                    fontSize={segments.length > 8 ? 12 : 14}
                    fontWeight="700"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    transform={`rotate(${mid} ${labelPos.x} ${labelPos.y})`}
                  >
                    {formatted}
                  </text>
                </g>
              );
            })}
          </g>
          <circle cx={CENTER} cy={CENTER} r="18" fill="#0f172a" stroke="#fb7185" strokeWidth="3" />
        </svg>
      </div>
      <button
        type="button"
        onClick={handleSpin}
        disabled={spinning || segments.length < 2}
        className="rounded-full bg-rose-500 px-8 py-3 text-lg font-bold text-white shadow-lg shadow-rose-500/30 transition hover:bg-rose-400 active:scale-95 disabled:cursor-not-allowed disabled:bg-zinc-600 disabled:shadow-none"
      >
        {spinning ? "돌리는 중..." : "돌리기"}
      </button>
    </div>
  );
}
