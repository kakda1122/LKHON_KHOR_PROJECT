import React, { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const items = [
  { id: 1, nameKey: 'item_detail.product_1', price: 125, desc: 'Handcrafted using traditional Khmer papier-mâché techniques. Finished with genuine 24k gold leaf accents and authentic natural pigments for archival-grade longevity.', category: 'Masks', stock: 10, img: 'https://tse1.mm.bing.net/th/id/OIP.15_1OCxRJC3t_SCY0CbzzQHaHU?rs=1&pid=ImgDetMain&o=7&rm=3' },
  { id: 2, nameKey: 'item_detail.product_2', price: 140, desc: 'A majestic Lkhon Khol Ream mask in dark green and gold. Intricate crown details with warm amber tones, reflecting royal court aesthetics.', category: 'Masks', stock: 25, img: 'https://tse1.mm.bing.net/th/id/OIP.15_1OCxRJC3t_SCY0CbzzQHaHU?rs=1&pid=ImgDetMain&o=7&rm=3' },
  { id: 3, nameKey: 'item_detail.product_3', price: 110, desc: 'A fierce red Krut mask featuring sharp beak and expressive eyes. Sculptural depth with vibrant scarlet paint for the powerful giant character.', category: 'Masks', stock: 5, img: 'https://tse1.mm.bing.net/th/id/OIP.15_1OCxRJC3t_SCY0CbzzQHaHU?rs=1&pid=ImgDetMain&o=7&rm=3' },
  { id: 4, nameKey: 'item_detail.product_4', price: 250, desc: 'Complete Lkhon Khol costume with gold-embroidered sampot and traditional jewelry. Handwoven silk with intricate Kbach patterns.', category: 'Clothing', stock: 15, img: 'https://tse1.mm.bing.net/th/id/OIP.15_1OCxRJC3t_SCY0CbzzQHaHU?rs=1&pid=ImgDetMain&o=7&rm=3' },
  { id: 5, nameKey: 'item_detail.product_5', price: 65, desc: 'Traditional Khmer ornaments with intricate floral engravings. Made from brass with gold plating, designed for dance performances.', category: 'Accessories', stock: 8, img: 'https://tse1.mm.bing.net/th/id/OIP.15_1OCxRJC3t_SCY0CbzzQHaHU?rs=1&pid=ImgDetMain&o=7&rm=3' },
  { id: 6, nameKey: 'item_detail.product_6', price: 75, desc: 'A set of miniature masks featuring key characters: monkey, giant, and celestial being. Perfect for collectors and cultural enthusiasts.', category: 'Masks', stock: 20, img: 'https://tse1.mm.bing.net/th/id/OIP.15_1OCxRJC3t_SCY0CbzzQHaHU?rs=1&pid=ImgDetMain&o=7&rm=3' },
]

// Cart/Favorites helper functions (same pattern as Shop.tsx)
function getCart(): any[] {
  try { return JSON.parse(localStorage.getItem('cart') || '[]') } catch { return [] }
}
function saveCart(cart: any[]) {
  localStorage.setItem('cart', JSON.stringify(cart))
}
function getFavorites(): number[] {
  try { return JSON.parse(localStorage.getItem('favorites') || '[]') } catch { return [] }
}
function saveFavorites(favs: number[]) {
  localStorage.setItem('favorites', JSON.stringify(favs))
}
const featuresList = [
  'Authentic Heritage Craftsmanship',
  'Premium Handmade Quality',
  'Perfect Decoration Piece',
  'Traditional Khmer Design'
]

export default function ItemDetail() {
  const { t } = useTranslation()
  const { id } = useParams()
  const nav = useNavigate()
  const item = items.find(i => String(i.id) === id) || items[0]
  const related = items.filter(i => i.id !== item.id && i.category === item.category).slice(0, 3)
  const [selectedImg, setSelectedImg] = useState(item.img)
  const [favorites, setFavoritesState] = useState<number[]>(getFavorites())
  const [cartMsg, setCartMsg] = useState<number | null>(null)

  function buy() {
    // Also add to cart before navigating to purchase
    addToCart(item)
    nav('/purchase')
  }

  function addToCart(item: any) {
    const cart = getCart()
    const existing = cart.find((c: any) => c.id === item.id)
    if (existing) {
      existing.qty = (existing.qty || 1) + 1
    } else {
      cart.push({ ...item, qty: 1 })
    }
    saveCart(cart)
    setCartMsg(item.id)
    setTimeout(() => setCartMsg(null), 1500)
    window.dispatchEvent(new Event('cartUpdated'))
  }

  function toggleFavorite(e: React.MouseEvent, id: number) {
    e.stopPropagation()
    let favs = getFavorites()
    if (favs.includes(id)) {
      favs = favs.filter(f => f !== id)
    } else {
      favs.push(id)
    }
    saveFavorites(favs)
    setFavoritesState(favs)
  }
  // Generate placeholder thumbnails if no real images available
  const thumbnails = item.img
    ? [item.img, item.img, item.img]
    : ['', '', '']

  return (
    <div className="product-detail-container">
      {/* Breadcrumbs */}
      <nav className="product-breadcrumb">
        <Link to="/shop">Shop</Link>
        <span className="breadcrumb-sep">›</span>
        <Link to="/shop">{item.category}</Link>
        <span className="breadcrumb-sep">›</span>
        <span className="current">{t(item.nameKey).split(' ')[0]}</span>
      </nav>

      {/* Product Detail Section */}
      <section className="product-detail">
        {/* Gallery */}
        <div className="gallery">
          <div className="main-image">
            {item.img ? (
              <img src={selectedImg} alt={t(item.nameKey)} />
            ) : (
              <div className="no-image-placeholder">
                <span className="material-symbols-outlined" style={{ fontSize: 64 }}>
                  {item.category === 'Masks' ? 'masks' : item.category === 'Clothing' ? 'checkroom' : 'diamond'}
                </span>
              </div>
            )}
          </div>
          <div className="thumbs">
            {thumbnails.map((thumb, idx) => (
              thumb ? (
                <img
                  key={idx}
                  src={thumb}
                  alt={`${t(item.nameKey)} view ${idx + 1}`}
                  className={selectedImg === thumb ? 'active' : ''}
                  onClick={() => setSelectedImg(thumb)}
                />
              ) : (
                <div key={idx} className="thumb-placeholder" onClick={() => setSelectedImg('')}>
                  <span className="material-symbols-outlined" style={{ fontSize: 24 }}>image</span>
                </div>
              )
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="info">
          <span className="category-badge">Ghost Ceremony</span>

          <h1>{t(item.nameKey)}</h1>

          <h2 className="price">${item.price.toFixed(2)}</h2>

          <p className="description">{item.desc}</p>

          <ul className="features">
            {featuresList.map((f, i) => (
              <li key={i}>
                <span className="check-icon">✓</span>
                {f}
              </li>
            ))}
          </ul>

          <button className="add-to-cart-btn" onClick={() => addToCart(item)}>
            <span className="material-symbols-outlined" style={{ fontSize: 18, marginRight: 8 }}>
              {cartMsg === item.id ? 'check' : 'shopping_cart'}
            </span>
            {cartMsg === item.id ? 'Added!' : 'Add To Cart'}
          </button>

          <button
            className={`shop-fav-btn ${favorites.includes(item.id) ? 'fav-active' : ''}`}
            onClick={(e) => toggleFavorite(e, item.id)}
            style={{ marginTop: 12, background: 'none', border: '1px solid #D8B15B', borderRadius: 8, padding: '10px 20px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8, color: '#fff' }}
          >
            <span className="material-symbols-outlined">
              {favorites.includes(item.id) ? 'favorite' : 'favorite_border'}
            </span>
            {favorites.includes(item.id) ? 'Saved to Favorites' : 'Add to Favorites'}
          </button>

          <div className="cart-msg" style={{ marginTop: 8 }}>
            {cartMsg && cartMsg === item.id && (
              <span style={{ color: '#4CAF50', fontSize: 14 }}>✓ Item added to cart!</span>
            )}
          </div>
          <p className="stock-info">
            <span className="material-symbols-outlined" style={{ fontSize: 16 }}>inventory_2</span>
            Stock: {item.stock} — SKU: LK-{item.category.substring(0, 3).toUpperCase()}-{String(item.id).padStart(3, '0')}
          </p>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="related-section">
          <div className="related-header">
            <h3>Related Products</h3>
            <Link to="/shop" className="view-all-link">VIEW ALL</Link>
          </div>
          <div className="related">
            {related.map(r => (
              <div className="card" key={r.id} onClick={() => nav(`/item/${r.id}`)}>
                <div className="card-img">
                  {r.img ? (
                    <img src={r.img} alt={t(r.nameKey)} />
                  ) : (
                    <div className="card-img-placeholder">
                      <span className="material-symbols-outlined" style={{ fontSize: 36 }}>masks</span>
                    </div>
                  )}
                </div>
                <div className="card-body">
                  <h3>{t(r.nameKey)}</h3>
                  <p>${r.price.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}