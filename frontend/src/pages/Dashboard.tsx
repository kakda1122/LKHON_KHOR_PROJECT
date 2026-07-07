import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function getUser() {
  try { return JSON.parse(localStorage.getItem('session') || 'null') }
  catch { return null }
}

export default function Dashboard() {
  const user = getUser()
  const nav = useNavigate()

  if (!user) {
    return (
      <div className="auth-page">
        <div className="auth-container" style={{ maxWidth: 480, display: 'block' }}>
          <div className="auth-card">
            <div className="ornament-corner ornament-tl" />
            <div className="ornament-corner ornament-tr" />
            <div className="ornament-corner ornament-bl" />
            <div className="ornament-corner ornament-br" />
            <div className="auth-header">
              <h2>Please Login</h2>
              <p>You need to sign in to access the dashboard</p>
            </div>
            <a href="/login" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>login</span>
              Sign In
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page-section">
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
            Dashboard
          </span>
          <h2 className="section-title">Welcome back, {user.name?.split(' ')[0] || 'Member'}</h2>
        </div>

        <div className="dashboard-layout">
          <aside className="dashboard-sidebar">
            <div className="sidebar-user">
              <div className="avatar">
                <span className="material-symbols-outlined" style={{ fontSize: 28 }}>account_circle</span>
              </div>
              <h4>{user.name}</h4>
              <p>{user.email}</p>
            </div>
            <nav className="sidebar-nav">
              <Link to="/profile" className="active" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="material-symbols-outlined">person</span>
                My Account
              </Link>
              <Link to="/team" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="material-symbols-outlined">school</span>
                My Training
              </Link>
              <Link to="/shop" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="material-symbols-outlined">receipt_long</span>
                Order History
              </Link>
              <a href="/" onClick={(e) => { e.preventDefault(); localStorage.removeItem('session'); nav('/'); window.location.reload(); }}
                style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--error)', marginTop: 32 }}>
                <span className="material-symbols-outlined">logout</span>
                Logout
              </a>
            </nav>
          </aside>

          <div className="dashboard-main">
            {/* Current Training Card */}
            <div className="dashboard-card">
              <div className="card-header">
                <h3>Current Training</h3>
                <span className="material-symbols-outlined" style={{ color: 'var(--primary-container)', fontSize: 28, fontVariationSettings: "'FILL' 1" }}>stars</span>
              </div>
              <div style={{ marginBottom: 16 }}>
                <div style={{
                  height: 160,
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden',
                  background: 'var(--surface-container-highest)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary)',
                  marginBottom: 16
                }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 48 }}>theater_comedy</span>
                </div>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-headline-sm)', fontWeight: 600, color: 'var(--on-surface)', marginBottom: 8 }}>
                  Lkhon Khol - Beginner Level
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-label)', fontSize: 'var(--text-label-caps)', color: 'var(--on-surface-variant)', marginBottom: 8 }}>
                  <span>Progress</span>
                  <span>65%</span>
                </div>
                <div style={{ width: '100%', height: 6, background: 'var(--surface-container-highest)', borderRadius: 10, overflow: 'hidden' }}>
                  <div style={{ width: '65%', height: '100%', background: 'var(--primary)', borderRadius: 10 }} />
                </div>
              </div>
              <button className="btn btn-secondary btn-sm" style={{ width: '100%', justifyContent: 'center', fontFamily: 'var(--font-label)', fontSize: 'var(--text-label-caps)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Continue Lesson
              </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-2">
              <div className="stat-card" style={{ display: 'flex', alignItems: 'center', gap: 16, textAlign: 'left', padding: 24 }}>
                <div className="stat-icon" style={{ width: 64, height: 64, borderRadius: 'var(--radius-lg)' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 32 }}>workspace_premium</span>
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-label)', fontSize: 'var(--text-label-caps)', color: 'var(--on-surface-variant)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Certificates</p>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-headline-sm)', color: 'var(--primary)', fontWeight: 600 }}>02</p>
                </div>
              </div>
              <div className="stat-card" style={{ display: 'flex', alignItems: 'center', gap: 16, textAlign: 'left', padding: 24 }}>
                <div className="stat-icon" style={{ width: 64, height: 64, borderRadius: 'var(--radius-lg)', background: 'rgba(81, 201, 121, 0.1)', color: 'var(--tertiary)' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 32 }}>timer</span>
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-label)', fontSize: 'var(--text-label-caps)', color: 'var(--on-surface-variant)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Practice Hours</p>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-headline-sm)', color: 'var(--tertiary)', fontWeight: 600 }}>48.5h</p>
                </div>
              </div>
            </div>

            {/* Order History Table */}
            <div className="dashboard-card" style={{ padding: 0, overflow: 'hidden' }}>
              <div className="card-header" style={{ padding: 24, borderBottom: '1px solid var(--outline-variant)' }}>
                <h3 style={{ margin: 0 }}>Order History</h3>
                <a href="/shop" style={{ color: 'var(--primary)', fontFamily: 'var(--font-label)', fontSize: 'var(--text-label-caps)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>View All</a>
              </div>
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Date</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <div style={{ width: 40, height: 40, background: 'var(--surface-container-highest)', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span className="material-symbols-outlined" style={{ fontSize: 20, color: 'var(--on-surface-variant)' }}>masks</span>
                          </div>
                          Miniature Hanuman Mask
                        </div>
                      </td>
                      <td style={{ color: 'var(--on-surface-variant)' }}>May 12, 2024</td>
                      <td>$45.00</td>
                      <td>
                        <span className="badge badge-success">Delivered</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <div style={{ width: 40, height: 40, background: 'var(--surface-container-highest)', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span className="material-symbols-outlined" style={{ fontSize: 20, color: 'var(--on-surface-variant)' }}>auto_stories</span>
                          </div>
                          Art of Lkhon Khol Book
                        </div>
                      </td>
                      <td style={{ color: 'var(--on-surface-variant)' }}>April 28, 2024</td>
                      <td>$29.99</td>
                      <td>
                        <span className="badge badge-accent">Processing</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}