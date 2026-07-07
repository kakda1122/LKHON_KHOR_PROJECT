import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { productApi, orderApi, enrollmentApi, authApi } from '../services/api'

type Tab = 'overview' | 'products' | 'orders' | 'enrollments' | 'attendance' | 'users';

export default function AdminDashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  const [activeTab, setActiveTab] = useState<Tab>('overview')
  const [products, setProducts] = useState<any[]>([])
  const [orders, setOrders] = useState<any[]>([])
  const [enrollments, setEnrollments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showProductForm, setShowProductForm] = useState(false)
  const [editProduct, setEditProduct] = useState<any>(null)
  const [productForm, setProductForm] = useState({ name: '', description: '', price: '', category: '', image: '', stock: '0' })
  const [users, setUsers] = useState<any[]>([])

  const isAdmin = user && (user.role === 'admin' || user.role === 'superadmin')

  useEffect(() => {
    if (!isAdmin) { setLoading(false); return }
    loadAll()
  }, [])

  async function loadAll() {
    try {
      const [p, o, e, u] = await Promise.all([
        productApi.getAllAdmin(),
        orderApi.getAll().catch(() => []),
        enrollmentApi.getAll().catch(() => []),
        authApi.getAllUsers().catch(() => []),
      ])
      setProducts(p)
      setOrders(o)
      setEnrollments(e)
      setUsers(u)
    } catch {}
    setLoading(false)
  }

  async function handleProductSubmit(e: React.FormEvent) {
    e.preventDefault()
    try {
      const data = {
        name: productForm.name,
        description: productForm.description,
        price: parseFloat(productForm.price),
        category: productForm.category,
        image: productForm.image,
        stock: parseInt(productForm.stock),
      }
      if (editProduct) {
        await productApi.update(editProduct.id, data)
      } else {
        await productApi.create(data)
      }
      setShowProductForm(false)
      setEditProduct(null)
      setProductForm({ name: '', description: '', price: '', category: '', image: '', stock: '0' })
      await loadAll()
    } catch (err: any) {
      alert('Error creating product: ' + (err.message || 'Unknown error'))
    }
  }

  async function testApi() {
    try {
      const res = await fetch('http://localhost:3000/auth/users', {
        headers: { 'Authorization': `Bearer ${JSON.parse(localStorage.getItem('user') || '{}').token}` }
      })
      const data = await res.json()
      console.log('API test result:', data)
      alert('API test: ' + JSON.stringify(data.slice(0, 2)))
    } catch (e: any) {
      alert('API error: ' + e.message)
    }
  }

  function editProductForm(product: any) {
    setEditProduct(product)
    setProductForm({
      name: product.name || '',
      description: product.description || '',
      price: String(product.price || ''),
      category: product.category || '',
      image: product.image || '',
      stock: String(product.stock || '0'),
    })
    setShowProductForm(true)
  }

  async function deleteProduct(id: number) {
    if (!confirm('Delete this product?')) return
    try {
      await productApi.delete(id)
      await loadAll()
    } catch {}
  }

  async function updateOrderStatus(id: number, status: string) {
    try {
      await orderApi.updateStatus(id, status)
      await loadAll()
    } catch {}
  }

  async function updateEnrollmentStatus(id: number, status: string) {
    try {
      await enrollmentApi.updateStatus(id, status)
      await loadAll()
    } catch {}
  }

  if (!isAdmin) {
    return (
      <div className="py-24 text-center">
        <span className="material-symbols-outlined" style={{ fontSize: 64, color: '#ffb4ab', opacity: 0.6 }}>gavel</span>
        <h2 className="text-headline-md text-white mt-4 mb-2">Admin Access Required</h2>
        <p className="text-on-surface-variant mb-8">You need admin privileges to access this dashboard.</p>
        <Link to="/" className="btn btn-primary">Go Home</Link>
      </div>
    )
  }

  if (loading) return <div className="py-24 text-center text-on-surface-variant">Loading dashboard...</div>

  const totalRevenue = orders.filter(o => o.status === 'delivered').reduce((sum, o) => sum + Number(o.total), 0)
  const activeEnrollments = enrollments.filter(e => e.status === 'active').length

  const tabs: { key: Tab; label: string; icon: string }[] = [
    { key: 'overview', label: 'Overview', icon: 'dashboard' },
    { key: 'products', label: 'Products', icon: 'inventory_2' },
    { key: 'orders', label: 'Orders', icon: 'receipt_long' },
    { key: 'enrollments', label: 'Enrollments', icon: 'school' },
    { key: 'attendance', label: 'Attendance', icon: 'fact_check' },
    { key: 'users', label: 'Users', icon: 'people' },
  ]

  return (
    <div className="py-24 px-margin-mobile md:px-margin-desktop" style={{ paddingTop: '100px', minHeight: '100vh', background: 'var(--surface)' }}>
      {/* Header */}
      <div className="max-w-container-max mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <span className="material-symbols-outlined text-primary" style={{ fontSize: 32 }}>temple_khmer</span>
          <span className="font-label-caps text-label-caps text-primary tracking-widest">LKHON KHOL ADMIN</span>
        </div>
        <h1 className="font-headline-md text-headline-md text-white mb-8">Royal Dashboard</h1>
      </div>

      {/* Tabs */}
      <div className="border-b border-outline-variant/30 mb-8">
        <div className="max-w-container-max mx-auto flex gap-1 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-label-caps tracking-widest uppercase transition-all whitespace-nowrap ${
                activeTab === tab.key
                  ? 'text-primary border-b-2 border-primary bg-primary/10'
                  : 'text-on-surface-variant hover:text-primary hover:bg-primary/5'
              }`}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-container-max mx-auto">
        {/* ========== OVERVIEW ========== */}
        {activeTab === 'overview' && (
          <div className="animate-fade-in">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="card relative overflow-hidden" style={{ background: 'linear-gradient(135deg, var(--surface-container), rgba(212,175,55,0.08))', border: '1px solid rgba(212,175,55,0.2)' }}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-label-caps font-label-caps text-on-surface-variant tracking-widest mb-1">Total Products</p>
                    <p className="text-4xl font-bold text-primary">{products.length}</p>
                  </div>
                  <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">inventory_2</span>
                  </div>
                </div>
                <div className="mt-4 text-sm text-on-surface-variant">{products.filter(p => !p.isAvailable).length} unavailable</div>
              </div>

              <div className="card relative overflow-hidden" style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-label-caps font-label-caps text-on-surface-variant tracking-widest mb-1">Total Orders</p>
                    <p className="text-4xl font-bold text-white">{orders.length}</p>
                  </div>
                  <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">receipt_long</span>
                  </div>
                </div>
                <div className="mt-4 text-sm">
                  <span className="text-tertiary">{orders.filter(o => o.status === 'delivered').length} delivered</span>
                  <span className="text-on-surface-variant"> • </span>
                  <span className="text-primary">{orders.filter(o => o.status === 'pending').length} pending</span>
                </div>
              </div>

              <div className="card relative overflow-hidden" style={{ border: '1px solid rgba(212,175,55,0.2)' }}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-label-caps font-label-caps text-on-surface-variant tracking-widest mb-1">Revenue</p>
                    <p className="text-4xl font-bold text-tertiary">${totalRevenue.toFixed(2)}</p>
                  </div>
                  <div className="w-14 h-14 rounded-full bg-tertiary/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-tertiary">payments</span>
                  </div>
                </div>
                <div className="mt-4 text-sm text-on-surface-variant">From delivered orders only</div>
              </div>

              <div className="card relative overflow-hidden" style={{ background: 'linear-gradient(135deg, var(--surface-container), rgba(111,230,146,0.08))', border: '1px solid rgba(111,230,146,0.2)' }}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-label-caps font-label-caps text-on-surface-variant tracking-widest mb-1">Active Students</p>
                    <p className="text-4xl font-bold text-tertiary">{activeEnrollments}</p>
                  </div>
                  <div className="w-14 h-14 rounded-full bg-tertiary/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-tertiary">school</span>
                  </div>
                </div>
                <div className="mt-4 text-sm text-on-surface-variant">{enrollments.length} total enrollments</div>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="mb-12">
              <h3 className="text-headline-sm text-white mb-6 font-display">Recent Orders</h3>
              <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ overflowX: 'auto' }}>
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Order</th>
                        <th>Customer</th>
                        <th>Items</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.slice(0, 5).map(order => (
                        <tr key={order.id}>
                          <td className="font-bold text-primary">#{order.id}</td>
                          <td>{order.user?.name || order.user?.email || 'N/A'}</td>
                          <td>{order.items?.length || 0} items</td>
                          <td className="text-primary font-bold">${Number(order.total).toFixed(2)}</td>
                          <td><span className={`badge ${order.status === 'delivered' ? 'badge-success' : order.status === 'pending' ? 'badge-warning' : order.status === 'cancelled' ? 'badge' : 'badge-primary'}`}>{order.status}</span></td>
                          <td className="text-on-surface-variant text-sm">{new Date(order.created_at).toLocaleDateString()}</td>
                        </tr>
                      ))}
                      {orders.length === 0 && <tr><td colSpan={6} className="text-center text-on-surface-variant py-8">No orders yet</td></tr>}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Active Enrollments */}
            <div>
              <h3 className="text-headline-sm text-white mb-6 font-display">Active Students</h3>
              <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ overflowX: 'auto' }}>
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Student</th>
                        <th>Duration</th>
                        <th>Start</th>
                        <th>End</th>
                        <th>Fee</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {enrollments.slice(0, 5).map(enrollment => (
                        <tr key={enrollment.id}>
                          <td className="font-bold">{enrollment.studentName}</td>
                          <td className="text-sm">{enrollment.duration}</td>
                          <td className="text-sm">{enrollment.startDate ? new Date(enrollment.startDate).toLocaleDateString() : '-'}</td>
                          <td className="text-sm">{enrollment.endDate ? new Date(enrollment.endDate).toLocaleDateString() : '-'}</td>
                          <td className="text-primary font-bold">${Number(enrollment.fee).toFixed(2)}</td>
                          <td><span className={`badge ${enrollment.status === 'active' ? 'badge-success' : enrollment.status === 'completed' ? 'badge-primary' : enrollment.status === 'cancelled' ? 'badge' : 'badge-warning'}`}>{enrollment.status}</span></td>
                        </tr>
                      ))}
                      {enrollments.length === 0 && <tr><td colSpan={6} className="text-center text-on-surface-variant py-8">No enrollments yet</td></tr>}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========== PRODUCTS ========== */}
        {activeTab === 'products' && (
          <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-headline-sm text-white font-display">Manage Products</h3>
              <button className="btn btn-primary" onClick={() => { setEditProduct(null); setProductForm({ name: '', description: '', price: '', category: '', image: '', stock: '0' }); setShowProductForm(!showProductForm) }}>
                {showProductForm ? 'Cancel' : '+ Add Product'}
              </button>
            </div>

            {showProductForm && (
              <div className="card mb-8 animate-fade-in">
                <h4 className="text-white font-bold mb-4">{editProduct ? 'Edit Product' : 'New Product'}</h4>
                <form onSubmit={handleProductSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-group">
                    <label>Name</label>
                    <input className="form-input" value={productForm.name} onChange={e => setProductForm({...productForm, name: e.target.value})} required />
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <select className="form-input" value={productForm.category} onChange={e => setProductForm({...productForm, category: e.target.value})} required>
                      <option value="">Select</option>
                      <option value="Masks">Masks</option>
                      <option value="Clothing">Clothing</option>
                      <option value="Accessories">Accessories</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Price ($)</label>
                    <input className="form-input" type="number" step="0.01" value={productForm.price} onChange={e => setProductForm({...productForm, price: e.target.value})} required />
                  </div>
                  <div className="form-group">
                    <label>Stock</label>
                    <input className="form-input" type="number" value={productForm.stock} onChange={e => setProductForm({...productForm, stock: e.target.value})} />
                  </div>
                  <div className="form-group md:col-span-2">
                    <label>Description</label>
                    <textarea className="form-input" value={productForm.description} onChange={e => setProductForm({...productForm, description: e.target.value})} rows={2} />
                  </div>
                  <div className="form-group md:col-span-2">
                    <label>Image URL</label>
                    <input className="form-input" value={productForm.image} onChange={e => setProductForm({...productForm, image: e.target.value})} placeholder="https://..." />
                  </div>
                  <div className="md:col-span-2">
                    <button type="submit" className="btn btn-primary w-full justify-center">
                      {editProduct ? 'Update Product' : 'Create Product'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ overflowX: 'auto' }}>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Image</th>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Available</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(product => (
                      <tr key={product.id}>
                        <td>#{product.id}</td>
                        <td>
                          {product.image ? (
                            <img src={product.image} alt="" style={{ width: 40, height: 40, borderRadius: 8, objectFit: 'cover' }} />
                          ) : (
                            <div className="w-14 h-14 rounded-lg bg-surface-container-high flex items-center justify-center"><span className="material-symbols-outlined text-on-surface-variant">image</span></div>
                          )}
                        </td>
                        <td className="font-bold text-white">{product.name}</td>
                        <td><span className="badge badge-accent text-[10px]">{product.category}</span></td>
                        <td className="text-primary font-bold">${Number(product.price).toFixed(2)}</td>
                        <td>{product.stock}</td>
                        <td>{product.isAvailable ? <span className="text-tertiary">✓</span> : <span className="text-error">✗</span>}</td>
                        <td>
                          <div className="flex gap-2">
                            <button className="btn btn-sm btn-ghost" onClick={() => editProductForm(product)}>
                              <span className="material-symbols-outlined" style={{ fontSize: 16 }}>edit</span>
                            </button>
                            <button className="btn btn-sm btn-ghost" style={{ color: 'var(--error)' }} onClick={() => deleteProduct(product.id)}>
                              <span className="material-symbols-outlined" style={{ fontSize: 16 }}>delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {products.length === 0 && <tr><td colSpan={8} className="text-center text-on-surface-variant py-8">No products yet</td></tr>}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========== ORDERS ========== */}
        {activeTab === 'orders' && (
          <div className="animate-fade-in">
            <h3 className="text-headline-sm text-white mb-8 font-display">Manage Orders</h3>
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ overflowX: 'auto' }}>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Customer</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Payment</th>
                      <th>Address</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(order => (
                      <tr key={order.id}>
                        <td className="font-bold text-primary">#{order.id}</td>
                        <td>{order.user?.name || order.user?.email || 'N/A'}<br /><span className="text-xs text-on-surface-variant">{order.phone}</span></td>
                        <td>
                          {order.items?.map((item: any, i: number) => (
                            <div key={i} className="text-sm">{item.productName} × {item.qty}</div>
                          ))}
                        </td>
                        <td className="text-primary font-bold">${Number(order.total).toFixed(2)}</td>
                        <td className="text-sm">{order.paymentMethod}</td>
                        <td className="text-sm max-w-[150px] truncate">{order.shippingAddress}</td>
                        <td><span className={`badge ${order.status === 'delivered' ? 'badge-success' : order.status === 'pending' ? 'badge-warning' : order.status === 'cancelled' ? 'badge' : 'badge-primary'}`}>{order.status}</span></td>
                        <td>
                          <select
                            className="form-input text-sm"
                            value={order.status}
                            onChange={e => updateOrderStatus(order.id, e.target.value)}
                            style={{ width: 120, padding: '4px 8px' }}
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                    {orders.length === 0 && <tr><td colSpan={8} className="text-center text-on-surface-variant py-8">No orders yet</td></tr>}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========== ENROLLMENTS ========== */}
        {activeTab === 'enrollments' && (
          <div className="animate-fade-in">
            <h3 className="text-headline-sm text-white mb-8 font-display">Manage Enrollments</h3>
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ overflowX: 'auto' }}>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Student</th>
                      <th>Age</th>
                      <th>Contact</th>
                      <th>Duration</th>
                      <th>Period</th>
                      <th>Fee</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enrollments.map(enrollment => (
                      <tr key={enrollment.id}>
                        <td>#{enrollment.id}</td>
                        <td className="font-bold text-white">{enrollment.studentName}</td>
                        <td>{enrollment.studentAge}</td>
                        <td className="text-sm">
                          {enrollment.phone && <div>{enrollment.phone}</div>}
                          {enrollment.email && <div className="text-on-surface-variant">{enrollment.email}</div>}
                        </td>
                        <td><span className="badge badge-primary text-[10px]">{enrollment.duration}</span></td>
                        <td className="text-sm">
                          {enrollment.startDate && <div>Start: {new Date(enrollment.startDate).toLocaleDateString()}</div>}
                          {enrollment.endDate && <div>End: {new Date(enrollment.endDate).toLocaleDateString()}</div>}
                        </td>
                        <td className="text-primary font-bold">${Number(enrollment.fee).toFixed(2)}</td>
                        <td><span className={`badge ${enrollment.status === 'active' ? 'badge-success' : enrollment.status === 'completed' ? 'badge-primary' : enrollment.status === 'cancelled' ? 'badge' : 'badge-warning'}`}>{enrollment.status}</span></td>
                        <td>
                          <select
                            className="form-input text-sm"
                            value={enrollment.status}
                            onChange={e => updateEnrollmentStatus(enrollment.id, e.target.value)}
                            style={{ width: 120, padding: '4px 8px' }}
                          >
                            <option value="pending">Pending</option>
                            <option value="active">Active</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                    {enrollments.length === 0 && <tr><td colSpan={9} className="text-center text-on-surface-variant py-8">No enrollments yet</td></tr>}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========== ATTENDANCE ========== */}
        {activeTab === 'attendance' && (
          <AttendanceManager enrollments={enrollments} />
        )}

        {/* ========== USERS ========== */}
        {activeTab === 'users' && (
          <div className="animate-fade-in">
            <h3 className="text-headline-sm text-white mb-8 font-display">Manage Users</h3>
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ overflowX: 'auto' }}>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Registered</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(u => (
                      <tr key={u.id}>
                        <td>#{u.id}</td>
                        <td className="font-bold text-white">{u.name || '—'}</td>
                        <td>{u.email}</td>
                        <td>
                          <span className={`badge ${u.role === 'superadmin' ? 'badge-accent' : u.role === 'admin' ? 'badge-primary' : 'badge'}`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="text-sm text-on-surface-variant">{new Date(u.created_at).toLocaleDateString()}</td>
                      </tr>
                    ))}
                    {users.length === 0 && <tr><td colSpan={5} className="text-center text-on-surface-variant py-8">No users found</td></tr>}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .admin-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 14px;
        }
        .admin-table th {
          text-align: left;
          padding: 12px 16px;
          font-family: var(--font-label);
          font-size: 10px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--primary);
          background: var(--surface-container-low);
          border-bottom: 1px solid var(--outline-variant);
          white-space: nowrap;
        }
        .admin-table td {
          padding: 12px 16px;
          border-bottom: 1px solid var(--outline-variant);
          color: var(--on-surface-variant);
        }
        .admin-table tbody tr:hover {
          background: var(--surface-container-high);
        }
        .admin-table tbody tr:last-child td {
          border-bottom: none;
        }
      `}</style>
    </div>
  )
}

/* ========== ATTENDANCE MANAGER ========== */
function AttendanceManager({ enrollments }: { enrollments: any[] }) {
  const activeEnrollments = enrollments.filter(e => e.status === 'active')
  const [selectedEnrollment, setSelectedEnrollment] = useState<number | null>(null)
  const [attendance, setAttendance] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const today = new Date().toISOString().split('T')[0]

  useEffect(() => {
    if (selectedEnrollment) loadAttendance()
  }, [selectedEnrollment])

  async function loadAttendance() {
    if (!selectedEnrollment) return
    setLoading(true)
    try {
      const data = await enrollmentApi.getAttendance(selectedEnrollment)
      setAttendance(data)
    } catch { setAttendance([]) }
    setLoading(false)
  }

  async function markToday(present: boolean) {
    if (!selectedEnrollment) return
    try {
      await enrollmentApi.markAttendance(selectedEnrollment, today, present)
      await loadAttendance()
    } catch {}
  }

  const todayRecord = attendance.find(a => a.date === today)
  const presentCount = attendance.filter(a => a.present).length
  const totalDays = attendance.length

  return (
    <div className="animate-fade-in">
      <h3 className="text-headline-sm text-white mb-8 font-display">Attendance Tracking</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Student Selector + Today */}
        <div>
          <div className="card mb-6">
            <label className="font-label-caps text-label-caps text-primary tracking-widest block mb-3">Select Student</label>
            <select
              className="form-input w-full mb-6"
              value={selectedEnrollment || ''}
              onChange={e => setSelectedEnrollment(e.target.value ? parseInt(e.target.value) : null)}
            >
              <option value="">-- Choose a student --</option>
              {activeEnrollments.map(e => (
                <option key={e.id} value={e.id}>{e.studentName} - {e.duration}</option>
              ))}
            </select>

            {selectedEnrollment && (
              <div className="bg-surface-container-high rounded-xl p-6 text-center">
                <p className="text-sm text-on-surface-variant mb-2">Today: {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <div className="flex justify-center gap-4 mt-4">
                  <button
                    onClick={() => markToday(true)}
                    className={`btn ${todayRecord?.present ? 'btn-primary' : 'btn-ghost'} flex-1`}
                    disabled={todayRecord?.present}
                  >
                    <span className="material-symbols-outlined">check_circle</span>
                    Present
                  </button>
                  <button
                    onClick={() => markToday(false)}
                    className={`btn ${todayRecord && !todayRecord.present ? 'btn-ghost' : 'btn-ghost'} flex-1`}
                    style={todayRecord && !todayRecord.present ? { borderColor: 'var(--error)', color: 'var(--error)' } : {}}
                  >
                    <span className="material-symbols-outlined">cancel</span>
                    Absent
                  </button>
                </div>
                {todayRecord && (
                  <p className="text-sm mt-4">
                    {todayRecord.present
                      ? <span className="text-tertiary">✓ Marked Present</span>
                      : <span className="text-error">✗ Marked Absent</span>}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Stats */}
          {selectedEnrollment && (
            <div className="grid grid-cols-2 gap-4">
              <div className="card text-center">
                <p className="text-3xl font-bold text-tertiary">{presentCount}</p>
                <p className="text-xs text-on-surface-variant mt-1">Present</p>
              </div>
              <div className="card text-center">
                <p className="text-3xl font-bold text-white">{totalDays}</p>
                <p className="text-xs text-on-surface-variant mt-1">Total Days</p>
              </div>
            </div>
          )}
        </div>

        {/* Attendance History */}
        <div>
          <h4 className="text-white font-bold mb-4">Attendance History</h4>
          <div className="card" style={{ maxHeight: 400, overflowY: 'auto' }}>
            {loading ? (
              <p className="text-on-surface-variant text-center py-8">Loading...</p>
            ) : !selectedEnrollment ? (
              <p className="text-on-surface-variant text-center py-8">Select a student to view attendance</p>
            ) : attendance.length === 0 ? (
              <p className="text-on-surface-variant text-center py-8">No attendance records yet</p>
            ) : (
              <div className="space-y-2">
                {attendance.map(a => (
                  <div key={a.id} className="flex justify-between items-center p-3 rounded-lg bg-surface-container-low">
                    <span className="text-sm">{new Date(a.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                    <span className={`badge ${a.present ? 'badge-success' : 'badge'}`}>
                      {a.present ? 'Present' : 'Absent'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}