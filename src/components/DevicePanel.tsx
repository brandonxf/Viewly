import { useState } from 'react'
import Icon from './Icon'
import { DEVICES, GROUP_LABELS, type Device, type DeviceGroup } from '../devices'

interface Props {
  custom: Device[]
  enabled: string[]
  onToggle: (id: string) => void
  onAdd: (name: string, width: number, height: number) => void
  onRemove: (id: string) => void
  freeOn: boolean
  onFreeToggle: () => void
}

const GROUPS: DeviceGroup[] = ['phone', 'tablet', 'desktop', 'custom']

export default function DevicePanel({ custom, enabled, onToggle, onAdd, onRemove, freeOn, onFreeToggle }: Props) {
  const [name, setName] = useState('')
  const [w, setW] = useState('')
  const [h, setH] = useState('')
  const all = [...DEVICES, ...custom]

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const width = Math.round(Number(w))
    const height = Math.round(Number(h))
    if (!(width >= 200 && width <= 4000 && height >= 200 && height <= 4000)) return
    onAdd(name.trim() || `Custom ${width}×${height}`, width, height)
    setName('')
    setW('')
    setH('')
  }

  return (
    <aside className="device-panel" aria-label="Dispositivos">
      <h2>Dispositivos</h2>
      {GROUPS.map((g) => {
        const list = all.filter((d) => d.group === g)
        if (!list.length) return null
        return (
          <section key={g}>
            <h3><Icon name={g} size={13} /> {GROUP_LABELS[g]}</h3>
            {list.map((d) => (
              <label key={d.id} className="check">
                <input type="checkbox" checked={enabled.includes(d.id)} onChange={() => onToggle(d.id)} />
                <span>{d.name}</span>
                <small>{d.width}×{d.height}</small>
                {d.group === 'custom' && (
                  <button type="button" className="x" title="Quitar" aria-label={`Quitar ${d.name}`} onClick={(e) => { e.preventDefault(); onRemove(d.id) }}><Icon name="close" size={12} /></button>
                )}
              </label>
            ))}
          </section>
        )
      })}
      <section>
        <h3>Ancho libre</h3>
        <label className="check">
          <input type="checkbox" checked={freeOn} onChange={onFreeToggle} />
          <span>Frame con slider</span>
        </label>
      </section>
      <form className="add-device" onSubmit={submit}>
        <h3>Añadir dispositivo</h3>
        <input aria-label="Nombre del dispositivo" placeholder="Nombre" value={name} onChange={(e) => setName(e.target.value)} />
        <div className="row">
          <input type="number" aria-label="Ancho en píxeles" placeholder="Ancho" min={200} max={4000} value={w} onChange={(e) => setW(e.target.value)} required />
          <input type="number" aria-label="Alto en píxeles" placeholder="Alto" min={200} max={4000} value={h} onChange={(e) => setH(e.target.value)} required />
        </div>
        <button type="submit" className="btn">Añadir</button>
      </form>
    </aside>
  )
}
