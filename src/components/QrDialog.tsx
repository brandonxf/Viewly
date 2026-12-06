import { useEffect, useRef, useState } from 'react'
import QRCode from 'qrcode'

interface Props {
  url: string
  onClose: () => void
}

const isLocal = (u: string) => /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])/i.test(u)

const outside = (e: React.PointerEvent, dialog: HTMLDialogElement) => {
  const r = dialog.getBoundingClientRect()
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
}

export default function QrDialog({ url, onClose }: Props) {
  const [value, setValue] = useState(url)
  const [img, setImg] = useState('')
  const ref = useRef<HTMLDialogElement>(null)
  const pressedOutside = useRef(false)

  useEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
  }, [])

  useEffect(() => {
    if (!value) return setImg('')
    QRCode.toDataURL(value, { margin: 1, width: 240 }).then(setImg, () => setImg(''))
  }, [value])

  // closedby="any" cierra al pulsar fuera; donde no existe (Safari) se reproduce a mano
  const lightDismiss = typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)

  return (
    <dialog
      ref={ref}
      aria-labelledby="qr-title"
      {...({ closedby: 'any' } as object)}
      onClose={onClose}
      onPointerDown={lightDismiss ? (e) => { pressedOutside.current = !!ref.current && outside(e, ref.current) } : undefined}
      onPointerUp={lightDismiss ? (e) => { if (pressedOutside.current && ref.current && outside(e, ref.current)) ref.current.close() } : undefined}
    >
      <div className="dialog-body">
        <h1 id="qr-title">Abrir en un teléfono real</h1>
        <label className="visually-hidden" htmlFor="qr-url">URL para el código QR</label>
        <input id="qr-url" value={value} onChange={(e) => setValue(e.target.value)} spellCheck={false} />
        {isLocal(value) && (
          <p className="warn">
            «localhost» en el teléfono apunta al propio teléfono. Cambia el host por la IP de tu PC en la red
            (por ejemplo <code>http://192.168.1.20:5173</code>) y arranca tu servidor con acceso de red
            (en Vite, <code>--host</code>).
          </p>
        )}
        {img && <img src={img} alt="Código QR de la URL" width={240} height={240} />}
        <form method="dialog">
          <button type="submit" className="btn">Cerrar</button>
        </form>
      </div>
    </dialog>
  )
}
