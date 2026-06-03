// Choose which equation you're playing with. Chips, easy to tap.

import { RECIPES } from '../../engine/recipes'
import { usePlayground } from '../../state/store'

export default function RecipePicker() {
  const recipeId = usePlayground((s) => s.recipeId)
  const setRecipe = usePlayground((s) => s.setRecipe)

  return (
    <div className="flex flex-wrap gap-2">
      {RECIPES.map((r) => {
        const active = r.id === recipeId
        return (
          <button
            key={r.id}
            onClick={() => setRecipe(r.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              active
                ? 'bg-ember text-clay shadow-lg shadow-ember/30'
                : 'bg-white/5 text-cream/70 hover:bg-white/10'
            }`}
          >
            {r.name}
          </button>
        )
      })}
    </div>
  )
}
