// The hero: a full-bleed canvas that renders the live kolam, animates it drawing
// itself on `play`, and supports pinch / drag / wheel to explore.

import { useEffect, useMemo, useRef, useState } from 'react'
import { renderKolam, type ViewTransform } from '../engine/renderer'
import { recipeById } from '../engine/recipes'
import type { Point } from '../engine/types'
import { usePlayground } from '../state/store'

const DRAW_MS = 1100

export default function KolamCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const [view, setView] = useState<ViewTransform>({ scale: 1, offsetX: 0, offsetY: 0 })

  const s = usePlayground()
  const recipe = recipeById(s.recipeId)
  const motif: Point[] = useMemo(() => recipe.generate(s.params), [recipe, s.params])

  // Keep the freshest render inputs available to the animation loop.
  const inputs = useRef({ motif, recipe, s, view, size })
  inputs.current = { motif, recipe, s, view, size }

  const animatingRef = useRef(false)

  const draw = (progress: number) => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const { motif: m, recipe: r, s: st, view: v, size: sz } = inputs.current
    if (sz.w === 0) return
    renderKolam(ctx, {
      width: sz.w,
      height: sz.h,
      dpr: window.devicePixelRatio || 1,
      motif: m,
      closed: r.closed,
      fold: st.fold,
      mirror: st.mirror,
      showGrid: st.showGrid,
      gridSize: st.gridSize,
      palette: st.palette,
      strokeWidth: st.strokeWidth,
      progress,
      view: v,
    })
  }

  // Track wrapper size + device pixel ratio for crisp rendering.
  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    const ro = new ResizeObserver(() => {
      const r = wrap.getBoundingClientRect()
      setSize({ w: r.width, h: r.height })
    })
    ro.observe(wrap)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || size.w === 0) return
    const dpr = window.devicePixelRatio || 1
    canvas.width = Math.round(size.w * dpr)
    canvas.height = Math.round(size.h * dpr)
    draw(1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size])

  // Redraw on any static change (when not mid-animation).
  useEffect(() => {
    if (!animatingRef.current) draw(1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [motif, s.fold, s.mirror, s.showGrid, s.gridSize, s.palette, s.strokeWidth, view])

  // Run the draw-on animation when play is triggered.
  useEffect(() => {
    let raf = 0
    const start = performance.now()
    animatingRef.current = true
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DRAW_MS)
      const eased = 1 - Math.pow(1 - p, 3)
      draw(eased)
      if (p < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        animatingRef.current = false
      }
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      animatingRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.playNonce])

  // ---- pan / zoom gestures -------------------------------------------------
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const pinch = useRef<{ dist: number; scale: number } | null>(null)

  const onPointerDown = (e: React.PointerEvent) => {
    ;(e.target as Element).setPointerCapture(e.pointerId)
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
  }

  const onPointerMove = (e: React.PointerEvent) => {
    const prev = pointers.current.get(e.pointerId)
    if (!prev) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const pts = [...pointers.current.values()]

    if (pts.length === 1) {
      setView((v) => ({ ...v, offsetX: v.offsetX + (e.clientX - prev.x), offsetY: v.offsetY + (e.clientY - prev.y) }))
    } else if (pts.length === 2) {
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y)
      if (!pinch.current) {
        pinch.current = { dist, scale: view.scale }
      } else {
        const next = Math.max(0.4, Math.min(4, (pinch.current.scale * dist) / pinch.current.dist))
        setView((v) => ({ ...v, scale: next }))
      }
    }
  }

  const endPointer = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId)
    if (pointers.current.size < 2) pinch.current = null
  }

  const onWheel = (e: React.WheelEvent) => {
    const next = Math.max(0.4, Math.min(4, view.scale * (e.deltaY > 0 ? 0.92 : 1.08)))
    setView((v) => ({ ...v, scale: next }))
  }

  const reset = () => setView({ scale: 1, offsetX: 0, offsetY: 0 })

  return (
    <div
      ref={wrapRef}
      className="absolute inset-0 touch-none select-none"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endPointer}
      onPointerCancel={endPointer}
      onWheel={onWheel}
      onDoubleClick={reset}
    >
      <canvas ref={canvasRef} style={{ width: size.w, height: size.h }} />
    </div>
  )
}
