import React from 'react'
import { useTranslation } from 'react-i18next'

const places = [
  {
    name: 'Wat Svay Andet',
    desc: 'Main heritage center and performance venue',
    address: 'Sarikakeo Commune, Lvea Aem District, Kandal Province',
    phone: '+855 12 345 678',
    hours: 'Mon-Fri: 8:00 AM - 5:00 PM'
  },
  {
    name: 'Phnom Penh',
    desc: 'Training facility and administrative office',
    address: 'Street 271, Phnom Penh, Cambodia',
    phone: '+855 12 345 679',
    hours: 'Mon-Fri: 8:00 AM - 6:00 PM'
  },
  {
    name: 'Battambang',
    desc: 'Khmer arts satellite center',
    address: 'National Road 5, Battambang, Cambodia',
    phone: '+855 12 345 680',
    hours: 'Sat-Sun: 9:00 AM - 5:00 PM'
  }
]

export default function Locations() {
  const { t } = useTranslation()

  return (
    <div className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <div className="text-center mb-16">
        <span className="font-label-caps text-label-caps text-primary tracking-[0.3em] uppercase block mb-2">
          {t('locations.label')}
        </span>
        <h2 className="font-headline-md text-headline-md text-white mb-4">{t('locations.title')}</h2>
        <p className="font-body-md text-body-md text-on-surface-variant">{t('locations.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {places.map(p => (
          <div className="bg-surface-container rounded-xl overflow-hidden border border-outline-variant/30 hover:border-primary/50 transition-all group" key={p.name}>
            <div className="h-[200px] bg-surface-container-highest flex items-center justify-center text-primary text-5xl">
              <span className="material-symbols-outlined" style={{ fontSize: 48 }}>location_on</span>
            </div>
            <div className="p-6">
              <h4 className="font-headline-sm text-headline-sm text-white mb-2">{p.name}</h4>
              <p className="text-on-surface-variant text-body-md mb-4">{p.desc}</p>
              <div className="flex flex-col gap-3">
                <span className="flex items-center gap-2 text-on-surface-variant text-sm">
                  <span className="material-symbols-outlined text-primary" style={{ fontSize: 16 }}>location_on</span>
                  {p.address}
                </span>
                <span className="flex items-center gap-2 text-on-surface-variant text-sm">
                  <span className="material-symbols-outlined text-primary" style={{ fontSize: 16 }}>call</span>
                  {p.phone}
                </span>
                <span className="flex items-center gap-2 text-on-surface-variant text-sm">
                  <span className="material-symbols-outlined text-primary" style={{ fontSize: 16 }}>schedule</span>
                  {p.hours}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}