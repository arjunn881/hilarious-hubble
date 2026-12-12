/**
 * Fit logic for the Carry-On Size Checker. Pure, shared by the build-time
 * render and the browser script so both always agree.
 */
import type { CarryOnSpec } from "../data/carryOnSizes";

export type BagKind = "cabin" | "personal";

export interface BagInput {
  /** Centimetres, any order. */
  dims: [number, number, number];
  /** Kilograms; 0 or NaN = not entered. */
  kg: number;
  kind: BagKind;
}

export type FitStatus = "fits" | "tooBig" | "tooHeavy" | "notPublished" | "empty";

export interface FitResult {
  status: FitStatus;
  /** Per-dimension overage in cm, longest side first (0 = within limit). */
  over: [number, number, number];
  linearOver: boolean;
  kgOver: number;
}

export const sortDesc = (d: number[]): [number, number, number] =>
  [...d].map((n) => Number(n) || 0).sort((a, b) => b - a) as [number, number, number];

export function checkFit(spec: CarryOnSpec, bag: BagInput): FitResult {
  const b = sortDesc(bag.dims);
  const none: FitResult = { status: "empty", over: [0, 0, 0], linearOver: false, kgOver: 0 };
  if (b.some((n) => !(n > 0))) return none;

  const limit = bag.kind === "cabin" ? spec.cabin : spec.personal;
  if (!limit) return { ...none, status: "notPublished" };

  const l = sortDesc(limit);
  // Tolerance absorbs rounding when a visitor types inches (0.1 in ≈ 0.25 cm).
  const TOL = 0.3;
  const over = b.map((n, i) => (n - l[i] > TOL ? Math.round((n - l[i]) * 10) / 10 : 0)) as [number, number, number];
  const linearOver = bag.kind === "cabin" && !!spec.linearCm && b[0] + b[1] + b[2] > spec.linearCm + TOL;
  const kgLimit = bag.kind === "cabin" ? spec.cabinKg : null;
  const kgOver = kgLimit && bag.kg - kgLimit > 0.05 ? Math.round((bag.kg - kgLimit) * 10) / 10 : 0;

  let status: FitStatus = "fits";
  if (over.some((n) => n > 0) || linearOver) status = "tooBig";
  else if (kgOver > 0) status = "tooHeavy";
  return { status, over, linearOver, kgOver };
}
