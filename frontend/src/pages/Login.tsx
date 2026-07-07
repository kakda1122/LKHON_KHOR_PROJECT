import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { authApi } from '../services/api'

export default function Login() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await authApi.login(email, password)
      localStorage.setItem('user', JSON.stringify(res))
      window.dispatchEvent(new Event('authChange'))
      // Redirect based on role
      if (res.role === 'admin' || res.role === 'superadmin') {
        navigate('/admin')
      } else {
        navigate('/')
      }
    } catch (err: any) {
      setError(err.message || 'Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto" style={{ paddingTop: '100px' }}>
      <div className="max-w-md mx-auto">
        <div className="text-center mb-12">
          <span className="font-label-caps text-label-caps text-primary mb-2 block">{t('login.label')}</span>
          <h2 className="font-headline-md text-headline-md text-white">{t('login.title')}</h2>
        </div>

        <form onSubmit={handleSubmit} className="form-card space-y-4">
          {error && (
            <div className="p-3 rounded-lg text-center" style={{ background: 'rgba(255, 180, 171, 0.1)', border: '1px solid rgba(255, 180, 171, 0.3)', color: '#ffb4ab', fontSize: 14 }}>
              {error}
            </div>
          )}
          <div className="form-group">
            <label>{t('login.email')}</label>
            <input className="form-input" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="your@email.com" />
          </div>
          <div className="form-group">
            <label>{t('login.password')}</label>
            <input className="form-input" type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" />
          </div>
          <button type="submit" className="btn btn-primary w-full justify-center" disabled={loading}>
            {loading ? 'Signing in...' : t('login.submit')}
          </button>
          <p className="text-center text-on-surface-variant text-sm">
            {t('login.no_account')} <Link to="/register" className="text-primary hover:underline">{t('login.register')}</Link>
          </p>
        </form>
      </div>
    </div>
  )
}