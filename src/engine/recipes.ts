// Recipes: each is one equation form, exposing named params as sliders and a
// highlightable formula. This single abstraction feeds both the lessons and the
// free playground, so the two never drift apart.

import { dotRing, parametric, polar } from './curves'
import type { Recipe } from './types'

const TAU = Math.PI * 2

export const RECIPES: Recipe[] = [
  {
    id: 'dot',
    name: 'The Dot',
    blurb: 'A point lives at a coordinate (x, y).',
    closed: true,
    params: [
      { key: 'x', symbol: 'x', label: 'Across', min: -0.9, max: 0.9, step: 0.01, default: 0.45 },
      { key: 'y', symbol: 'y', label: 'Up', min: -0.9, max: 0.9, step: 0.01, default: 0.0 },
    ],
    formula: (p) => [
      { text: '( ' },
      { text: p.x.toFixed(2), param: 'x' },
      { text: ' ,  ' },
      { text: p.y.toFixed(2), param: 'y' },
      { text: ' )' },
    ],
    generate: (p) => dotRing(p.x, p.y, 0.06),
  },
  {
    id: 'line',
    name: 'The Line',
    blurb: 'A straight line: slope m, lift c.',
    closed: false,
    params: [
      { key: 'm', symbol: 'm', label: 'Slope', min: -3, max: 3, step: 0.05, default: 0.6 },
      { key: 'c', symbol: 'c', label: 'Lift', min: -0.9, max: 0.9, step: 0.01, default: 0.0 },
    ],
    formula: (p) => [
      { text: 'y = ' },
      { text: p.m.toFixed(2), param: 'm' },
      { text: '·x + ' },
      { text: p.c.toFixed(2), param: 'c' },
    ],
    generate: (p) =>
      parametric(
        (t) => t,
        (t) => p.m * t + p.c,
        -0.9,
        0.9,
        120,
      ),
  },
  {
    id: 'loop',
    name: 'The Loop',
    blurb: 'Sine and cosine trace a circle of radius r.',
    closed: true,
    params: [{ key: 'r', symbol: 'r', label: 'Radius', min: 0.1, max: 0.95, step: 0.01, default: 0.7 }],
    formula: (p) => [
      { text: 'x = ' },
      { text: p.r.toFixed(2), param: 'r' },
      { text: '·cos θ,   y = ' },
      { text: p.r.toFixed(2), param: 'r' },
      { text: '·sin θ' },
    ],
    generate: (p) =>
      parametric(
        (t) => p.r * Math.cos(t),
        (t) => p.r * Math.sin(t),
        0,
        TAU,
      ),
  },
  {
    id: 'flower',
    name: 'The Flower',
    blurb: 'A polar rose. k controls how many petals bloom.',
    closed: true,
    params: [
      { key: 'k', symbol: 'k', label: 'Petals', min: 2, max: 9, step: 1, default: 5 },
      { key: 'a', symbol: 'a', label: 'Size', min: 0.3, max: 0.95, step: 0.01, default: 0.85 },
    ],
    formula: (p) => [
      { text: 'r = ' },
      { text: p.a.toFixed(2), param: 'a' },
      { text: '·cos( ' },
      { text: String(Math.round(p.k)), param: 'k' },
      { text: '·θ )' },
    ],
    generate: (p) => polar((theta) => p.a * Math.cos(p.k * theta), 0, TAU),
  },
]

export const DEFAULT_RECIPE = RECIPES.find((r) => r.id === 'flower') ?? RECIPES[0]

export function recipeById(id: string): Recipe {
  return RECIPES.find((r) => r.id === id) ?? DEFAULT_RECIPE
}

/** Default param values for a recipe, pulled from each schema's `default`. */
export function defaultParams(recipeId: string): Record<string, number> {
  const recipe = recipeById(recipeId)
  const out: Record<string, number> = {}
  for (const p of recipe.params) out[p.key] = p.default
  return out
}
