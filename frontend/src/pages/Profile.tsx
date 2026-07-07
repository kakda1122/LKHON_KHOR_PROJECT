import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function getUser() {
  try { return JSON.parse(localStorage.getItem('session') || 'null') }
  catch { return null }
}

export default function Profile() {
  const { t } = useTranslation()
  const user = getUser()

  if (!user) {
    return (
      <div className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="max-w-lg mx-auto bg-surface-container rounded-xl p-8 border border-outline-variant/30 relative">
          <div className="ornament-corner ornament-tl" />
          <div className="ornament-corner ornament-tr" />
          <div className="ornament-corner ornament-bl" />
          <div className="ornament-corner ornament-br" />
          <div className="text-center mb-8">
            <h2 className="font-headline-md text-headline-md text-white mb-2">{t('profile.please_login')}</h2>
            <p className="text-on-surface-variant text-body-lg">{t('profile.login_desc')}</p>
          </div>
          <Link to="/login" className="w-full py-4 hero-btn-primary rounded-lg text-on-primary-container font-label-caps text-label-caps flex items-center justify-center gap-2">
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>login</span>
            {t('profile.sign_in')}
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <div className="text-center mb-12">
        <span className="font-label-caps text-label-caps text-primary tracking-[0.3em] uppercase block mb-2">
          {t('profile.label')}
        </span>
        <h2 className="font-headline-md text-headline-md text-white">{t('profile.title')}</h2>
      </div>

      <div className="profile-header">
        <div className="profile-avatar">
          <span className="material-symbols-outlined" style={{ fontSize: 48 }}>account_circle</span>
        </div>
        <div className="profile-info">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', marginBottom: 8 }}>
            <span className="badge badge-primary" style={{ background: 'var(--secondary-container)', color: 'white' }}>
              {t('profile.premium_member')}
            </span>
          </div>
          <h2>{user.name || 'Member'}</h2>
          <p>{user.email}</p>
          <div className="profile-stats">
            <div className="profile-stat">
              <h4>2</h4>
              <p>{t('profile.certificates')}</p>
            </div>
            <div className="profile-stat">
              <h4>48h</h4>
              <p>{t('profile.practice_hours')}</p>
            </div>
            <div className="profile-stat">
              <h4>6</h4>
              <p>{t('profile.orders')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}