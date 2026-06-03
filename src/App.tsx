import BottomSheet from './components/BottomSheet'
import Fab from './components/Fab'
import KolamCanvas from './components/KolamCanvas'
import TopBar from './components/TopBar'

export default function App() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-clay font-sans text-cream">
      <KolamCanvas />
      <TopBar />
      <Fab />
      <BottomSheet />
    </main>
  )
}
