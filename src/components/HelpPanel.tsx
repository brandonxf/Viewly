import Icon from './Icon'

/** Ayuda con el Popover API: clic, teclado, Esc y cierre al pulsar fuera vienen del navegador. */
export default function HelpPanel() {
  return (
    <>
      <button type="button" className="icon-btn" popoverTarget="help-pop" title="¿No carga?" aria-label="¿No carga?">
        <Icon name="help" />
      </button>
      <div id="help-pop" className="help-pop" popover="auto" aria-labelledby="help-title">
        <h2 id="help-title">¿No carga?</h2>
        <p>No se puede detectar de forma fiable si un iframe fue bloqueado. Causas comunes:</p>
        <ul>
          <li>El servidor de desarrollo no está corriendo.</li>
          <li>El sitio envía <code>X-Frame-Options</code> o CSP <code>frame-ancestors</code>.</li>
          <li>Contenido mixto: una página HTTPS mostrando <code>http://localhost</code> (más probable en Safari).</li>
        </ul>
      </div>
    </>
  )
}
