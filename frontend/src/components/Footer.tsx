import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop py-16 w-full max-w-container-max mx-auto text-center md:text-left">
        <div className="flex flex-col gap-4">
          <div className="font-display text-headline-sm text-primary">Lkhon Khol</div>
          <p className="text-on-surface-variant text-sm leading-relaxed">
            {t('footer.description')}
          </p>
        </div>
        <div>
          <h4 className="font-label-caps text-label-caps text-white mb-6">{t('footer.location_title')}</h4>
          <p className="text-on-surface-variant text-sm whitespace-pre-line">
            {t('footer.location_address')}
          </p>
        </div>
        <div>
          <h4 className="font-label-caps text-label-caps text-white mb-6">{t('footer.links_title')}</h4>
          <ul className="space-y-3">
            <li><Link to="/structure" className="text-on-surface-variant hover:text-primary transition-colors underline-offset-4 hover:underline">{t('footer.link_structure')}</Link></li>
            <li><Link to="/team" className="text-on-surface-variant hover:text-primary transition-colors underline-offset-4 hover:underline">{t('footer.link_social')}</Link></li>
            <li><Link to="/documents" className="text-on-surface-variant hover:text-primary transition-colors underline-offset-4 hover:underline">{t('footer.link_terms')}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-label-caps text-label-caps text-white mb-6">{t('footer.contact_title')}</h4>
          <p className="text-on-surface-variant text-sm mb-4">info@lkhonkhol.org</p>
          <div className="flex justify-center md:justify-start gap-4">
            <a className="text-primary hover:scale-110 transition-transform" href="#" aria-label="Facebook">
              <span className="material-symbols-outlined">public</span>
            </a>
            <a className="text-primary hover:scale-110 transition-transform" href="#" aria-label="Instagram">
              <span className="material-symbols-outlined">photo_camera</span>
            </a>
            <a className="text-primary hover:scale-110 transition-transform" href="#" aria-label="YouTube">
              <span className="material-symbols-outlined">play_circle</span>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-outline-variant/10 py-8 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center">
        <p className="text-on-surface-variant text-xs opacity-50">© {new Date().getFullYear()} {t('footer.copyright')}</p>
      </div>
    </footer>
  )
}