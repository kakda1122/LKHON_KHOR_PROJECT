import React from 'react'
import { useTranslation } from 'react-i18next'

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section className="hero relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover"
          alt="Lkhon Khol dancer wearing golden Hanuman mask"
          src="https://i.pinimg.com/736x/26/ea/6b/26ea6b81193395b35732441b299d2599.jpg"
        />
        <div className="absolute inset-0 mask-gradient" />
      </div>
      <div className="relative z-10 text-center px-margin-mobile max-w-4xl">
        <span className="font-label-caps text-label-caps text-primary tracking-[0.3em] uppercase block mb-4">
          {t('hero.subtitle')}
        </span>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-white mb-6 leading-tight">
          {t('hero.title')}
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-2xl mx-auto leading-relaxed">
          {t('hero.description')}
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <button className="hero-btn-primary px-8 py-4 rounded-full text-on-primary-container font-label-caps text-label-caps w-full md:w-auto shadow-lg">
            {t('hero.btn_train')}
          </button>
          <button className="hero-btn-secondary border border-primary text-primary px-8 py-4 rounded-full font-label-caps text-label-caps w-full md:w-auto">
            {t('hero.btn_history')}
          </button>
        </div>
      </div>
    </section>
  )
}