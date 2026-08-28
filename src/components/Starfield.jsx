import { useMemo } from 'react'
import './Starfield.css'

// A lightweight, dependency-free starfield built from CSS-animated dots.
// Deliberately avoids canvas so it stays cheap on low-power mobile devices.
function seededRandom(seed) {
  let value = seed
  return () => {
    value = (value * 9301 + 49297) % 233280
    return value / 233280
  }
}

export default function Starfield({ count = 90, seed = 7, drift = false, className = '' }) {
  const stars = useMemo(() => {
    const rand = seededRandom(seed)
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      top: rand() * 100,
      left: rand() * 100,
      size: rand() * 1.6 + 0.6,
      delay: rand() * 6,
      duration: rand() * 3 + 2.5,
      opacity: rand() * 0.5 + 0.35,
    }))
  }, [count, seed])

  return (
    <div className={`starfield ${drift ? 'starfield--drift' : ''} ${className}`} aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          className="starfield__star"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
            opacity: s.opacity,
          }}
        />
      ))}
    </div>
  )
}
