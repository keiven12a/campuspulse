
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6">
        {/* Footer branding */}
        <div className="mb-8">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <div
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-xl font-bold text-white transition-transform duration-200 group-hover:-translate-y-0.5"
            >
              C
            </div>

            <span className="text-xl font-bold text-text-primary">
              CampusPulse
            </span>
          </Link>

          <p className="mt-3 max-w-md text-sm leading-6 text-text-secondary">
            {t('footer.description')}
          </p>
        </div>

        {/* Quick links */}
        <nav aria-label={t('footer.navigation')} className="mb-8">
          <h3 className="mb-4 text-sm font-semibold text-text-primary">
            {t('footer.quickLinks')}
          </h3>

          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <Link
              to="/"
              className="rounded-sm text-sm text-text-secondary transition-colors duration-200 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {t('footer.home')}
            </Link>

            <Link
              to="/login"
              className="rounded-sm text-sm text-text-secondary transition-colors duration-200 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {t('footer.login')}
            </Link>

            <Link
              to="/register"
              className="rounded-sm text-sm text-text-secondary transition-colors duration-200 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {t('footer.register')}
            </Link>
          </div>
        </nav>

        {/* Copyright */}
        <div className="border-t border-border pt-6">
          <p className="text-center text-sm leading-6 text-text-secondary">
            © {new Date().getFullYear()} CampusPulse.
            {' '}{t('footer.tagline')}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
