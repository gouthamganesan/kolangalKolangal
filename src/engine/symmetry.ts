// Symmetry groups — the "bloom". A motif is replicated around the center by
// a cyclic group C_n (rotations) or a dihedral group D_n (rotations + mirror).

import type { Point } from './types'

function rotate(p: Point, angle: number): Point {
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  return { x: p.x * c - p.y * s, y: p.x * s + p.y * c }
}

function reflectX(p: Point): Point {
  return { x: p.x, y: -p.y }
}

/**
 * Replicate `points` into `fold` rotated copies. When `mirror` is true each
 * rotation also gets a mirrored twin, giving dihedral (kaleidoscope) symmetry.
 */
export function applySymmetry(
  points: Point[],
  fold: number,
  mirror: boolean,
): Point[][] {
  const copies: Point[][] = []
  const n = Math.max(1, Math.round(fold))
  for (let i = 0; i < n; i++) {
    const angle = (Math.PI * 2 * i) / n
    copies.push(points.map((p) => rotate(p, angle)))
    if (mirror) {
      copies.push(points.map((p) => rotate(reflectX(p), angle)))
    }
  }
  return copies
}
