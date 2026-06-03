// The primary mobile control surface: a slide-up sheet that keeps the canvas in
// view while you tune. Tabs map to the four ways you shape a kolam.

import { motion } from 'framer-motion'
import { recipeById, usePlayground, type SheetTab } from '../state/store'
import FormulaDisplay from './controls/FormulaDisplay'
import PalettePicker from './controls/PalettePicker'
import RecipePicker from './controls/RecipePicker'
import SliderControl from './controls/SliderControl'
import SymmetryControls from './controls/SymmetryControls'

const TABS: { id: SheetTab; label: string }[] = [
  { id: 'tune', label: 'Tune' },
  { id: 'formula', label: 'Formula' },
  { id: 'symmetry', label: 'Symmetry' },
  { id: 'style', label: 'Style' },
]

function TuneTab() {
  const recipeId = usePlayground((s) => s.recipeId)
  const recipe = recipeById(recipeId)
  return (
    <div className="space-y-4">
      <RecipePicker />
      <div className="rounded-2xl bg-black/20 px-4 py-3">
        <FormulaDisplay size="sm" />
      </div>
      <div>
        {recipe.params.map((p) => (
          <SliderControl key={p.key} schema={p} />
        ))}
      </div>
    </div>
  )
}

function FormulaTab() {
  const recipeId = usePlayground((s) => s.recipeId)
  const recipe = recipeById(recipeId)
  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-black/20 px-4 py-6 text-center">
        <FormulaDisplay size="lg" />
      </div>
      <p className="text-sm leading-relaxed text-cream/60">{recipe.blurb}</p>
      <p className="text-xs text-cream/40">
        Drag a slider in <span className="text-ember">Tune</span> and watch the matching term
        light up here — that glowing symbol is what your fingers are changing.
      </p>
    </div>
  )
}

export default function BottomSheet() {
  const activeTab = usePlayground((s) => s.activeTab)
  const sheetOpen = usePlayground((s) => s.sheetOpen)
  const setTab = usePlayground((s) => s.setTab)
  const setSheetOpen = usePlayground((s) => s.setSheetOpen)

  return (
    <motion.div
      initial={{ y: 240 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 30 }}
      className="pointer-events-auto absolute inset-x-0 bottom-0 z-20 rounded-t-3xl bg-terracotta/95 shadow-sheet backdrop-blur-md"
    >
      {/* grab handle */}
      <button
        onClick={() => setSheetOpen(!sheetOpen)}
        className="flex w-full flex-col items-center pt-3 pb-2"
        aria-label={sheetOpen ? 'Collapse panel' : 'Expand panel'}
      >
        <span className="h-1.5 w-12 rounded-full bg-cream/30" />
      </button>

      {/* tab bar */}
      <div className="flex gap-1 px-3">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 rounded-xl py-2 text-sm font-medium transition ${
              activeTab === t.id ? 'bg-cream/10 text-cream' : 'text-cream/50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* collapsible content */}
      <div
        className="overflow-y-auto px-4 transition-all duration-300"
        style={{
          maxHeight: sheetOpen ? '52vh' : 0,
          paddingTop: sheetOpen ? 16 : 0,
          paddingBottom: sheetOpen ? 24 : 0,
        }}
      >
        {activeTab === 'tune' && <TuneTab />}
        {activeTab === 'formula' && <FormulaTab />}
        {activeTab === 'symmetry' && <SymmetryControls />}
        {activeTab === 'style' && <PalettePicker />}
      </div>
    </motion.div>
  )
}
