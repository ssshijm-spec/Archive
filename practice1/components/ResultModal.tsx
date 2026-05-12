"use client";

import { formatWon, type Segment } from "@/lib/roulette";

type Props = {
  segment: Segment;
  onClose: () => void;
};

export default function ResultModal({ segment, onClose }: Props) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-3xl bg-gradient-to-b from-zinc-900 to-zinc-950 p-8 text-center shadow-2xl ring-2"
        style={{ boxShadow: `0 0 60px ${segment.color}55`, borderColor: segment.color }}
        onClick={(e) => e.stopPropagation()}
      >
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-zinc-400">
          당첨
        </p>
        <p
          className="mb-6 text-4xl font-extrabold"
          style={{ color: segment.color }}
        >
          {formatWon(segment.label)}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-full bg-rose-500 py-3 text-base font-bold text-white hover:bg-rose-400"
        >
          다시 돌리기
        </button>
      </div>
    </div>
  );
}
