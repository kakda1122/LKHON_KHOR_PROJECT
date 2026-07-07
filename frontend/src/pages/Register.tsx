import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { authApi } from '../services/api'

export default function Register() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await authApi.register(name, email, password)
      localStorage.setItem('user', JSON.stringify(res))
      window.dispatchEvent(new Event('authChange'))
      navigate('/')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto" style={{ paddingTop: '100px' }}>
      <div className="max-w-md mx-auto">
        <div className="text-center mb-12">
          <span className="font-label-caps text-label-caps text-primary mb-2 block">{t('register.label')}</span>
          <h2 className="font-headline-md text-headline-md text-white">{t('register.title')}</h2>
        </div>

        <form onSubmit={handleSubmit} className="form-card space-y-4">
          {error && <div className="badge badge-warning w-full text-center">{error}</div>}
          <div className="form-group">
            <label>{t('register.name')}</label>
            <input className="form-input" type="text" value={name} onChange={e => setName(e.target.value)} required placeholder="Your Name" />
          </div>
          <div className="form-group">
            <label>{t('register.email')}</label>
            <input className="form-input" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="your@email.com" />
          </div>
          <div className="form-group">
            <label>{t('register.password')}</label>
            <input className="form-input" type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" />
          </div>
          <button type="submit" className="btn btn-primary w-full justify-center" disabled={loading}>
            {loading ? 'Loading...' : t('register.submit')}
          </button>
          <p className="text-center text-on-surface-variant text-sm">
            {t('register.has_account')} <Link to="/login" className="text-primary hover:underline">{t('register.login')}</Link>
          </p>
        </form>
      </div>
    </div>
  )
}