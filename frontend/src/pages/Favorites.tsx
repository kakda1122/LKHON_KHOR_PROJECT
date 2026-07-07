import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const allItems = [
  { id: 1, nameKey: 'shop.product_1', price: 125, category: 'Masks', img: 'https://tse1.mm.bing.net/th/id/OIP.15_1OCxRJC3t_SCY0CbzzQHaHU?rs=1&pid=ImgDetMain&o=7&rm=3' },
  { id: 2, nameKey: 'shop.product_2', price: 140, category: 'Masks', img: 'https://tse1.mm.bing.net/th/id/OIP.15_1OCxRJC3t_SCY0CbzzQHaHU?rs=1&pid=ImgDetMain&o=7&rm=3' },
  { id: 3, nameKey: 'shop.product_3', price: 110, category: 'Masks', img: 'https://tse1.mm.bing.net/th/id/OIP.15_1OCxRJC3t_SCY0CbzzQHaHU?rs=1&pid=ImgDetMain&o=7&rm=3' },
  { id: 4, nameKey: 'shop.product_4', price: 250, category: 'Clothing', img: 'https://tse4.mm.bing.net/th/id/OIP.BrQHf_fCPErsh5eOGXPf0gHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3' },
  { id: 5, nameKey: 'shop.product_5', price: 65, category: 'Accessories', img: 'https://i.pinimg.com/736x/99/8b/95/998b95d475190f514b23ffa194dc1562.jpg' },
  { id: 6, nameKey: 'shop.product_6', price: 75, category: 'Masks', img: 'https://tse1.mm.bing.net/th/id/OIP.15_1OCxRJC3t_SCY0CbzzQHaHU?rs=1&pid=ImgDetMain&o=7&rm=3' },
]

function getFavorites(): number[] {
  try { return JSON.parse(localStorage.getItem('favorites') || '[]') } catch { return [] }
}
function saveFavorites(favs: number[]) {
  localStorage.setItem('favorites', JSON.stringify(favs))
}
function getCart(): any[] {
  try { return JSON.parse(localStorage.getItem('cart') || '[]') } catch { return [] }
}
function saveCart(cart: any[]) {
  localStorage.setItem('cart', JSON.stringify(cart))
}

export default function Favorites() {
  const { t } = useTranslation()
  const nav = useNavigate()
  const [favIds, setFavIds] = useState<number[]>(getFavorites())
  const [added, setAdded] = useState<number | null>(null)

  const favItems = allItems.filter(item => favIds.includes(item.id))

  function removeFav(e: React.MouseEvent, id: number) {
    e.stopPropagation()
    const updated = favIds.filter(f => f !== id)
    saveFavorites(updated)
    setFavIds(updated)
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
    setAdded(item.id)
    setTimeout(() => setAdded(null), 1500)
    window.dispatchEvent(new Event('cartUpdated'))
  }

  return (
    <div className="fav-page">
      <div className="fav-container">
        <nav className="fav-breadcrumb">
          <Link to="/shop">Shop</Link>
          <span className="fav-breadcrumb-sep">›</span>
          <span className="fav-breadcrumb-current">My Favorites</span>
        </nav>

        <div className="fav-header">
          <h1>My Favorites</h1>
          {favItems.length > 0 && (
            <span className="fav-count">{favItems.length} items</span>
          )}
        </div>

        {favItems.length === 0 ? (
          <div className="fav-empty">
            <span className="material-symbols-outlined" style={{ fontSize: 64, color: '#D8B15B', opacity: 0.4 }}>favorite</span>
            <h2>No Favorites Yet</h2>
            <p>Save items you love by tapping the heart icon.</p>
            <Link to="/shop" className="fav-btn-primary">Browse Shop</Link>
          </div>
        ) : (
          <div className="fav-grid">
            {favItems.map(item => (
              <div className="fav-card" key={item.id} onClick={() => nav(`/item/${item.id}`)}>
                <div className="fav-card-image">
                  {item.img ? (
                    <img src={item.img} alt={t(item.nameKey)} />
                  ) : (
                    <span className="material-symbols-outlined" style={{ fontSize: 40, color: '#D8B15B', opacity: 0.4 }}>masks</span>
                  )}
                  <button className="fav-remove-btn" onClick={(e) => removeFav(e, item.id)}>
                    <span className="material-symbols-outlined" style={{ fontSize: 18 }}>close</span>
                  </button>
                </div>
                <div className="fav-card-body">
                  <h3>{t(item.nameKey)}</h3>
                  <p className="fav-card-price">${item.price.toFixed(2)}</p>
                  <button className="fav-add-cart-btn" onClick={(e) => { e.stopPropagation(); addToCart(item) }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 16 }}>
                      {added === item.id ? 'check' : 'shopping_cart'}
                    </span>
                    {added === item.id ? 'Added!' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}