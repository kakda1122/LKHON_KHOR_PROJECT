import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { orderApi } from '../services/api'

const statusColors: Record<string, string> = {
  pending: 'badge-warning',
  confirmed: 'badge-primary',
  shipped: 'badge-accent',
  delivered: 'badge-success',
  cancelled: 'badge',
}

export default function Orders() {
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) { setLoading(false); return }
    loadOrders()
  }, [])

  async function loadOrders() {
    try {
      const data = await orderApi.getMyOrders()
      setOrders(data)
    } catch { setOrders([]) }
    setLoading(false)
  }

  if (!user) {
    return (
      <div className="py-24 text-center">
        <h2 className="text-headline-md text-white mb-4">Please Login</h2>
        <Link to="/login" className="btn btn-primary">Login</Link>
      </div>
    )
  }

  if (loading) return <div className="py-24 text-center text-on-surface-variant">Loading...</div>

  return (
    <div className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto" style={{ paddingTop: '100px' }}>
      <div className="mb-12">
        <span className="font-label-caps text-label-caps text-primary mb-2 block">My Orders</span>
        <h2 className="font-headline-md text-headline-md text-white">Order History</h2>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-16">
          <span className="material-symbols-outlined" style={{ fontSize: 64, color: '#D8B15B', opacity: 0.4 }}>receipt_long</span>
          <h3 className="text-white mt-4 mb-2">No Orders Yet</h3>
          <p className="text-on-surface-variant mb-8">Start shopping to see your orders here.</p>
          <Link to="/shop" className="btn btn-primary">Browse Shop</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.id} className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm text-on-surface-variant">Order #{order.id}</p>
                  <p className="text-sm text-on-surface-variant">{new Date(order.created_at).toLocaleDateString()}</p>
                </div>
                <span className={`badge ${statusColors[order.status] || 'badge-warning'}`}>{order.status}</span>
              </div>
              <div className="space-y-2 mb-4">
                {order.items?.map((item: any, i: number) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-on-surface">{item.productName} × {item.qty}</span>
                    <span className="text-primary">${(Number(item.price) * item.qty).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-outline-variant/20">
                <span className="text-sm text-on-surface-variant">{order.paymentMethod} • {order.shippingAddress}</span>
                <span className="text-headline-sm text-primary font-bold">${Number(order.total).toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}