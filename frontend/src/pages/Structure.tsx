import React from 'react'
import { useTranslation } from 'react-i18next'

export default function Structure() {
  const { t } = useTranslation()

  return (
    <div className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <div className="text-center mb-16">
        <span className="font-label-caps text-label-caps text-primary tracking-[0.3em] uppercase block mb-2">
          {t('structure.label')}
        </span>
        <h2 className="font-headline-md text-headline-md text-white mb-4">{t('structure.title')}</h2>
        <p className="font-body-md text-body-md text-on-surface-variant">{t('structure.subtitle')}</p>
      </div>

      <div className="flex flex-col gap-4 p-6">
        <div>
          <div className="bg-surface-container rounded-xl p-8 border border-outline-variant/30 flex flex-col items-center text-center gap-3 hover:border-primary/50 transition-all">
            <div className="w-[60px] h-[60px] rounded-full border-2 border-primary bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined" style={{ fontSize: 28 }}>account_balance</span>
            </div>
            <div>
              <h4 className="font-headline-sm text-headline-sm text-white mb-1">{t('structure.president')}</h4>
              <p className="text-primary font-label-caps text-label-caps tracking-widest uppercase">{t('structure.president_role')}</p>
            </div>
          </div>
          <div className="ml-10 flex flex-col gap-3 relative mt-4"
            style={{
              borderLeft: '1px solid linear-gradient(to bottom, var(--primary-container), transparent)'
            }}
          >
            <div className="absolute left-[-20px] top-0 bottom-0 w-[1px] bg-gradient-to-b from-primary-container to-transparent"></div>
            
            <div className="bg-surface-container rounded-xl p-4 pl-5 border border-outline-variant/30 flex items-center gap-3 hover:border-primary/50 transition-all ml-10">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">school</span>
              </div>
              <div>
                <strong className="text-on-surface">{t('structure.training')}</strong>
                <p className="text-primary font-label-caps text-label-caps tracking-widest uppercase m-0">{t('structure.training_role')}</p>
              </div>
            </div>

            <div className="bg-surface-container rounded-xl p-4 pl-5 border border-outline-variant/30 flex items-center gap-3 hover:border-primary/50 transition-all ml-10">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">business</span>
              </div>
              <div>
                <strong className="text-on-surface">{t('structure.admin')}</strong>
                <p className="text-primary font-label-caps text-label-caps tracking-widest uppercase m-0">{t('structure.admin_role')}</p>
              </div>
            </div>

            <div className="bg-surface-container rounded-xl p-4 pl-5 border border-outline-variant/30 flex items-center gap-3 hover:border-primary/50 transition-all ml-10">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">auto_stories</span>
              </div>
              <div>
                <strong className="text-on-surface">{t('structure.research')}</strong>
                <p className="text-primary font-label-caps text-label-caps tracking-widest uppercase m-0">{t('structure.research_role')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
