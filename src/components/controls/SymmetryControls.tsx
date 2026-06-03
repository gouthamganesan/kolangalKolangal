// The bloom controls: rotational fold, mirror, and the pulli grid scaffold.

import { usePlayground } from '../../state/store'

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition ${
        on ? 'bg-ember/20 text-cream' : 'bg-white/5 text-cream/60'
      }`}
    >
      <span>{label}</span>
      <span
        className={`relative h-6 w-11 rounded-full transition ${on ? 'bg-ember' : 'bg-white/15'}`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-cream transition-all ${
            on ? 'left-[22px]' : 'left-0.5'
          }`}
        />
      </span>
    </button>
  )
}

export default function SymmetryControls() {
  const { fold, mirror, showGrid, gridSize, setFold, toggleMirror, toggleGrid, setGridSize } =
    usePlayground()

  return (
    <div className="space-y-5">
      <label className="block">
        <div className="mb-1 flex items-baseline justify-between text-sm">
          <span className="text-cream/70">Rotational fold</span>
          <span className="font-display text-ember">{fold}×</span>
        </div>
        <input
          className="kolam-slider"
          type="range"
          min={1}
          max={12}
          step={1}
          value={fold}
          onChange={(e) => setFold(Number(e.target.value))}
        />
      </label>

      <div className="grid grid-cols-2 gap-3">
        <Toggle on={mirror} onClick={toggleMirror} label="Mirror" />
        <Toggle on={showGrid} onClick={toggleGrid} label="Pulli grid" />
      </div>

      {showGrid && (
        <label className="block">
          <div className="mb-1 flex items-baseline justify-between text-sm">
            <span className="text-cream/70">Grid size</span>
            <span className="font-display text-ember">
              {gridSize}×{gridSize}
            </span>
          </div>
          <input
            className="kolam-slider"
            type="range"
            min={1}
            max={9}
            step={1}
            value={gridSize}
            onChange={(e) => setGridSize(Number(e.target.value))}
          />
        </label>
      )}
    </div>
  )
}
