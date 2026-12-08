
import {
  Send,
  Eye,
  Users,
  ClipboardCheck,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

function BenefitsSection() {
  const { t } = useTranslation()

  return (
    <section className="bg-surface px-5 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            {t('landing.benefits.badge')}
          </span>

          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-text-primary sm:text-4xl">
            {t('landing.benefits.title')}
          </h2>

          <p className="mt-5 text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
            {t('landing.benefits.description')}
          </p>
        </div>

        {/* Platform benefits */}
        <div className="mt-12 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Benefit 1 */}
          <div className="group h-full rounded-2xl border border-border bg-background p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg sm:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
              <Send size={25} aria-hidden="true" />
            </div>

            <h3 className="mt-5 text-lg font-semibold text-text-primary">
              {t('landing.benefits.item1.title')}
            </h3>

            <p className="mt-3 text-sm leading-7 text-text-secondary">
              {t('landing.benefits.item1.description')}
            </p>
          </div>

          {/* Benefit 2 */}
          <div className="group h-full rounded-2xl border border-border bg-background p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg sm:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
              <Eye size={25} aria-hidden="true" />
            </div>

            <h3 className="mt-5 text-lg font-semibold text-text-primary">
              {t('landing.benefits.item2.title')}
            </h3>

            <p className="mt-3 text-sm leading-7 text-text-secondary">
              {t('landing.benefits.item2.description')}
            </p>
          </div>

          {/* Benefit 3 */}
          <div className="group h-full rounded-2xl border border-border bg-background p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg sm:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
              <Users size={25} aria-hidden="true" />
            </div>

            <h3 className="mt-5 text-lg font-semibold text-text-primary">
              {t('landing.benefits.item3.title')}
            </h3>

            <p className="mt-3 text-sm leading-7 text-text-secondary">
              {t('landing.benefits.item3.description')}
            </p>
          </div>

          {/* Benefit 4 */}
          <div className="group h-full rounded-2xl border border-border bg-background p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg sm:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
              <ClipboardCheck size={25} aria-hidden="true" />
            </div>

            <h3 className="mt-5 text-lg font-semibold text-text-primary">
              {t('landing.benefits.item4.title')}
            </h3>

            <p className="mt-3 text-sm leading-7 text-text-secondary">
              {t('landing.benefits.item4.description')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BenefitsSection
