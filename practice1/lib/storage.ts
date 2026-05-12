import type { Segment } from "./roulette";

const KEY = "roulette.segments";

export function loadSegments(): Segment[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed.filter(
      (s) =>
        s &&
        typeof s.id === "string" &&
        typeof s.label === "string" &&
        typeof s.color === "string",
    );
  } catch {
    return null;
  }
}

export function saveSegments(segments: Segment[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(segments));
  } catch {
  }
}
