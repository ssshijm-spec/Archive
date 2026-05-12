import { describe, it, expect } from "vitest";
import {
  DEFAULT_LABELS,
  MAX_SEGMENTS,
  MIN_SEGMENTS,
  formatWon,
  getDefaultSegments,
  getSegmentAngle,
  pickWinner,
  resizeSegments,
} from "@/lib/roulette";

describe("getSegmentAngle", () => {
  it("returns 360 / count", () => {
    expect(getSegmentAngle(8)).toBe(45);
    expect(getSegmentAngle(4)).toBe(90);
    expect(getSegmentAngle(12)).toBe(30);
  });

  it("default 8 segments sum to 360 degrees", () => {
    const segs = getDefaultSegments();
    expect(segs.length).toBe(8);
    expect(getSegmentAngle(segs.length) * segs.length).toBe(360);
  });

  it("throws for non-positive count", () => {
    expect(() => getSegmentAngle(0)).toThrow();
  });
});

describe("getDefaultSegments", () => {
  it("matches default labels", () => {
    const segs = getDefaultSegments();
    expect(segs.map((s) => s.label)).toEqual(DEFAULT_LABELS);
  });

  it("each segment has a color", () => {
    const segs = getDefaultSegments();
    for (const s of segs) {
      expect(s.color).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });
});

describe("resizeSegments", () => {
  it("clamps to MIN/MAX", () => {
    const base = getDefaultSegments();
    expect(resizeSegments(base, 0).length).toBe(MIN_SEGMENTS);
    expect(resizeSegments(base, 99).length).toBe(MAX_SEGMENTS);
  });

  it("truncates when shrinking", () => {
    const base = getDefaultSegments();
    const next = resizeSegments(base, 4);
    expect(next.length).toBe(4);
    expect(next.map((s) => s.id)).toEqual(base.slice(0, 4).map((s) => s.id));
  });

  it("appends when growing", () => {
    const base = getDefaultSegments();
    const next = resizeSegments(base, 10);
    expect(next.length).toBe(10);
    expect(next.slice(0, 8).map((s) => s.id)).toEqual(base.map((s) => s.id));
  });
});

describe("pickWinner", () => {
  it("returns an index within range", () => {
    const segs = getDefaultSegments();
    for (let i = 0; i < 50; i++) {
      const { winnerIndex } = pickWinner(segs);
      expect(winnerIndex).toBeGreaterThanOrEqual(0);
      expect(winnerIndex).toBeLessThan(segs.length);
    }
  });

  it("final angle is greater than current and spins at least one full turn", () => {
    const segs = getDefaultSegments();
    const current = 123;
    const { finalAngleDeg } = pickWinner(segs, current);
    expect(finalAngleDeg).toBeGreaterThan(current + 360);
  });

  it("throws on empty segments", () => {
    expect(() => pickWinner([])).toThrow();
  });
});

describe("formatWon", () => {
  it("formats numeric label with 원 suffix", () => {
    expect(formatWon("100000")).toBe("100,000 원");
    expect(formatWon("1")).toBe("1 원");
  });

  it("passes through non-numeric label", () => {
    expect(formatWon("꽝")).toBe("꽝");
  });
});
