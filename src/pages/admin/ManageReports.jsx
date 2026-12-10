
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Search,
  FileText,
  CalendarDays,
  User,
} from 'lucide-react'
import Card from '../../components/common/Card.jsx'
import Badge from '../../components/common/Badge.jsx'
import { getAllReports } from '../../services/reportService'

function ManageReports() {
  const { t, i18n } = useTranslation()

  const [reports, setReports] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchReports() {
      try {
        const response = await getAllReports()
        setReports(response.reports || [])
      } catch (error) {
        setError(
          error.response?.data?.message ||
            t('manageReportsPage.loadError')
        )
      } finally {
        setIsLoading(false)
      }
    }

    fetchReports()
  }, [t])

  const filteredReports = reports.filter((report) => {
    const search = searchTerm.toLowerCase()

    const matchesSearch =
      report.title.toLowerCase().includes(search) ||
      report.description.toLowerCase().includes(search) ||
      report.location.toLowerCase().includes(search) ||
      report.reporter?.name?.toLowerCase().includes(search)

    const matchesStatus =
      statusFilter === 'all' || report.status === statusFilter

    const matchesCategory =
      categoryFilter === 'all' || report.category === categoryFilter

    return matchesSearch && matchesStatus && matchesCategory
  })

  return (
    <div className="space-y-8">
      <section>
        <p className="text-sm font-medium text-primary">
          {t('manageReportsPage.administration')}
        </p>

        <h1 className="mt-2 text-3xl font-bold text-text-primary">
          {t('manageReportsPage.title')}
        </h1>

        <p className="mt-2 text-text-secondary">
          {t('manageReportsPage.subtitle')}
        </p>
      </section>

      <section>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="relative md:col-span-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
            />
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder={t('manageReportsPage.searchPlaceholder')}
              className="w-full rounded-lg border border-border bg-surface py-3 pl-10 pr-4 text-sm text-text-primary outline-none focus:border-primary"
            />
          </div>

          <div>
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text-primary outline-none focus:border-primary"
            >
              <option value="all">
                {t('manageReportsPage.allStatuses')}
              </option>
              <option value="pending">
                {t('status.pending', { defaultValue: 'Pending' })}
              </option>
              <option value="in-progress">
                {t('status.in-progress', {
                  defaultValue: 'In Progress',
                })}
              </option>
              <option value="resolved">
                {t('status.resolved', { defaultValue: 'Resolved' })}
              </option>
              <option value="rejected">
                {t('status.rejected', { defaultValue: 'Rejected' })}
              </option>
            </select>
          </div>

          <div>
            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text-primary outline-none focus:border-primary"
            >
              <option value="all">
                {t('manageReportsPage.allCategories')}
              </option>
              <option value="water">
                {t('categories.water', { defaultValue: 'Water' })}
              </option>
              <option value="electricity">
                {t('categories.electricity', {
                  defaultValue: 'Electricity',
                })}
              </option>
              <option value="waste">
                {t('categories.waste', { defaultValue: 'Waste' })}
              </option>
              <option value="infrastructure">
                {t('categories.infrastructure', {
                  defaultValue: 'Infrastructure',
                })}
              </option>
              <option value="safety">
                {t('categories.safety', { defaultValue: 'Safety' })}
              </option>
              <option value="other">
                {t('categories.other', { defaultValue: 'Other' })}
              </option>
            </select>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-text-primary">
            {t('manageReportsPage.submittedReports')}
          </h2>

          <p className="text-sm text-text-secondary">
            {t('manageReportsPage.reportCount', {
              filtered: filteredReports.length,
              total: reports.length,
            })}
          </p>
        </div>

        {error && (
          <Card padding="medium">
            <p className="text-sm text-red-600">{error}</p>
          </Card>
        )}

        {isLoading && (
          <Card padding="medium">
            <p className="text-sm text-text-secondary">
              {t('manageReportsPage.loading')}
            </p>
          </Card>
        )}

        {!isLoading && !error && filteredReports.length === 0 && (
          <Card padding="medium">
            <p className="text-sm text-text-secondary">
              {t('manageReportsPage.noMatchingReports')}
            </p>
          </Card>
        )}

        {!isLoading && !error && filteredReports.length > 0 && (
          <div className="space-y-4">
            {filteredReports.map((report) => (
              <Card key={report._id} padding="medium">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-text-primary">
                      {report.title}
                    </h3>

                    <p className="mt-1 text-sm capitalize text-text-secondary">
                      {t(`categories.${report.category?.toLowerCase()}`, {
                        defaultValue: report.category,
                      })}
                    </p>

                    <p className="mt-2 line-clamp-2 text-sm text-text-secondary">
                      {report.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-text-secondary">
                      <span className="flex items-center gap-1">
                        <User size={14} />
                        {report.reporter?.name ||
                          t('manageReportsPage.unknownReporter')}
                      </span>

                      <span className="flex items-center gap-1">
                        <CalendarDays size={14} />
                        {new Date(report.createdAt).toLocaleDateString(
                          i18n.language === 'am' ? 'am-ET' : 'en-US'
                        )}
                      </span>

                      <span className="flex items-center gap-1">
                        <FileText size={14} />
                        {report.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
                    <Badge status={report.status} />

                    <Link
                      to={`/admin/reports/${report._id}`}
                      className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
                    >
                      {t('manageReportsPage.viewDetails')}
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default ManageReports
