// Single source of truth for the playground. Kept deliberately small.

import { create } from 'zustand'
import { DEFAULT_PALETTE, PALETTES, type Palette } from '../engine/palettes'
import { DEFAULT_RECIPE, defaultParams, recipeById, RECIPES } from '../engine/recipes'

export type SheetTab = 'tune' | 'formula' | 'style' | 'symmetry'

interface PlaygroundState {
  recipeId: string
  params: Record<string, number>
  fold: number
  mirror: boolean
  showGrid: boolean
  gridSize: number
  palette: Palette
  strokeWidth: number

  activeParam: string | null // highlighted formula term while a slider is touched
  activeTab: SheetTab
  sheetOpen: boolean
  playNonce: number // bump to (re)start the draw-on animation

  setRecipe: (id: string) => void
  setParam: (key: string, value: number) => void
  setFold: (fold: number) => void
  toggleMirror: () => void
  toggleGrid: () => void
  setGridSize: (n: number) => void
  setPalette: (p: Palette) => void
  setStroke: (w: number) => void
  setActiveParam: (key: string | null) => void
  setTab: (tab: SheetTab) => void
  setSheetOpen: (open: boolean) => void
  play: () => void
  surprise: () => void
}

const randIn = (min: number, max: number, step: number) => {
  const steps = Math.round((max - min) / step)
  return min + step * Math.round(Math.random() * steps)
}

export const usePlayground = create<PlaygroundState>((set, get) => ({
  recipeId: DEFAULT_RECIPE.id,
  params: defaultParams(DEFAULT_RECIPE.id),
  fold: 6,
  mirror: true,
  showGrid: true,
  gridSize: 5,
  palette: DEFAULT_PALETTE,
  strokeWidth: 3,

  activeParam: null,
  activeTab: 'tune',
  sheetOpen: true,
  playNonce: 0,

  setRecipe: (id) =>
    set({ recipeId: id, params: defaultParams(id), activeParam: null, playNonce: get().playNonce + 1 }),
  setParam: (key, value) => set({ params: { ...get().params, [key]: value } }),
  setFold: (fold) => set({ fold }),
  toggleMirror: () => set({ mirror: !get().mirror }),
  toggleGrid: () => set({ showGrid: !get().showGrid }),
  setGridSize: (gridSize) => set({ gridSize }),
  setPalette: (palette) => set({ palette }),
  setStroke: (strokeWidth) => set({ strokeWidth }),
  setActiveParam: (activeParam) => set({ activeParam }),
  setTab: (activeTab) => set({ activeTab, sheetOpen: true }),
  setSheetOpen: (sheetOpen) => set({ sheetOpen }),
  play: () => set({ playNonce: get().playNonce + 1 }),

  surprise: () => {
    const recipe = RECIPES[Math.floor(Math.random() * RECIPES.length)]
    const params: Record<string, number> = {}
    for (const p of recipe.params) params[p.key] = randIn(p.min, p.max, p.step)
    const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)]
    set({
      recipeId: recipe.id,
      params,
      palette,
      fold: 2 + Math.floor(Math.random() * 9),
      mirror: Math.random() > 0.4,
      activeParam: null,
      playNonce: get().playNonce + 1,
    })
  },
}))

export { recipeById }
