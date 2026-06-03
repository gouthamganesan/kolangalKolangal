// The living equation. Each token tied to a param glows when its slider is touched.

import { recipeById, usePlayground } from '../../state/store'

export default function FormulaDisplay({ size = 'lg' }: { size?: 'sm' | 'lg' }) {
  const recipeId = usePlayground((s) => s.recipeId)
  const params = usePlayground((s) => s.params)
  const activeParam = usePlayground((s) => s.activeParam)
  const recipe = recipeById(recipeId)
  const tokens = recipe.formula(params)

  return (
    <div
      className={`font-display tracking-wide text-cream/90 ${
        size === 'lg' ? 'text-2xl' : 'text-lg'
      }`}
    >
      {tokens.map((t, i) => {
        const hot = t.param && t.param === activeParam
        return (
          <span
            key={i}
            className={`transition-colors duration-150 ${
              hot ? 'rounded bg-marigold/30 px-1 text-marigold' : t.param ? 'text-ember' : ''
            }`}
          >
            {t.text}
          </span>
        )
      })}
    </div>
  )
}
