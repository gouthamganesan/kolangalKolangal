// Thumb-reachable floating actions, hovering just above the sheet.

import { usePlayground } from '../state/store'

export default function Fab() {
  const play = usePlayground((s) => s.play)
  const surprise = usePlayground((s) => s.surprise)

  return (
    <div className="pointer-events-auto absolute bottom-32 right-5 z-30 flex flex-col gap-3">
      <button
        onClick={surprise}
        aria-label="Surprise me"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-xl backdrop-blur-md transition active:scale-95"
      >
        ✨
      </button>
      <button
        onClick={play}
        aria-label="Animate drawing"
        className="flex h-16 w-16 items-center justify-center rounded-full bg-ember text-2xl text-clay shadow-xl shadow-ember/40 transition active:scale-95"
      >
        ▶
      </button>
    </div>
  )
}
