
import {
  Users,
  MessageSquareText,
  Building2,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

function IntroductionSection() {
  const { t } = useTranslation()

  return (
    <section className="bg-surface px-5 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            {t('landing.introduction.badge')}
          </span>

          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-text-primary sm:text-4xl">
            {t('landing.introduction.title')}
          </h2>

          <p className="mt-5 text-base leading-7 text-text-secondary sm:text-lg sm:leading-8">
            {t('landing.introduction.description')}
          </p>
        </div>

        {/* Three key ideas */}
        <div className="mt-12 grid gap-5 sm:mt-14 md:grid-cols-3 md:gap-6">

          {/* Students */}
          <div className="group rounded-2xl border border-border bg-background p-6 transition duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg sm:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
              <Users size={25} aria-hidden="true" />
            </div>

            <h3 className="mt-5 text-lg font-semibold text-text-primary">
              {t('landing.introduction.studentsTitle')}
            </h3>

            <p className="mt-3 text-sm leading-7 text-text-secondary">
              {t('landing.introduction.studentsDescription')}
            </p>
          </div>

          {/* Communication */}
          <div className="group rounded-2xl border border-border bg-background p-6 transition duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg sm:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
              <MessageSquareText size={25} aria-hidden="true" />
            </div>

            <h3 className="mt-5 text-lg font-semibold text-text-primary">
              {t('landing.introduction.communicationTitle')}
            </h3>

            <p className="mt-3 text-sm leading-7 text-text-secondary">
              {t('landing.introduction.communicationDescription')}
            </p>
          </div>

          {/* Administration */}
          <div className="group rounded-2xl border border-border bg-background p-6 transition duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg sm:p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
              <Building2 size={25} aria-hidden="true" />
            </div>

            <h3 className="mt-5 text-lg font-semibold text-text-primary">
              {t('landing.introduction.managementTitle')}
            </h3>

            <p className="mt-3 text-sm leading-7 text-text-secondary">
              {t('landing.introduction.managementDescription')}
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default IntroductionSection
