// Core geometry + recipe types shared across the kolam engine.

export interface Point {
  x: number
  y: number
}

/** A piece of a rendered formula. If `param` is set, the UI highlights it
 *  while the matching slider is being touched — the math↔art link. */
export interface FormulaToken {
  text: string
  param?: string
}

export interface ParamSchema {
  key: string // machine name, e.g. 'k'
  symbol: string // shown on the slider, e.g. 'k'
  label: string // human label, e.g. 'Petals'
  min: number
  max: number
  step: number
  default: number
}

export interface Recipe {
  id: string
  name: string
  blurb: string // one-line "what you're learning"
  params: ParamSchema[]
  /** The equation, as highlightable tokens, given the current params. */
  formula: (p: Record<string, number>) => FormulaToken[]
  /** The motif path in normalized [-1, 1] space. */
  generate: (p: Record<string, number>) => Point[]
  /** Whether the path closes back on itself (loops, flowers). */
  closed: boolean
}
