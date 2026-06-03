// The pulli (dot) grid — the traditional scaffold a kolam is drawn around.

import type { Point } from './types'

/** An n×n square grid of dots centered on the origin, spanning ~[-0.9, 0.9]. */
export function squareGrid(n: number): Point[] {
  const dots: Point[] = []
  const size = Math.max(1, Math.round(n))
  if (size === 1) return [{ x: 0, y: 0 }]
  const span = 1.8
  const step = span / (size - 1)
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      dots.push({ x: -span / 2 + c * step, y: -span / 2 + r * step })
    }
  }
  return dots
}
