import { useRef, useState } from 'react'
import { DEFAULT_PHONE_FRAME, cutoutRect, rotateRect, type Device, type Rect } from '../devices'
import Icon from './Icon'
import { captureElement } from '../lib/capture'

interface Props {
  device: Device
  url: string
  scale: number
  rotated: boolean
  reloadKey: number
  onRotate?: () => void
  /** Registra el iframe para poder identificarlo en mensajes (sincronización). */
  registerFrame?: (id: string, el: HTMLIFrameElement | null) => void
  /** Si se pasa, muestra un slider de ancho (280–1920). */
  slider?: { value: number; onChange: (w: number) => void }
}

export default function DeviceFrame({ device, url, scale, rotated, reloadKey, onRotate, slider, registerFrame }: Props) {
  const boxRef = useRef<HTMLDivElement>(null)
  const [hint, setHint] = useState(false)
  const w = rotated ? device.height : device.width
  const h = rotated ? device.width : device.height

  // Marco de teléfono: bisel, esquinas y recorte (isla, notch, punch) o botón home, según el modelo
  const frame = device.group === 'phone' ? (device.frame ?? DEFAULT_PHONE_FRAME) : undefined
  const home = frame?.home
  const ring = '#15171c'
  const edge = '#3a3e49'
  const parts: { key: string; className: string; rect: Rect }[] = []
  let bodyStyle: React.CSSProperties | undefined
  let screenStyle: React.CSSProperties | undefined
  if (frame && home) {
    // Cuerpo con frente y barbilla gruesas; el bisel va como relleno, así que ocupa espacio en el layout
    const bw = device.width + home.side * 2
    const bh = device.height + home.forehead + home.chin
    const pad = rotated
      ? { top: home.side, right: home.chin, bottom: home.side, left: home.forehead }
      : { top: home.forehead, right: home.side, bottom: home.chin, left: home.side }
    bodyStyle = {
      padding: `${pad.top * scale}px ${pad.right * scale}px ${pad.bottom * scale}px ${pad.left * scale}px`,
      background: ring,
      borderRadius: 46 * scale,
      boxShadow: `0 0 0 ${1.5 * scale}px ${edge}, var(--shadow-device)`,
    }
    screenStyle = { borderRadius: 2 * scale, boxShadow: 'none' }
    const place = (r: Rect) => (rotated ? rotateRect(r, bw) : r)
    parts.push(
      { key: 'speaker', className: 'part speaker', rect: place({ x: (bw - 58) / 2, y: (home.forehead - 7) / 2, w: 58, h: 7, r: [3.5, 3.5, 3.5, 3.5] }) },
      { key: 'home', className: 'part home-btn', rect: place({ x: (bw - 48) / 2, y: bh - home.chin + (home.chin - 48) / 2, w: 48, h: 48, r: [24, 24, 24, 24] }) },
    )
  } else if (frame) {
    const b = frame.bezel * scale
    screenStyle = {
      borderRadius: frame.radius * scale,
      boxShadow: `0 0 0 ${b}px ${ring}, 0 0 0 ${b + 1.5 * scale}px ${edge}, var(--shadow-device)`,
    }
    const cut = cutoutRect(frame.cutout, device.width)
    if (cut) parts.push({ key: 'cutout', className: `part cutout ${frame.cutout}`, rect: rotated ? rotateRect(cut, device.width) : cut })
  }

  return (
    <figure className="frame">
      <figcaption>
        <span className="name">{device.name} <em>{w}×{h}</em></span>
        <button
          type="button"
          className="icon-btn sm"
          title="Captura de pantalla" aria-label={`Captura de ${device.name}`}
          onClick={() => {
            if (!boxRef.current) return
            captureElement(boxRef.current, `viewly-${device.id}-${w}x${h}.png`).catch(() => setHint(true))
          }}
        >
          <Icon name="camera" size={14} />
        </button>
        {onRotate && <button type="button" className="icon-btn sm" onClick={onRotate} title="Rotar" aria-label={`Rotar ${device.name}`}><Icon name="rotate" size={14} /></button>}
      </figcaption>
      {slider && (
        <input
          type="range"
          className="width-slider"
          min={280}
          max={1920}
          step={1}
          value={slider.value}
          aria-label="Ancho del frame"
          onChange={(e) => slider.onChange(Number(e.target.value))}
        />
      )}
      {/* El contenedor mide ancho*s × alto*s para no dejar huecos en el layout */}
      <div className={`device ${device.group}${rotated ? ' landscape' : ''}${home ? ' has-home' : ''}`} style={bodyStyle}>
        {parts.map((p) => (
          <span key={p.key} className={p.className} style={{ left: p.rect.x * scale, top: p.rect.y * scale, width: p.rect.w * scale, height: p.rect.h * scale, borderRadius: p.rect.r.map((v) => `${v * scale}px`).join(' ') }} />
        ))}
        <div ref={boxRef} className="frame-box" style={{ width: w * scale, height: h * scale, ...screenStyle }}>
          <iframe
            key={`${url}|${reloadKey}`}
            ref={(el) => registerFrame?.(device.id, el)}
            src={url}
            title={device.name}
            style={{ width: w, height: h, transform: `scale(${scale})`, transformOrigin: 'top left' }}
          />
        </div>
      </div>
      {hint && (
        <p className="capture-hint">
          No se pudo capturar. El navegador no permite leer un iframe de otro origen; la captura usa
          «compartir esta pestaña» y puede estar cancelada o no soportada. Alternativas: la captura del SO,
          o en las DevTools de la propia página, clic derecho en el elemento → «Capture node screenshot».{' '}
          <button type="button" onClick={() => setHint(false)}>Cerrar</button>
        </p>
      )}
    </figure>
  )
}
