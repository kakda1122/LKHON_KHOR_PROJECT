import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { cartApi } from '../services/api'

export default function Cart() {
  const { t } = useTranslation()
  const nav = useNavigate()
  const [cart, setCart] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  async function loadCart() {
    if (!user) { setLoading(false); return }
    try {
      const data = await cartApi.get()
      setCart(data)
    } catch { setCart([]) }
    setLoading(false)
  }

  useEffect(() => {
    loadCart()
    const handler = () => loadCart()
    window.addEventListener('cartUpdated', handler)
    return () => window.removeEventListener('cartUpdated', handler)
  }, [])

  async function updateQty(productId: number, delta: number) {
    const item = cart.find(c => c.productId === productId)
    if (!item) return
    const newQty = (item.qty || 1) + delta
    if (newQty <= 0) {
      await removeItem(productId)
      return
    }
    try {
      await cartApi.updateQty(productId, newQty)
      await loadCart()
      window.dispatchEvent(new Event('cartUpdated'))
    } catch {}
  }

  async function removeItem(productId: number) {
    try {
      await cartApi.remove(productId)
      await loadCart()
      window.dispatchEvent(new Event('cartUpdated'))
    } catch {}
  }

  async function clearCart() {
    try {
      await cartApi.clear()
      await loadCart()
      window.dispatchEvent(new Event('cartUpdated'))
    } catch {}
  }

  function buyNow(item: any) {
    localStorage.setItem('selectedItem', JSON.stringify({ ...item.product, qty: item.qty }))
    nav('/purchase')
  }

  function buyAll() {
    if (cart.length === 0) return
    localStorage.setItem('selectedItem', JSON.stringify({ ...cart[0].product, qty: cart[0].qty }))
    nav('/purchase')
  }

  const total = cart.reduce((sum, item) => sum + Number(item.product?.price || 0) * (item.qty || 1), 0)

  if (loading) return <div className="py-24 text-center text-on-surface-variant">Loading...</div>

  return (
    <div className="cart-page">
      <div className="cart-container">
        <nav className="cart-breadcrumb">
          <Link to="/shop">Shop</Link>
          <span className="cart-breadcrumb-sep">›</span>
          <span className="cart-breadcrumb-current">Shopping Cart</span>
        </nav>

        <div className="cart-header">
          <h1>Shopping Cart</h1>
          {cart.length > 0 && (
            <button className="cart-clear-btn" onClick={clearCart}>Clear All</button>
          )}
        </div>

        {!user ? (
          <div className="cart-empty">
            <span className="material-symbols-outlined" style={{ fontSize: 64, color: '#D8B15B', opacity: 0.4 }}>shopping_cart</span>
            <h2>Login Required</h2>
            <p>Please login to view your cart.</p>
            <Link to="/login" className="cart-btn-primary">Login</Link>
          </div>
        ) : cart.length === 0 ? (
          <div className="cart-empty">
            <span className="material-symbols-outlined" style={{ fontSize: 64, color: '#D8B15B', opacity: 0.4 }}>shopping_cart</span>
            <h2>Your Cart is Empty</h2>
            <p>Browse our shop to find items you love.</p>
            <Link to="/shop" className="cart-btn-primary">Browse Shop</Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map(item => (
                <div className="cart-item" key={item.productId}>
                  <div className="cart-item-img" onClick={() => nav(`/item/${item.productId}`)}>
                    {item.product?.image ? (
                      <img src={item.product.image} alt={item.product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 12 }} />
                    ) : (
                      <span className="material-symbols-outlined" style={{ fontSize: 28, color: '#D8B15B' }}>
                        masks
                      </span>
                    )}
                  </div>
                  <div className="cart-item-info" onClick={() => nav(`/item/${item.productId}`)}>
                    <h3>{item.product?.name}</h3>
                    <p className="cart-item-category">{item.product?.category}</p>
                    <p className="cart-item-price">${(Number(item.product?.price || 0) * (item.qty || 1)).toFixed(2)}</p>
                  </div>
                  <div className="cart-item-qty">
                    <button onClick={() => updateQty(item.productId, -1)}>−</button>
                    <span>{item.qty || 1}</span>
                    <button onClick={() => updateQty(item.productId, 1)}>+</button>
                  </div>
                  <div className="cart-item-actions">
                    <button className="cart-item-buy" onClick={() => buyNow(item)}>Buy</button>
                    <button className="cart-item-remove" onClick={() => removeItem(item.productId)}>
                      <span className="material-symbols-outlined" style={{ fontSize: 18 }}>delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-total">
                <span>Total</span>
                <span className="cart-total-price">${total.toFixed(2)}</span>
              </div>
              <button className="cart-btn-primary cart-btn-lg" onClick={buyAll}>
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}