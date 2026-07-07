import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function getCartCount(): number {
  try {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    return cart.reduce((sum: number, i: any) => sum + (i.qty || 1), 0)
  } catch { return 0 }
}

function getUser() {
  try {
    return JSON.parse(localStorage.getItem('user') || 'null')
  } catch { return null }
}

export default function Nav() {
  const { t, i18n } = useTranslation()
  const [user, setUser] = useState(getUser())
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    const handleAuth = () => setUser(getUser())
    window.addEventListener('authChange', handleAuth)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('authChange', handleAuth)
    }
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  function logout() {
    localStorage.removeItem('user')
    setUser(null)
    window.dispatchEvent(new Event('authChange'))
    navigate('/')
  }

  const isActive = (path: string) => location.pathname === path

  function toggleLang() {
    const newLang = i18n.language === 'km' ? 'en' : 'km'
    i18n.changeLanguage(newLang)
    localStorage.setItem('lang', newLang)
  }

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/team', label: t('nav.training') },
    { to: '/shop', label: t('nav.shop') },
    { to: '/documents', label: t('nav.history') },
    { to: '/locations', label: t('nav.about') },
  ]

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 glass-nav border-b border-outline-variant/30 shadow-[0_4px_20px_rgba(212,175,55,0.1)]${scrolled ? ' bg-background/95' : ''}`}
        style={{
          backgroundColor: scrolled ? 'rgba(19,19,19,0.95)' : 'rgba(19,19,19,0.7)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)'
        }}
      >
        <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop w-full max-w-container-max mx-auto" style={{ height: 72 }}>
          <Link to="/" className="flex items-center gap-3" style={{ textDecoration: 'none' }}>
            <img
              src="/videos/image/temp_image_1783311606245.png"
              alt="Lkhon Khol Logo"
              style={{ height: 40, width: 'auto', borderRadius: '6px', display: 'block' }}
            />
            <span className="font-display text-headline-sm uppercase tracking-widest text-primary hidden sm:inline">
              Lkhon Khol
            </span>
          </Link>

          <div className="hidden md:flex gap-gutter items-center">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors duration-300"
                style={isActive(link.to) ? { color: 'var(--primary)', borderBottom: '2px solid var(--primary)', fontWeight: 700, paddingBottom: 1 } : {}}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {/* Favorites */}
            <Link to="/favorites" className="nav-icon-btn" title="Favorites">
              <span className="material-symbols-outlined">favorite</span>
            </Link>
            {/* Cart */}
            <Link to="/cart" className="nav-icon-btn nav-cart-btn" title="Cart">
              <span className="material-symbols-outlined">shopping_cart</span>
              <span className="nav-cart-badge">{getCartCount()}</span>
            </Link>
            <button
              onClick={toggleLang}
              className="font-label-caps text-label-caps text-primary hover:underline px-2 py-1 border border-primary/30 rounded"
              style={{ fontSize: '11px', letterSpacing: '0.1em' }}
            >
              {i18n.language === 'km' ? 'EN' : 'ខ្មែរ'}
            </button>
            {user ? (
              <>
                <Link to="/profile" className="font-label-caps text-label-caps text-primary hover:underline">
                  {user.name}
                </Link>
                {(user.role === 'admin' || user.role === 'superadmin') && (
                  <Link to="/admin" className="bg-primary text-on-primary-container px-4 py-2 rounded-lg font-label-caps text-label-caps hover:brightness-110 transition-all">
                    Admin
                  </Link>
                )}
                <Link to="/orders" className="font-label-caps text-label-caps text-primary hover:underline">
                  Orders
                </Link>
                <button onClick={logout} className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary">
                  {t('nav.logout')}
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="font-label-caps text-label-caps text-primary hover:underline">
                  {t('nav.login')}
                </Link>
                <Link to="/register" className="bg-primary-container text-on-primary-container px-4 py-2 rounded-lg font-label-caps text-label-caps hover:brightness-110 transition-all">
                  {t('nav.register')}
                </Link>
              </>
            )}
            <button className="md:hidden bg-none border-none text-2xl text-on-surface cursor-pointer p-2" onClick={() => setMobileOpen(!mobileOpen)}>
              <span className="material-symbols-outlined">{mobileOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed top-[72px] left-0 right-0 bg-background/98 backdrop-blur-[12px] p-4 border-b border-outline-variant z-40"
          style={{ animation: 'fadeIn 0.3s ease' }}
        >
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className="block px-4 py-3 rounded-lg text-on-surface-variant font-label-caps text-label-caps font-bold tracking-[0.1em] uppercase hover:bg-primary/10 hover:text-primary"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-3 pt-3 border-t border-outline-variant flex gap-2">
            {user ? (
              <>
                <Link to="/profile" className="btn btn-sm btn-ghost flex-1">
                  <span className="material-symbols-outlined" style={{ fontSize: 16 }}>account_circle</span> {user.name}
                </Link>
                {(user.role === 'admin' || user.role === 'superadmin') && (
                  <Link to="/admin" className="btn btn-sm btn-primary flex-1">
                    <span className="material-symbols-outlined" style={{ fontSize: 16 }}>shield</span> Admin
                  </Link>
                )}
                <button onClick={logout} className="btn btn-sm btn-primary flex-1">
                  <span className="material-symbols-outlined" style={{ fontSize: 16 }}>logout</span> {t('nav.logout')}
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-sm btn-ghost flex-1">{t('nav.login')}</Link>
                <Link to="/register" className="btn btn-sm btn-primary flex-1">{t('nav.register')}</Link>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}