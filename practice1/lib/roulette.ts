export type Segment = {
  id: string;
  label: string;
  color: string;
};

export const DEFAULT_PALETTE = [
  "#ef4444",
  "#f59e0b",
  "#eab308",
  "#22c55e",
  "#06b6d4",
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
  "#f97316",
  "#a855f7",
  "#64748b",
];

export const DEFAULT_LABELS = [
  "1",
  "10",
  "100",
  "1000",
  "5000",
  "10000",
  "50000",
  "100000",
];

export const MIN_SEGMENTS = 2;
export const MAX_SEGMENTS = 12;

export function makeId(): string {
  return Math.random().toString(36).slice(2, 10);
}

export function getDefaultSegments(): Segment[] {
  return DEFAULT_LABELS.map((label, i) => ({
    id: makeId(),
    label,
    color: DEFAULT_PALETTE[i % DEFAULT_PALETTE.length],
  }));
}

export function getSegmentAngle(count: number): number {
  if (count <= 0) throw new Error("count must be > 0");
  return 360 / count;
}

export function resizeSegments(segments: Segment[], nextCount: number): Segment[] {
  const count = Math.max(MIN_SEGMENTS, Math.min(MAX_SEGMENTS, Math.floor(nextCount)));
  if (segments.length === count) return segments;
  if (segments.length > count) return segments.slice(0, count);
  const additions: Segment[] = [];
  for (let i = segments.length; i < count; i++) {
    additions.push({
      id: makeId(),
      label: DEFAULT_LABELS[i] ?? "0",
      color: DEFAULT_PALETTE[i % DEFAULT_PALETTE.length],
    });
  }
  return [...segments, ...additions];
}

export type SpinResult = {
  winnerIndex: number;
  finalAngleDeg: number;
};

const FULL_TURNS = 6;

export function pickWinner(segments: Segment[], currentAngleDeg: number = 0): SpinResult {
  if (segments.length === 0) throw new Error("segments must not be empty");
  const winnerIndex = Math.floor(Math.random() * segments.length);
  const segAngle = getSegmentAngle(segments.length);
  const segmentCenter = winnerIndex * segAngle + segAngle / 2;
  const baseAngle = FULL_TURNS * 360 - segmentCenter;
  const normalizedCurrent = ((currentAngleDeg % 360) + 360) % 360;
  const finalAngleDeg = currentAngleDeg + (baseAngle - normalizedCurrent + 360) % 360 + FULL_TURNS * 360;
  return { winnerIndex, finalAngleDeg };
}

export function formatWon(label: string): string {
  const trimmed = label.trim();
  if (!/^-?\d+(?:\.\d+)?$/.test(trimmed)) return label;
  const n = Number(trimmed);
  return `${n.toLocaleString("ko-KR")} 원`;
}
