/**
 * CircuitTrace
 * ------------
 * Elemento "firma" del diseño: una traza de circuito impreso (PCB) dibujada
 * en SVG, con quiebres de 90° y nodos (vías) circulares, tal como en el
 * isotipo de ESYFY. Un segmento de trazo se anima recorriendo la línea
 * para sugerir una señal viajando por la placa — sutil, continuo, sin
 * distraer del contenido.
 *
 * Es decorativo (aria-hidden) y se posiciona detrás de las tarjetas.
 */
export function CircuitTrace() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 60"
      preserveAspectRatio="none"
      className="pointer-events-none absolute left-0 top-0 h-full w-full opacity-60"
    >
      {/* Traza base, estática, apenas visible: da estructura constante */}
      <path
        d="M40 30 H240 L280 10 H520 L560 30 H760"
        fill="none"
        stroke="rgba(12,213,244,0.14)"
        strokeWidth="1.5"
      />
      {/* Segmento animado: "pulso" que recorre la misma traza en bucle */}
      <path
        d="M40 30 H240 L280 10 H520 L560 30 H760"
        fill="none"
        stroke="#0cd5f4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="40 200"
        className="animate-trace-flow"
      />
      {/* Nodos / vías, como en el logo */}
      {[40, 280, 520, 760].map((cx) => (
        <circle key={cx} cx={cx} cy={cx === 280 || cx === 520 ? 10 : 30} r="3" fill="#0cd5f4" fillOpacity="0.5" />
      ))}
    </svg>
  )
}
