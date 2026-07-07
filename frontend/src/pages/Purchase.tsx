import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { orderApi } from '../services/api'

export default function Purchase() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  const [shippingAddress, setShippingAddress] = useState('')
  const [phone, setPhone] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  if (!user) {
    return (
      <div className="py-24 text-center">
        <h2 className="text-headline-md text-white mb-4">Please Login</h2>
        <Link to="/login" className="btn btn-primary">Login</Link>
      </div>
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await orderApi.create(shippingAddress, phone, paymentMethod)
      setSuccess(true)
      window.dispatchEvent(new Event('cartUpdated'))
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="py-24 px-margin-mobile md:px-margin-desktop text-center" style={{ paddingTop: '120px' }}>
        <span className="material-symbols-outlined" style={{ fontSize: 64, color: '#6fe692' }}>check_circle</span>
        <h2 className="text-headline-md text-white mt-4 mb-4">Order Placed Successfully!</h2>
        <p className="text-on-surface-variant mb-8">Thank you for your purchase.</p>
        <div className="flex justify-center gap-4">
          <Link to="/orders" className="btn btn-primary">View My Orders</Link>
          <Link to="/shop" className="btn btn-secondary">Continue Shopping</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto" style={{ paddingTop: '100px' }}>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <span className="font-label-caps text-label-caps text-primary mb-2 block">Checkout</span>
          <h2 className="font-headline-md text-headline-md text-white">Complete Your Order</h2>
        </div>

        <form onSubmit={handleSubmit} className="form-card space-y-6">
          {error && <div className="badge badge-warning w-full text-center">{error}</div>}
          
          <div className="form-group">
            <label>Shipping Address</label>
            <textarea
              className="form-input"
              value={shippingAddress}
              onChange={e => setShippingAddress(e.target.value)}
              required
              placeholder="123 Main St, Phnom Penh, Cambodia"
              rows={3}
              style={{ resize: 'vertical' }}
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              className="form-input"
              type="tel"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              required
              placeholder="+855 12 345 678"
            />
          </div>

          <div className="form-group">
            <label>Payment Method</label>
            <select
              className="form-input"
              value={paymentMethod}
              onChange={e => setPaymentMethod(e.target.value)}
            >
              <option value="cod">Cash on Delivery</option>
              <option value="aba">ABA Bank</option>
              <option value="wing">Wing</option>
              <option value="card">Credit/Debit Card</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary w-full justify-center btn-lg" disabled={loading}>
            {loading ? 'Processing...' : 'Place Order'}
          </button>
        </form>
      </div>
    </div>
  )
}