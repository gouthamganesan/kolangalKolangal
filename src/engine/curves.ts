// Sampling helpers that turn equations into point paths (normalized [-1,1]).

import type { Point } from './types'

const STEPS = 600

/** Sample a parametric curve P(t) = (fx(t), fy(t)) over [t0, t1]. */
export function parametric(
  fx: (t: number) => number,
  fy: (t: number) => number,
  t0: number,
  t1: number,
  steps = STEPS,
): Point[] {
  const pts: Point[] = []
  for (let i = 0; i <= steps; i++) {
    const t = t0 + ((t1 - t0) * i) / steps
    pts.push({ x: fx(t), y: fy(t) })
  }
  return pts
}

/** Sample a polar curve r = fr(θ) over [θ0, θ1]. */
export function polar(
  fr: (theta: number) => number,
  theta0 = 0,
  theta1 = Math.PI * 2,
  steps = STEPS,
): Point[] {
  return parametric(
    (t) => fr(t) * Math.cos(t),
    (t) => fr(t) * Math.sin(t),
    theta0,
    theta1,
    steps,
  )
}

/** A small filled-looking ring, used to render a single "pulli" dot motif. */
export function dotRing(cx: number, cy: number, radius = 0.05): Point[] {
  return parametric(
    (t) => cx + radius * Math.cos(t),
    (t) => cy + radius * Math.sin(t),
    0,
    Math.PI * 2,
    48,
  )
}
