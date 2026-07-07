import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { productApi, cartApi } from '../services/api'

const categories = ['All', 'Masks', 'Clothing', 'Accessories']

export default function Shop() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [products, setProducts] = useState<any[]>([])
  const [activeCategory, setActiveCategory] = useState('All')
  const [favorites, setFavoritesState] = useState<number[]>(() => {
    try { return JSON.parse(localStorage.getItem('favorites') || '[]') } catch { return [] }
  })
  const [cartMsg, setCartMsg] = useState<number | null>(null)

  useEffect(() => {
    loadProducts()
  }, [activeCategory])

  async function loadProducts() {
    try {
      const data = await productApi.getAll(activeCategory)
      setProducts(data)
    } catch {
      setProducts([])
    }
  }

  function viewDetail(item: any) {
    navigate(`/item/${item.id}`)
  }

  function toggleFavorite(id: number) {
    const favs = favorites.includes(id)
      ? favorites.filter(f => f !== id)
      : [...favorites, id]
    localStorage.setItem('favorites', JSON.stringify(favs))
    setFavoritesState(favs)
  }

  async function addToCart(e: React.MouseEvent, item: any) {
    e.stopPropagation()
    try {
      await cartApi.add(item.id)
      setCartMsg(item.id)
      setTimeout(() => setCartMsg(null), 1500)
      window.dispatchEvent(new Event('cartUpdated'))
    } catch {}
  }

  return (
    <div className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto" style={{ paddingTop: '100px' }}>
      <div className="flex justify-between items-end mb-12">
        <div>
          <span className="font-label-caps text-label-caps text-primary mb-2 block">{t('shop.label')}</span>
          <h2 className="font-headline-md text-headline-md text-white">{t('shop.title')}</h2>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap mb-8">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={activeCategory === cat ? 'shop-filter-active' : 'shop-filter'}
          >
            {t(`shop.${cat.toLowerCase()}`)}
          </button>
        ))}
      </div>

      <div className="shop-grid">
        {products.map(item => (
          <div className="shop-card" key={item.id} onClick={() => viewDetail(item)}>
            <div className="shop-card-image">
              {item.image ? (
                <img src={item.image} alt={item.name} />
              ) : (
                <span className="material-symbols-outlined" style={{ fontSize: 48, color: '#D8B15B', opacity: 0.4 }}>
                  {item.category === 'Masks' ? 'masks' : item.category === 'Clothing' ? 'checkroom' : 'diamond'}
                </span>
              )}
              <span className="shop-card-badge">{item.category}</span>
              <button
                className={`shop-fav-btn ${favorites.includes(item.id) ? 'fav-active' : ''}`}
                onClick={() => toggleFavorite(item.id)}
              >
                <span className="material-symbols-outlined">
                  {favorites.includes(item.id) ? 'favorite' : 'favorite_border'}
                </span>
              </button>
            </div>
            <div className="shop-card-body">
              <h4>{item.name}</h4>
              <p className="shop-card-price">${Number(item.price).toFixed(2)}</p>
              <div className="shop-card-actions">
                <button className="shop-btn-detail">View Details</button>
                <button className="shop-btn-cart" onClick={(e) => addToCart(e, item)}>
                  <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
                    {cartMsg === item.id ? 'check' : 'shopping_cart'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}