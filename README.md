# Kolam Lab 🪔

**Learn math by drawing South Indian kolams (கோலங்கள்) from equations.**

Every kolam *is* an equation, and every equation *is* a kolam. Instead of typing
math, you *feel* it — drag a slider and watch the curve bloom in real time, with the
matching term glowing in the formula. Built mobile/tablet-first.

> This is **Phase 1** — the engine + playground vertical slice. Guided lessons, a
> save/share gallery, and advanced sikku kolams are planned next (see the roadmap).

## What's here

- **A full-bleed live canvas** that animates the kolam *drawing itself*, with pinch /
  drag / wheel to explore and double-tap to recenter.
- **A slide-up control sheet** with four tabs:
  - **Tune** — big thumb-friendly sliders (the primary way you "write math"); the
    touched parameter lights up in the formula.
  - **Formula** — the equation as a living, highlightable readout + a plain-language blurb.
  - **Symmetry** — rotational fold (1–12×), mirror, and the traditional *pulli* dot grid.
  - **Style** — traditional + festival color palettes and line weight.
- **✨ Surprise me** for pure exploration, and **▶** to replay the draw-on animation.
- **Four equation recipes**, building from the simplest form upward:
  | Recipe | Equation | Learns |
  |---|---|---|
  | The Dot | `(x, y)` | coordinates |
  | The Line | `y = m·x + c` | linear equations |
  | The Loop | `x = r·cosθ, y = r·sinθ` | trig / parametric circles |
  | The Flower | `r = a·cos(k·θ)` | polar rose curves |

## Architecture

A kolam is modeled as **a parametric/polar curve (the motif) → replicated by a
symmetry group → drawn over an optional dot grid.** One abstraction (`engine/recipes.ts`)
powers everything, so the upcoming lessons and the playground can't drift apart.

```
src/
  engine/      curves · symmetry · grid · renderer · recipes · palettes
  state/       zustand store (the single source of truth)
  components/  KolamCanvas · BottomSheet · Fab · TopBar · controls/
```

**Stack:** React + TypeScript + Vite · HTML Canvas 2D · Zustand · Tailwind · Framer Motion.

## Run it

```bash
npm install
npm run dev      # open the printed URL (try a mobile viewport)
npm run build    # type-check + production build
```

## Roadmap

- **Phase 2** — guided lesson trail (point → line → loop → wave → flower → symmetry →
  weave), progress saved locally.
- **Phase 3** — save to a gallery, PNG/SVG export, shareable equation URLs, PWA install.
- **Phase 4** — the endless sikku kolam (one continuous line threading the dot grid),
  free-text equation editing.
