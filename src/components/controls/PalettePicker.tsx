// Traditional + festival color palettes, plus stroke weight.

import { PALETTES } from '../../engine/palettes'
import { usePlayground } from '../../state/store'

export default function PalettePicker() {
  const palette = usePlayground((s) => s.palette)
  const setPalette = usePlayground((s) => s.setPalette)
  const strokeWidth = usePlayground((s) => s.strokeWidth)
  const setStroke = usePlayground((s) => s.setStroke)

  return (
    <div className="space-y-5">
      <div>
        <div className="mb-2 text-sm text-cream/70">Palette</div>
        <div className="flex flex-wrap gap-3">
          {PALETTES.map((p) => {
            const active = p.id === palette.id
            return (
              <button
                key={p.id}
                onClick={() => setPalette(p)}
                aria-label={p.name}
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-2 transition ${
                  active ? 'ring-marigold scale-105' : 'ring-transparent'
                }`}
                style={{ background: p.bg }}
              >
                <span className="h-5 w-5 rounded-full" style={{ background: p.line }} />
              </button>
            )
          })}
        </div>
      </div>

      <label className="block">
        <div className="mb-1 flex items-baseline justify-between text-sm">
          <span className="text-cream/70">Line weight</span>
          <span className="font-display text-ember">{strokeWidth.toFixed(0)}</span>
        </div>
        <input
          className="kolam-slider"
          type="range"
          min={1}
          max={8}
          step={1}
          value={strokeWidth}
          onChange={(e) => setStroke(Number(e.target.value))}
        />
      </label>
    </div>
  )
}
