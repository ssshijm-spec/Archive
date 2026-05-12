"use client";

import { useState } from "react";
import {
  DEFAULT_PALETTE,
  MAX_SEGMENTS,
  MIN_SEGMENTS,
  type Segment,
  makeId,
  resizeSegments,
} from "@/lib/roulette";

type Props = {
  segments: Segment[];
  onSave: (segments: Segment[]) => void;
  onClose: () => void;
};

export default function SegmentEditor({ segments, onSave, onClose }: Props) {
  const [draft, setDraft] = useState<Segment[]>(segments);

  function setCount(next: number) {
    setDraft((cur) => resizeSegments(cur, next));
  }

  function setLabel(id: string, label: string) {
    setDraft((cur) => cur.map((s) => (s.id === id ? { ...s, label } : s)));
  }

  function removeAt(id: string) {
    setDraft((cur) => {
      if (cur.length <= MIN_SEGMENTS) return cur;
      return cur.filter((s) => s.id !== id);
    });
  }

  function addOne() {
    setDraft((cur) => {
      if (cur.length >= MAX_SEGMENTS) return cur;
      return [
        ...cur,
        {
          id: makeId(),
          label: "0",
          color: DEFAULT_PALETTE[cur.length % DEFAULT_PALETTE.length],
        },
      ];
    });
  }

  function handleSave() {
    const cleaned = draft.map((s) => ({ ...s, label: s.label.trim() || "0" }));
    onSave(cleaned);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-zinc-900 p-6 text-zinc-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">룰렛 편집</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-zinc-400 hover:text-white"
            aria-label="닫기"
          >
            ✕
          </button>
        </div>

        <div className="mb-4 flex items-center justify-between rounded-lg bg-zinc-800 px-3 py-2">
          <span className="text-sm font-medium">조각 수</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCount(draft.length - 1)}
              disabled={draft.length <= MIN_SEGMENTS}
              className="h-8 w-8 rounded-md bg-zinc-700 text-lg font-bold disabled:opacity-40"
            >
              −
            </button>
            <span className="w-8 text-center text-base font-semibold">
              {draft.length}
            </span>
            <button
              type="button"
              onClick={() => setCount(draft.length + 1)}
              disabled={draft.length >= MAX_SEGMENTS}
              className="h-8 w-8 rounded-md bg-zinc-700 text-lg font-bold disabled:opacity-40"
            >
              ＋
            </button>
          </div>
        </div>

        <ul className="mb-4 max-h-72 space-y-2 overflow-y-auto pr-1">
          {draft.map((seg, i) => (
            <li key={seg.id} className="flex items-center gap-2">
              <span
                className="h-6 w-6 shrink-0 rounded-full border border-white/20"
                style={{ backgroundColor: seg.color }}
                aria-hidden
              />
              <span className="w-6 shrink-0 text-sm text-zinc-400">{i + 1}.</span>
              <input
                type="text"
                inputMode="decimal"
                value={seg.label}
                onChange={(e) => setLabel(seg.id, e.target.value)}
                className="flex-1 rounded-md bg-zinc-800 px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-rose-500"
              />
              <button
                type="button"
                onClick={() => removeAt(seg.id)}
                disabled={draft.length <= MIN_SEGMENTS}
                className="rounded-md px-2 py-1 text-sm text-zinc-400 hover:bg-zinc-800 hover:text-rose-400 disabled:opacity-30"
                aria-label="삭제"
              >
                삭제
              </button>
            </li>
          ))}
        </ul>

        <div className="mb-4">
          <button
            type="button"
            onClick={addOne}
            disabled={draft.length >= MAX_SEGMENTS}
            className="w-full rounded-md border border-dashed border-zinc-600 py-2 text-sm font-medium text-zinc-300 hover:border-rose-400 hover:text-rose-300 disabled:opacity-40"
          >
            ＋ 조각 추가
          </button>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-lg bg-zinc-700 py-2.5 font-semibold hover:bg-zinc-600"
          >
            취소
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 rounded-lg bg-rose-500 py-2.5 font-semibold hover:bg-rose-400"
          >
            저장
          </button>
        </div>
      </div>
    </div>
  );
}
