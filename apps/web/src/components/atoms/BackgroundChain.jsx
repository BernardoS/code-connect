/**
 * Marca d'água decorativa inspirada nos elos do logotipo CodeConnect.
 */
export function BackgroundChain({ className = '' }) {
  return (
    <svg
      viewBox="0 0 280 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`.trim()}
    >
      <rect
        x="24"
        y="96"
        width="112"
        height="196"
        rx="56"
        stroke="currentColor"
        strokeWidth="36"
      />
      <rect
        x="144"
        y="24"
        width="112"
        height="196"
        rx="56"
        stroke="currentColor"
        strokeWidth="36"
      />
    </svg>
  )
}
