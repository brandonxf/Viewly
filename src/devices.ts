export type DeviceGroup = 'phone' | 'tablet' | 'desktop' | 'custom'

/** Recorte de la pantalla: isla (iPhone Pro), notch (iPhone 14 y anteriores), punch (cámara perforada Samsung/Pixel). */
export type Cutout = 'island' | 'notch' | 'punch' | 'none'

/** Cómo se dibuja el teléfono alrededor de la pantalla (medidas en px CSS, sin escalar). */
export interface FrameSpec {
  cutout: Cutout
  /** Radio de las esquinas de la pantalla. */
  radius: number
  /** Grosor del bisel alrededor de la pantalla. */
  bezel: number
  /** Teléfonos con botón home (iPhone SE): frente y barbilla gruesas, sin recorte. */
  home?: { forehead: number; chin: number; side: number }
}

export interface Device {
  id: string
  name: string
  width: number
  height: number
  group: DeviceGroup
  enabledByDefault: boolean
  frame?: FrameSpec
}

const ISLAND: FrameSpec = { cutout: 'island', radius: 55, bezel: 9 }
const NOTCH: FrameSpec = { cutout: 'notch', radius: 47, bezel: 9 }
const PUNCH: FrameSpec = { cutout: 'punch', radius: 38, bezel: 8 }

export const DEVICES: Device[] = [
  { id: 'iphone-se', name: 'iPhone SE', width: 375, height: 667, group: 'phone', enabledByDefault: false, frame: { cutout: 'none', radius: 0, bezel: 0, home: { forehead: 72, chin: 84, side: 14 } } },
  { id: 'iphone-14', name: 'iPhone 14', width: 390, height: 844, group: 'phone', enabledByDefault: true, frame: NOTCH },
  { id: 'iphone-14-pro', name: 'iPhone 14 Pro', width: 393, height: 852, group: 'phone', enabledByDefault: false, frame: ISLAND },
  { id: 'iphone-15-pro-max', name: 'iPhone 15 Pro Max', width: 430, height: 932, group: 'phone', enabledByDefault: false, frame: ISLAND },
  { id: 'galaxy-s23', name: 'Galaxy S23', width: 360, height: 780, group: 'phone', enabledByDefault: false, frame: PUNCH },
  { id: 'galaxy-s23-ultra', name: 'Galaxy S23 Ultra', width: 384, height: 824, group: 'phone', enabledByDefault: false, frame: { ...PUNCH, radius: 30 } },
  { id: 'pixel-7', name: 'Pixel 7', width: 412, height: 915, group: 'phone', enabledByDefault: false, frame: { ...PUNCH, radius: 44 } },
  { id: 'ipad', name: 'iPad', width: 768, height: 1024, group: 'tablet', enabledByDefault: true },
  { id: 'laptop', name: 'Laptop', width: 1280, height: 800, group: 'desktop', enabledByDefault: true },
  { id: 'desktop', name: 'Desktop', width: 1920, height: 1080, group: 'desktop', enabledByDefault: false },
]

export const GROUP_LABELS: Record<DeviceGroup, string> = {
  phone: 'Teléfonos',
  tablet: 'Tablets',
  desktop: 'Escritorio',
  custom: 'Personalizados',
}

/** Teléfono sin datos de marco (p. ej. guardado antes de existir `frame`): pantalla lisa con bisel fino. */
export const DEFAULT_PHONE_FRAME: FrameSpec = { cutout: 'none', radius: 34, bezel: 9 }

/** Rectángulo en px CSS (sin escalar) con radios de esquina [tl, tr, br, bl]. */
export interface Rect { x: number; y: number; w: number; h: number; r: [number, number, number, number] }

/** Recorte de la pantalla en vertical, relativo a la pantalla. */
export function cutoutRect(cutout: Cutout, screenW: number): Rect | null {
  switch (cutout) {
    case 'island': return { x: (screenW - 126) / 2, y: 11, w: 126, h: 37, r: [18.5, 18.5, 18.5, 18.5] }
    case 'notch': return { x: (screenW - 162) / 2, y: 0, w: 162, h: 30, r: [0, 0, 20, 20] }
    case 'punch': return { x: (screenW - 12) / 2, y: 12, w: 12, h: 12, r: [6, 6, 6, 6] }
    default: return null
  }
}

/** Pasa un rectángulo vertical a horizontal: el borde superior pasa a ser el izquierdo. */
export function rotateRect(rect: Rect, portraitW: number): Rect {
  const [tl, tr, br, bl] = rect.r
  return { x: rect.y, y: portraitW - rect.x - rect.w, w: rect.h, h: rect.w, r: [tr, br, bl, tl] }
}

/** Espacio extra (px CSS) que el marco añade a la pantalla; solo los teléfonos con botón home. */
export function frameExtra(frame: FrameSpec | undefined, rotated: boolean): { w: number; h: number } {
  const home = frame?.home
  if (!home) return { w: 0, h: 0 }
  const portrait = { w: home.side * 2, h: home.forehead + home.chin }
  return rotated ? { w: portrait.h, h: portrait.w } : portrait
}
