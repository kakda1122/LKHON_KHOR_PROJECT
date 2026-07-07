import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Home() {
  const { t } = useTranslation()

  return (
    <div>
      {/* History Snippet Section (Bento Style) */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-7 flex flex-col justify-center">
            <span className="font-label-caps text-label-caps text-primary mb-2">{t('home.roots_label')}</span>
            <h2 className="font-headline-md text-headline-md text-white mb-6">{t('home.history_title')}</h2>
            <div className="kbach-border w-24 mb-8"></div>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
              {t('home.history_text')}
            </p>
            <Link to="/documents" className="text-primary font-label-caps text-label-caps flex items-center gap-2 hover:translate-x-2 transition-transform">
              {t('home.read_more')} <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
          <div className="md:col-span-5 relative">
            <div className="rounded-xl overflow-hidden glow-shadow border border-outline-variant/30">
              <img
                className="w-full aspect-[4/5] object-cover"
                alt="Ancient stone bas-relief from Angkor Wat depicting dancers in masks"
                src="https://i.pinimg.com/736x/72/d1/21/72d1215b0d2a732c86057c8170f66671.jpg"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-surface-container-high p-6 border border-primary/20 rounded-lg hidden md:block max-w-[200px]">
              <p className="font-display text-headline-sm text-primary">១០០០+</p>
              <p className="font-label-caps text-[10px] text-on-surface-variant">{t('home.years_tradition')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Training Overview */}
      <section className="py-24 bg-surface-container-lowest relative overflow-hidden">
        <div className="relative z-10 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-headline-md text-headline-md text-white">{t('home.training_title')}</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-4">{t('home.training_subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {/* Training Card 1 */}
            <div className="bg-surface p-8 rounded-xl border border-outline-variant/30 hover:border-primary/50 transition-all group">
              <span className="material-symbols-outlined text-primary text-4xl mb-6">accessibility_new</span>
              <h3 className="font-headline-sm text-headline-sm text-white mb-4">{t('home.training_basic_title')}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6">{t('home.training_basic_desc')}</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-on-surface"><span className="material-symbols-outlined text-primary text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> {t('home.training_basic_duration')}</li>
                <li className="flex items-center gap-2 text-sm text-on-surface"><span className="material-symbols-outlined text-primary text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> {t('home.training_basic_schedule')}</li>
              </ul>
              <button className="w-full py-3 border border-outline text-on-surface hover:bg-primary hover:text-on-primary-container font-label-caps text-label-caps transition-all rounded-lg">{t('home.enroll_now')}</button>
            </div>
            {/* Training Card 2 - Popular */}
            <div className="bg-surface p-8 rounded-xl border-2 border-primary glow-shadow relative group">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-on-primary-container px-4 py-1 font-label-caps text-[10px] rounded-full uppercase">{t('home.popular')}</div>
              <span className="material-symbols-outlined text-primary text-4xl mb-6">theater_comedy</span>
              <h3 className="font-headline-sm text-headline-sm text-white mb-4">{t('home.training_popular_title')}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6">{t('home.training_popular_desc')}</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-on-surface"><span className="material-symbols-outlined text-primary text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> {t('home.training_popular_duration')}</li>
                <li className="flex items-center gap-2 text-sm text-on-surface"><span className="material-symbols-outlined text-primary text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> {t('home.training_popular_technique')}</li>
              </ul>
              <button className="w-full py-3 hero-btn-primary rounded-lg text-on-primary-container font-label-caps text-label-caps transition-all">{t('home.enroll_now')}</button>
            </div>
            {/* Training Card 3 */}
            <div className="bg-surface p-8 rounded-xl border border-outline-variant/30 hover:border-primary/50 transition-all group">
              <span className="material-symbols-outlined text-primary text-4xl mb-6">military_tech</span>
              <h3 className="font-headline-sm text-headline-sm text-white mb-4">{t('home.training_advanced_title')}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6">{t('home.training_advanced_desc')}</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-on-surface"><span className="material-symbols-outlined text-primary text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> {t('home.training_advanced_duration')}</li>
                <li className="flex items-center gap-2 text-sm text-on-surface"><span className="material-symbols-outlined text-primary text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> {t('home.training_advanced_certificate')}</li>
              </ul>
              <button className="w-full py-3 border border-outline text-on-surface hover:bg-primary hover:text-on-primary-container font-label-caps text-label-caps transition-all rounded-lg">{t('home.enroll_now')}</button>
            </div>
          </div>
        </div>
      </section>

      {/* Cultural Section (Kbach) */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <img
                className="rounded-lg w-full aspect-square object-cover border border-outline-variant/20"
                alt="Traditional Khmer Kbach ornamental motif carved in dark wood with gold leaf accents"
                src="https://i.pinimg.com/originals/4e/4a/9b/4e4a9bd5f5349d93a0f5f4133849c4d4.jpg"
              />
              <img
                className="rounded-lg w-full aspect-[3/4] object-cover border border-outline-variant/20"
                alt="Khmer silk textile featuring Kbach woven patterns in deep crimson and gold threads"
                src="https://pbs.twimg.com/media/DlwRETsUUAAcAHl.jpg"
              />
            </div>
            <div className="space-y-4">
              <img
                className="rounded-lg w-full aspect-[3/4] object-cover border border-outline-variant/20"
                alt="Elegant black-and-white photograph of a Lkhon Khol dancer's hand gesture (Jip)"
                src="https://cdn.pixabay.com/photo/2022/11/29/08/14/show-7623982_1280.jpg"
              />
              <img
                className="rounded-lg w-full aspect-square object-cover border border-outline-variant/20"
                alt="Master artisan painting a Lkhon Khol mask with gold pigment"
                src="https://tse2.mm.bing.net/th/id/OIP.pSlYIJUUY0iunBPgIAY9AQHaJQ?rs=1&pid=ImgDetMain&o=7&rm=3"
              />
            </div>
          </div>
        </div>
        <div className="order-1 md:order-2">
          <span className="font-label-caps text-label-caps text-primary mb-2">{t('home.kbach_label')}</span>
          <h2 className="font-headline-md text-headline-md text-white mb-6">{t('home.kbach_title')}</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-6 leading-relaxed italic">
            {t('home.kbach_quote')}
          </p>
          <p className="font-body-md text-body-md text-on-surface-variant mb-8">
            {t('home.kbach_text')}
          </p>
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="bg-primary/20 p-2 rounded">
                <span className="material-symbols-outlined text-primary">diversity_1</span>
              </div>
              <div>
                <h4 className="font-label-caps text-label-caps text-white">{t('home.kbach_solidarity')}</h4>
                <p className="text-sm text-on-surface-variant">{t('home.kbach_solidarity_desc')}</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="bg-primary/20 p-2 rounded">
                <span className="material-symbols-outlined text-primary">auto_awesome</span>
              </div>
              <div>
                <h4 className="font-label-caps text-label-caps text-white">{t('home.kbach_faith')}</h4>
                <p className="text-sm text-on-surface-variant">{t('home.kbach_faith_desc')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Shop (Masks) */}
      <section className="py-24 bg-surface-container-low">
        <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="font-label-caps text-label-caps text-primary mb-2">{t('home.shop_label')}</span>
              <h2 className="font-headline-md text-headline-md text-white">{t('home.shop_title')}</h2>
            </div>
            <Link to="/shop" className="hidden md:block border-b border-primary text-primary font-label-caps text-label-caps pb-1">{t('home.view_all')}</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter">
            {/* Product 1 - Hanuman */}
            <div className="bg-surface-container-highest rounded-xl overflow-hidden group border border-outline-variant/30">
              <div className="aspect-square relative overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  alt="Hanuman mask - Lkhon Khol monkey god character"
                  src="https://tse1.mm.bing.net/th/id/OIP.15_1OCxRJC3t_SCY0CbzzQHaHU?rs=1&pid=ImgDetMain&o=7&rm=3"
                />
              </div>
              <div className="p-6">
                <p className="font-label-caps text-[10px] text-primary mb-1">{t('home.product_hanuman_role')}</p>
                <h4 className="font-headline-sm text-headline-sm text-white mb-2">{t('home.product_hanuman')}</h4>
                <p className="text-primary font-bold text-lg mb-4">$១៥០.០០</p>
                <button className="w-full py-2 bg-on-surface text-background font-label-caps text-label-caps hover:bg-primary transition-colors rounded-lg">{t('home.buy_now')}</button>
              </div>
            </div>
            {/* Product 2 - Rama */}
            <div className="bg-surface-container-highest rounded-xl overflow-hidden group border border-outline-variant/30">
              <div className="aspect-square relative overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  alt="Neak Ream (Rama) mask - royal Khmer character"
                  src="https://tse1.mm.bing.net/th/id/OIP.15_1OCxRJC3t_SCY0CbzzQHaHU?rs=1&pid=ImgDetMain&o=7&rm=3"
                />
              </div>
              <div className="p-6">
                <p className="font-label-caps text-[10px] text-primary mb-1">{t('home.product_rama_role')}</p>
                <h4 className="font-headline-sm text-headline-sm text-white mb-2">{t('home.product_rama')}</h4>
                <p className="text-primary font-bold text-lg mb-4">$១៨០.០០</p>
                <button className="w-full py-2 bg-on-surface text-background font-label-caps text-label-caps hover:bg-primary transition-colors rounded-lg">{t('home.buy_now')}</button>
              </div>
            </div>
            {/* Product 3 - Giant */}
            <div className="bg-surface-container-highest rounded-xl overflow-hidden group border border-outline-variant/30">
              <div className="aspect-square relative overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  alt="Ravana (Krong Reap) Giant King mask with multiple faces"
                  src="https://tse1.mm.bing.net/th/id/OIP.15_1OCxRJC3t_SCY0CbzzQHaHU?rs=1&pid=ImgDetMain&o=7&rm=3"
                />
              </div>
              <div className="p-6">
                <p className="font-label-caps text-[10px] text-primary mb-1">{t('home.product_giant_role')}</p>
                <h4 className="font-headline-sm text-headline-sm text-white mb-2">{t('home.product_giant')}</h4>
                <p className="text-primary font-bold text-lg mb-4">$២១០.០០</p>
                <button className="w-full py-2 bg-on-surface text-background font-label-caps text-label-caps hover:bg-primary transition-colors rounded-lg">{t('home.buy_now')}</button>
              </div>
            </div>
            {/* Product 4 - Mini Set */}
            <div className="bg-surface-container-highest rounded-xl overflow-hidden group border border-outline-variant/30">
              <div className="aspect-square relative overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  alt="Set of miniature Lkhon Khol masks in decorative Khmer box"
                  src="https://tse1.mm.bing.net/th/id/OIP.15_1OCxRJC3t_SCY0CbzzQHaHU?rs=1&pid=ImgDetMain&o=7&rm=3"
                />
              </div>
              <div className="p-6">
                <p className="font-label-caps text-[10px] text-primary mb-1">{t('home.product_mini_role')}</p>
                <h4 className="font-headline-sm text-headline-sm text-white mb-2">{t('home.product_mini')}</h4>
                <p className="text-primary font-bold text-lg mb-4">$៧៥.០០</p>
                <button className="w-full py-2 bg-on-surface text-background font-label-caps text-label-caps hover:bg-primary transition-colors rounded-lg">{t('home.buy_now')}</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 z-0"></div>
        <div className="relative z-10 px-margin-mobile md:px-margin-desktop max-w-2xl mx-auto text-center">
          <span className="material-symbols-outlined text-primary text-5xl mb-6">mail</span>
          <h2 className="font-headline-md text-headline-md text-white mb-4">{t('home.newsletter_title')}</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mb-10">{t('home.newsletter_desc')}</p>
          <form className="flex flex-col md:flex-row gap-2" onSubmit={e => e.preventDefault()}>
            <input
              className="flex-grow bg-surface-container border-b border-primary/50 text-white px-6 py-4 focus:border-primary focus:ring-0 outline-none transition-all"
              placeholder={t('home.newsletter_placeholder')}
              type="email"
            />
            <button className="hero-btn-primary px-8 py-4 text-on-primary-container font-label-caps text-label-caps whitespace-nowrap rounded-lg" type="submit">
              {t('home.newsletter_subscribe')}
            </button>
          </form>
          <p className="text-[10px] text-on-surface-variant/60 mt-4">{t('home.newsletter_privacy')}</p>
        </div>
      </section>
    </div>
  )
}