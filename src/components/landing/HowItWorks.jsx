
import {
  ClipboardList,
  Activity,
  CheckCircle2,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

function HowItWorks() {
  const { t } = useTranslation()

  return (
    <section className="bg-background px-5 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            {t('landing.howItWorks.badge')}
          </span>

          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-text-primary sm:text-4xl">
            {t('landing.howItWorks.title')}
          </h2>

          <p className="mt-5 text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
            {t('landing.howItWorks.description')}
          </p>
        </div>

        {/* Three steps */}
        <div className="mt-12 grid gap-5 sm:mt-14 md:grid-cols-3 md:gap-6">
          {/* Step 1 */}
          <div className="group rounded-2xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg sm:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
              <ClipboardList size={25} aria-hidden="true" />
            </div>

            <span className="mt-6 block text-sm font-semibold text-primary">
              {t('landing.howItWorks.step1.label')}
            </span>

            <h3 className="mt-2 text-lg font-semibold text-text-primary">
              {t('landing.howItWorks.step1.title')}
            </h3>

            <p className="mt-3 text-sm leading-7 text-text-secondary">
              {t('landing.howItWorks.step1.description')}
            </p>
          </div>

          {/* Step 2 */}
          <div className="group rounded-2xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg sm:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
              <Activity size={25} aria-hidden="true" />
            </div>

            <span className="mt-6 block text-sm font-semibold text-primary">
              {t('landing.howItWorks.step2.label')}
            </span>

            <h3 className="mt-2 text-lg font-semibold text-text-primary">
              {t('landing.howItWorks.step2.title')}
            </h3>

            <p className="mt-3 text-sm leading-7 text-text-secondary">
              {t('landing.howItWorks.step2.description')}
            </p>
          </div>

          {/* Step 3 */}
          <div className="group rounded-2xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg sm:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
              <CheckCircle2 size={25} aria-hidden="true" />
            </div>

            <span className="mt-6 block text-sm font-semibold text-primary">
              {t('landing.howItWorks.step3.label')}
            </span>

            <h3 className="mt-2 text-lg font-semibold text-text-primary">
              {t('landing.howItWorks.step3.title')}
            </h3>

            <p className="mt-3 text-sm leading-7 text-text-secondary">
              {t('landing.howItWorks.step3.description')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
