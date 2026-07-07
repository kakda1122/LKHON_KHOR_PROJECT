import React, { useRef } from 'react'

type Item = { id: number, title: string, subtitle?: string }

export default function Carousel({ items, title }: { items: Item[], title?: string }) {
  const trackRef = useRef<HTMLDivElement>(null)

  function scroll(dir: 'left' | 'right') {
    if (!trackRef.current) return
    const amount = 320
    trackRef.current.scrollBy({
      left: dir === 'left' ? -amount : amount,
      behavior: 'smooth'
    })
  }

  return (
    <div className="carousel-section">
      <div className="container">
        <div className="carousel-header">
          {title && (
            <div>
              <span style={{
                fontFamily: 'var(--font-label)',
                fontSize: 'var(--text-label-caps)',
                color: 'var(--primary)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: 8
              }}>
                Gallery
              </span>
              <h3 className="section-title" style={{ fontSize: 'var(--text-headline-sm)' }}>{title}</h3>
            </div>
          )}
          <div className="carousel-nav">
            <button onClick={() => scroll('left')} aria-label="Previous">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button onClick={() => scroll('right')} aria-label="Next">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
        <div className="carousel-track" ref={trackRef}>
          {items.map(it => (
            <div key={it.id} className="carousel-item">
              <div className="card">
                <div className="carousel-item-image">
                  <span className="material-symbols-outlined" style={{ fontSize: 40 }}>palette</span>
                </div>
                <h4 style={{ marginTop: 12, fontFamily: 'var(--font-display)', fontSize: 'var(--text-headline-sm)', fontWeight: 600 }}>{it.title}</h4>
                {it.subtitle && (
                  <p style={{ color: 'var(--on-surface-variant)', fontSize: 'var(--text-body-md)', marginTop: 4 }}>
                    {it.subtitle}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}