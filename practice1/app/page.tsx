"use client";

import { useEffect, useState } from "react";
import Roulette from "@/components/Roulette";
import SegmentEditor from "@/components/SegmentEditor";
import ResultModal from "@/components/ResultModal";
import { getDefaultSegments, type Segment } from "@/lib/roulette";
import { loadSegments, saveSegments } from "@/lib/storage";

export default function Home() {
  const [segments, setSegments] = useState<Segment[]>([]);
  const [editorOpen, setEditorOpen] = useState(false);
  const [result, setResult] = useState<Segment | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = loadSegments();
    if (stored && stored.length >= 2) setSegments(stored);
    else setSegments(getDefaultSegments());
    setHydrated(true);
  }, []);

  function handleSave(next: Segment[]) {
    setSegments(next);
    saveSegments(next);
    setEditorOpen(false);
  }

  function handleReset() {
    const fresh = getDefaultSegments();
    setSegments(fresh);
    saveSegments(fresh);
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-10 bg-gradient-to-br from-zinc-950 via-slate-900 to-zinc-950 px-6 py-10 text-zinc-100">
      <header className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
          🎯 애니메이션 룰렛
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          기본 8조각 · 조각 수와 항목을 자유롭게 편집하세요
        </p>
      </header>

      <section className="flex w-full flex-col items-center gap-8 md:flex-row md:items-start md:justify-center md:gap-12">
        {hydrated && segments.length > 0 ? (
          <Roulette segments={segments} onResult={setResult} />
        ) : (
          <div className="h-[360px] w-[360px]" />
        )}

        <aside className="flex flex-col gap-3 md:pt-12">
          <button
            type="button"
            onClick={() => setEditorOpen(true)}
            className="rounded-full bg-zinc-800 px-6 py-2.5 text-sm font-semibold text-zinc-100 ring-1 ring-zinc-700 hover:bg-zinc-700"
          >
            ⚙ 편집
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-full bg-transparent px-6 py-2.5 text-sm font-semibold text-zinc-400 ring-1 ring-zinc-700 hover:bg-zinc-800 hover:text-zinc-100"
          >
            ↺ 기본값
          </button>
          <p className="mt-2 max-w-[200px] text-xs text-zinc-500">
            조각 수: {segments.length} / 12
            <br />
            편집 내용은 브라우저에 저장됩니다.
          </p>
        </aside>
      </section>

      {editorOpen && (
        <SegmentEditor
          segments={segments}
          onSave={handleSave}
          onClose={() => setEditorOpen(false)}
        />
      )}
      {result && <ResultModal segment={result} onClose={() => setResult(null)} />}
    </main>
  );
}
