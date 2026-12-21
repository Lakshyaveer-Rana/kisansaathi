import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { useSecondLanguage } from '../../hooks/useSecondLanguage'
import { FieldIllustration } from '../art/FieldIllustration'
import { MicIcon } from '../art/icons'

const ACTIONS = [
  { path: '/crop-doctor', key: 'checkCrop', emoji: '📷', colours: 'bg-leaf text-white' },
  { path: '/market', key: 'buyFresh', emoji: '🛒', colours: 'bg-turmeric text-soil' },
] as const

export function Hero() {
  const { t } = useTranslation()
  const { secondLanguage, tSecond } = useSecondLanguage()

  return (
    <section className="page-width grid items-center gap-3 py-3 md:grid-cols-2 md:gap-10 md:py-12">
      <div className="md:order-last">
        <FieldIllustration />
      </div>
      <div>
        <p className="inline-block rounded-full bg-turmeric px-5 py-1 font-display text-xl font-bold">
          {t('hero.greeting')} <span aria-hidden="true">🙏</span>
        </p>
        <h1 className="mt-2 text-[2rem] lg:text-5xl">{t('hero.headline')}</h1>
        <p lang={secondLanguage} className="mt-1 text-xl">
          {tSecond('hero.headline')}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {ACTIONS.map(({ path, key, emoji, colours }) => (
            <Link
              key={key}
              to={path}
              className={`lift flex min-h-20 flex-col items-center justify-center rounded-2xl p-2 text-center font-display leading-tight font-bold shadow-md lg:flex-row lg:gap-3 ${colours}`}
            >
              <span aria-hidden="true" className="text-3xl">
                {emoji}
              </span>
              <span>
                <span className="block text-xl">{t(`hero.${key}`)}</span>
                <span lang={secondLanguage} className="block text-base font-semibold">
                  {tSecond(`hero.${key}`)}
                </span>
              </span>
            </Link>
          ))}
        </div>
        <VoiceButton />
      </div>
    </section>
  )
}

/** Voice input arrives in Phase 3. Until then a tap says so instead of doing nothing. */
function VoiceButton() {
  const { t } = useTranslation()
  const { secondLanguage, tSecond } = useSecondLanguage()
  const [wasTapped, setWasTapped] = useState(false)

  return (
    <div className="mt-4 flex items-center gap-4">
      <button
        type="button"
        aria-label={t('hero.askByVoice')}
        onClick={() => setWasTapped(true)}
        className="lift grid size-20 shrink-0 cursor-pointer place-items-center rounded-full bg-indigo text-white shadow-md ring-4 ring-turmeric"
      >
        <MicIcon />
      </button>
      <div className="font-display leading-tight font-bold">
        <p className="text-xl">{t('hero.askByVoice')}</p>
        <p lang={secondLanguage} className="text-base font-semibold">
          {tSecond('hero.askByVoice')}
        </p>
        <p role="status" className="text-terracotta-dark">
          {wasTapped && t('common.comingSoon')}
        </p>
      </div>
    </div>
  )
}
