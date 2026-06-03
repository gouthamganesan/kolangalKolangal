// Traditional + festival color palettes. Kolams are classically white lines on
// an earthen doorstep; festival kolams add color.

export interface Palette {
  id: string
  name: string
  bg: string
  line: string
  dot: string
  glow: string
}

export const PALETTES: Palette[] = [
  {
    id: 'doorstep',
    name: 'Doorstep',
    bg: '#3a160e',
    line: '#fdf6e3',
    dot: '#e8b98f',
    glow: '#f2a93b',
  },
  {
    id: 'pongal',
    name: 'Pongal',
    bg: '#24160a',
    line: '#ffd76b',
    dot: '#c4622d',
    glow: '#ffb01f',
  },
  {
    id: 'diwali',
    name: 'Diwali',
    bg: '#1c0b2e',
    line: '#ff8fb1',
    dot: '#ffd76b',
    glow: '#ff5d8f',
  },
  {
    id: 'holi',
    name: 'Holi',
    bg: '#0f2233',
    line: '#7ef0d0',
    dot: '#ffd76b',
    glow: '#52e0ff',
  },
  {
    id: 'chalk',
    name: 'Chalk',
    bg: '#101418',
    line: '#ffffff',
    dot: '#7c8a99',
    glow: '#cfe3ff',
  },
]

export const DEFAULT_PALETTE = PALETTES[0]

export function paletteById(id: string): Palette {
  return PALETTES.find((p) => p.id === id) ?? DEFAULT_PALETTE
}
