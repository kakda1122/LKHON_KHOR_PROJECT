import React from 'react'

const events = [
  {
    id: 1,
    title: 'Evening Practice Session',
    date: '2026-08-12',
    desc: 'Join the rehearsal and learn Lkhon Khol performance techniques from master artisans.',
    icon: 'calendar_month'
  },
  {
    id: 2,
    title: 'Annual Performance Showcase',
    date: '2026-09-03',
    desc: 'The annual Lkhon Khol performance by our skilled troupe of traditional artists.',
    icon: 'theater_comedy'
  },
  {
    id: 3,
    title: 'Cultural Workshop',
    date: '2026-10-01',
    desc: 'A cultural workshop for beginners to learn the fundamentals of Lkhon Khol arts.',
    icon: 'school'
  }
]

export default function FeaturedEvents() {
  return (
    <section className="featured-section">
      <div className="container">
        <div style={{ marginBottom: 48 }}>
          <span style={{
            fontFamily: 'var(--font-label)',
            fontSize: 'var(--text-label-caps)',
            color: 'var(--primary)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: 8
          }}>
            Upcoming Events
          </span>
          <h2 className="section-title">Featured Programs</h2>
          <p className="section-subtitle">Join us in preserving Khmer cultural heritage</p>
        </div>
        <div className="grid grid-auto">
          {events.map(e => (
            <div className="event-card" key={e.id}>
              <div className="event-card-image">
                <span className="material-symbols-outlined" style={{ fontSize: 48 }}>{e.icon}</span>
                <div className="event-date-badge">
                  <span className="material-symbols-outlined" style={{ fontSize: 12, marginRight: 4 }}>schedule</span>
                  {e.date}
                </div>
              </div>
              <div className="event-card-body">
                <h4>{e.title}</h4>
                <p>{e.desc}</p>
                <a className="btn btn-primary btn-sm" href="/register">
                  <span className="material-symbols-outlined" style={{ fontSize: 14 }}>check</span>
                  Register
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}