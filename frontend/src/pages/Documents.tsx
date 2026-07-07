import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

interface LinkItem {
  label: string
  url: string
}

interface DocItem {
  id: number
  titleKey: string
  descKey: string
  type: string
  icon: string
  emoji: string
  format: string
  year: string
  videoSrc?: string
  posterSrc?: string
  links?: LinkItem[]
}

const docs: DocItem[] = [
  { id: 1, titleKey: 'doc_1_title', descKey: 'doc_1_desc', type: 'Video', icon: 'videocam', emoji: '🎥', format: 'MP4', year: '2010', videoSrc: '/videos/performance-2010.mp4', posterSrc: '/videos/poster-performance.jpg', links: [{ label: 'Watch on YouTube', url: 'https://youtu.be/1DDp6sCdjOI' }, { label: 'Alternative Link', url: 'https://youtu.be/NUw0wK_04QM' }] },
  { id: 2, titleKey: 'doc_2_title', descKey: 'doc_2_desc', type: 'Document', icon: 'description', emoji: '📄', format: 'PDF', year: '2015', links: [{ label: 'UNESCO Document', url: 'https://ich.unesco.org/doc/src/37696.pdf' }, { label: 'APSARA Archive', url: 'https://apsaraauthority.gov.kh/apsara-authority-main/apsara-documentation-database/' }] },
  { id: 3, titleKey: 'doc_3_title', descKey: 'doc_3_desc', type: 'Image', icon: 'photo_library', emoji: '🖼️', format: 'JPG', year: '2018', links: [{ label: 'View Gallery', url: 'https://apsaraauthority.gov.kh/apsara-authority-main/apsara-documentation-database/' }] },
  { id: 4, titleKey: 'doc_4_title', descKey: 'doc_4_desc', type: 'Document', icon: 'book', emoji: '📖', format: 'PDF', year: '2020' },
  { id: 5, titleKey: 'doc_5_title', descKey: 'doc_5_desc', type: 'Audio', icon: 'music_note', emoji: '🎵', format: 'MP3', year: '2021' },
  { id: 6, titleKey: 'doc_6_title', descKey: 'doc_6_desc', type: 'Video', icon: 'videocam', emoji: '🎬', format: 'MP4', year: '2023', videoSrc: '/videos/recent-showcase.mp4', posterSrc: '/videos/poster-showcase.jpg', links: [{ label: 'Watch on YouTube', url: 'https://youtu.be/example' }] },
]

// Real images from the project's homepage and other pages
const heroImage = 'https://i.pinimg.com/736x/26/ea/6b/26ea6b81193395b35732441b299d2599.jpg'
const featuredImage = 'https://i.pinimg.com/736x/72/d1/21/72d1215b0d2a732c86057c8170f66671.jpg'
const historyImage = 'https://i.pinimg.com/originals/4e/4a/9b/4e4a9bd5f5349d93a0f5f4133849c4d4.jpg'
const gestureImage = 'https://pbs.twimg.com/media/DlwRETsUUAAcAHl.jpg'

const collections = [
  {
    id: 'dance',
    title: 'Royal Ballet',
    desc: 'Ancient classical performances preserved in high definition.',
    category: 'Dance',
    img: 'https://i.pinimg.com/736x/26/ea/6b/26ea6b81193395b35732441b299d2599.jpg'
  },
  {
    id: 'history',
    title: 'Old Photographs',
    desc: 'Rare historical collections from the Angkorian era.',
    category: 'History',
    img: 'https://i.pinimg.com/736x/72/d1/21/72d1215b0d2a732c86057c8170f66671.jpg'
  },
  {
    id: 'temple',
    title: 'Artifacts',
    desc: 'Traditional Khmer sculptures and ceremonial objects.',
    category: 'Temple',
    img: gestureImage
  },
]

// Images for the archive timeline cards
const archiveImages: Record<number, string> = {
  1: 'https://i.pinimg.com/736x/26/ea/6b/26ea6b81193395b35732441b299d2599.jpg',
  2: featuredImage,
  3: historyImage,
  4: gestureImage,
  5: 'https://i.pinimg.com/originals/4e/4a/9b/4e4a9bd5f5349d93a0f5f4133849c4d4.jpg',
  6: 'https://cdn.pixabay.com/photo/2022/11/29/08/14/show-7623982_1280.jpg',
}

export default function Documents() {
  const { t } = useTranslation()
  const [email, setEmail] = useState('')

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      alert('Thank you for subscribing!')
      setEmail('')
    }
  }

  const featured = docs[0]

  return (
    <div className="library-page">

      {/* ===== HERO SECTION ===== */}
      <section className="lib-hero" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.6), rgba(0,0,0,.7)), url(${heroImage})` }}>
        <div className="lib-hero-overlay"></div>
        <div className="lib-hero-content">
          <span className="lib-subtitle">Traditional Heritage</span>
          <h1>
            Discover Cambodia's <br />
            Cultural Archive
          </h1>
          <p>
            Explore thousands of historical collections,
            performances and cultural heritage preserved
            for future generations.
          </p>
          <div className="lib-hero-btns">
            <button className="lib-btn">Explore Archive</button>
            <button className="lib-btn-outline">Learn More</button>
          </div>
        </div>
      </section>

      {/* ===== FEATURED ARCHIVE ===== */}
      <section className="lib-section">
        <h2 className="lib-section-title">Featured Archive</h2>
        <div className="lib-featured">
          <div className="lib-featured-image">
            <img
              src={featuredImage}
              alt="Angkor Wat bas-relief depicting dancers"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div className="lib-featured-content">
            <span className="lib-featured-tag">Royal Collection</span>
            <h2>{t(`documents.${featured.titleKey}`)}</h2>
            <p>{t(`documents.${featured.descKey}`)}</p>
            <button className="lib-btn">Read More</button>
          </div>
        </div>
      </section>

      {/* ===== COLLECTION EXPLORER ===== */}
      <section className="lib-section">
        <h2 className="lib-section-title">Collection Explorer</h2>
        <div className="lib-grid">
          {collections.map(c => (
            <div className="lib-card" key={c.id}>
              <div className="lib-card-image">
                <img
                  src={c.img}
                  alt={c.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="lib-card-content">
                <span className="lib-card-category">{c.category}</span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== ALL ARCHIVE DOCUMENTS ===== */}
      <section className="lib-section">
        <h2 className="lib-section-title">Full Archive</h2>
        <div className="lib-archive-row">
          {docs.map(d => {
            const docImg = archiveImages[d.id] || ''
            return (
              <div className="lib-archive-card-row" key={d.id}>
                <div className="lib-archive-row-top">
                  {docImg ? (
                    <div className="lib-archive-thumb">
                      <img
                        src={docImg}
                        alt={t(`documents.${d.titleKey}`)}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '16px' }}
                      />
                    </div>
                  ) : (
                    <div className="lib-archive-icon">{d.emoji}</div>
                  )}
                  <div className="lib-archive-info">
                    <span className="lib-archive-year-badge">{d.year}</span>
                    <h3>{t(`documents.${d.titleKey}`)}</h3>
                    <span>{d.type} • {d.format}</span>
                  </div>
                </div>
                <p className="lib-archive-desc">{t(`documents.${d.descKey}`)}</p>
                {d.videoSrc && (
                  <button className="lib-archive-btn">
                    <span>▶</span> {t('documents.play_video')}
                  </button>
                )}
                {d.links && d.links.length > 0 && (
                  <div className="lib-archive-links">
                    <p className="lib-links-label">{t('documents.external_resources')}</p>
                    {d.links.map((link, i) => (
                      <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="lib-archive-link">
                        <span>🔗</span>
                        <span className="lib-link-text">{link.label}</span>
                        <span className="lib-link-arrow">→</span>
                      </a>
                    ))}
                  </div>
                )}
                {!d.videoSrc && (!d.links || d.links.length === 0) && (
                  <p className="lib-archive-coming">{t('documents.coming_soon')}</p>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* ===== NEWSLETTER ===== */}
      <section className="lib-newsletter">
        <h2>Stay Updated</h2>
        <p>Receive the latest archive updates and new collections.</p>
        <form className="lib-subscribe" onSubmit={handleSubscribe}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="lib-btn">Subscribe</button>
        </form>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="lib-footer">
        <div>© 2026 Library Archive</div>
        <div>Cambodia Heritage</div>
      </footer>

    </div>
  )
}