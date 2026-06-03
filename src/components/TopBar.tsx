// Minimal top bar: identity + a gentle nudge toward exploration.

export default function TopBar() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 pt-[max(14px,env(safe-area-inset-top))]">
      <div>
        <h1 className="font-display text-xl font-semibold text-cream">Kolam Lab</h1>
        <p className="-mt-0.5 text-[11px] tracking-wide text-cream/50">draw math · learn kolams</p>
      </div>
    </div>
  )
}
