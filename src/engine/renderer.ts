// Canvas 2D renderer: maps normalized motif points to the screen, lays down the
// pulli grid, then strokes every symmetry copy — optionally revealed by a 0..1
// `progress` for the "draws itself" animation.

import { squareGrid } from './grid'
import type { Palette } from './palettes'
import { applySymmetry } from './symmetry'
import type { Point } from './types'

export interface ViewTransform {
  scale: number
  offsetX: number
  offsetY: number
}

export interface RenderOptions {
  width: number // CSS pixels
  height: number
  dpr: number
  motif: Point[]
  closed: boolean
  fold: number
  mirror: boolean
  showGrid: boolean
  gridSize: number
  palette: Palette
  strokeWidth: number
  progress: number // 0..1 draw-on reveal
  view: ViewTransform
}

export function renderKolam(ctx: CanvasRenderingContext2D, o: RenderOptions): void {
  const { width, height, dpr, palette } = o

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.fillStyle = palette.bg
  ctx.fillRect(0, 0, width, height)

  const cx = width / 2 + o.view.offsetX
  const cy = height / 2 + o.view.offsetY
  const unit = (Math.min(width, height) / 2) * 0.86 * o.view.scale

  const toScreen = (p: Point) => ({ x: cx + p.x * unit, y: cy - p.y * unit })

  // Pulli grid
  if (o.showGrid) {
    ctx.fillStyle = palette.dot
    for (const d of squareGrid(o.gridSize)) {
      const s = toScreen(d)
      ctx.beginPath()
      ctx.arc(s.x, s.y, Math.max(1.5, o.strokeWidth * 0.9), 0, Math.PI * 2)
      ctx.fill()
    }
  }

  // Symmetry copies of the motif
  const copies = applySymmetry(o.motif, o.fold, o.mirror)
  const reveal = Math.max(0, Math.min(1, o.progress))

  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.lineWidth = o.strokeWidth
  ctx.strokeStyle = palette.line
  ctx.shadowColor = palette.glow
  ctx.shadowBlur = Math.max(4, o.strokeWidth * 2.2)

  for (const copy of copies) {
    if (copy.length < 2) continue
    const count = Math.max(2, Math.floor(copy.length * reveal))
    ctx.beginPath()
    const first = toScreen(copy[0])
    ctx.moveTo(first.x, first.y)
    for (let i = 1; i < count; i++) {
      const s = toScreen(copy[i])
      ctx.lineTo(s.x, s.y)
    }
    if (o.closed && reveal >= 1) ctx.closePath()
    ctx.stroke()
  }

  ctx.shadowBlur = 0
}
