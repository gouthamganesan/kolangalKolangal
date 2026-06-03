// A big, thumb-friendly slider. Touching it highlights the matching formula term.

import type { ParamSchema } from '../../engine/types'
import { usePlayground } from '../../state/store'

export default function SliderControl({ schema }: { schema: ParamSchema }) {
  const value = usePlayground((s) => s.params[schema.key] ?? schema.default)
  const setParam = usePlayground((s) => s.setParam)
  const setActiveParam = usePlayground((s) => s.setActiveParam)

  const decimals = schema.step >= 1 ? 0 : 2

  return (
    <label className="block py-2">
      <div className="mb-1 flex items-baseline justify-between text-sm">
        <span className="text-cream/70">{schema.label}</span>
        <span className="font-display text-ember">
          {schema.symbol} = {value.toFixed(decimals)}
        </span>
      </div>
      <input
        className="kolam-slider"
        type="range"
        min={schema.min}
        max={schema.max}
        step={schema.step}
        value={value}
        onChange={(e) => setParam(schema.key, Number(e.target.value))}
        onPointerDown={() => setActiveParam(schema.key)}
        onPointerUp={() => setActiveParam(null)}
        onPointerCancel={() => setActiveParam(null)}
        onBlur={() => setActiveParam(null)}
      />
    </label>
  )
}
