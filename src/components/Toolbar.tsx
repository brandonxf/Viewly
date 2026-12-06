import { useState } from 'react'
import QrDialog from './QrDialog'
import Icon from './Icon'
import HelpPanel from './HelpPanel'

export type Zoom = 'fit' | number

export const ZOOM_OPTIONS: { value: Zoom; label: string }[] = [
  { value: 'fit', label: 'Ajustar' },
  { value: 0.25, label: '25%' },
  { value: 0.5, label: '50%' },
  { value: 0.75, label: '75%' },
  { value: 1, label: '100%' },
]

interface Props {
  url: string
  onSubmitUrl: (raw: string) => void
  onReload: () => void
  zoom: Zoom
  onZoom: (z: Zoom) => void
  syncScroll: boolean
  onSyncScroll: (v: boolean) => void
}

export default function Toolbar({ url, onSubmitUrl, onReload, zoom, onZoom, syncScroll, onSyncScroll }: Props) {
  const [draft, setDraft] = useState(url)
  const [qr, setQr] = useState(false)

  return (
    <header className="toolbar">
      <h1 className="brand">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
          <rect x="2.5" y="4.5" width="14" height="10" rx="1.5" />
          <rect x="13" y="8.5" width="8.5" height="11" rx="1.5" />
        </svg>
        Viewly
      </h1>
      <form
        className="url-form"
        onSubmit={(e) => {
          e.preventDefault()
          onSubmitUrl(draft)
        }}
      >
        <div className="field-wrap">
          <Icon name="globe" />
          <input
            id="url"
            aria-label="URL del proyecto"
            value={draft}
            placeholder="localhost:5173 o 5173"
            spellCheck={false}
            autoComplete="off"
            onChange={(e) => setDraft(e.target.value)}
          />
        </div>
        <button type="submit" className="primary">Abrir</button>
      </form>
      <div className="actions">
        <button type="button" className="icon-btn" onClick={onReload} disabled={!url} title="Recargar (R)" aria-label="Recargar frames">
          <Icon name="reload" />
        </button>
        <div className="segmented" role="group" aria-label="Zoom" title="Atajo F: Ajustar">
          {ZOOM_OPTIONS.map((o) => (
            <button
              key={String(o.value)}
              type="button"
              aria-pressed={o.value === zoom}
              onClick={() => onZoom(o.value)}
            >
              {o.label}
            </button>
          ))}
        </div>
        <label className="switch" title="Sincroniza scroll y navegación entre frames (requiere public/sync.js en tu proyecto)">
          <input type="checkbox" checked={syncScroll} onChange={(e) => onSyncScroll(e.target.checked)} />
          <span className="track" />
          Sync
        </label>
        <button type="button" className="icon-btn" onClick={() => setQr(true)} disabled={!url} title="Abrir en un teléfono (QR)" aria-label="Abrir en un teléfono con código QR">
          <Icon name="qr" />
        </button>
        <HelpPanel />
      </div>
      {qr && <QrDialog url={url} onClose={() => setQr(false)} />}
    </header>
  )
}
