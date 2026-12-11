
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  MapPin,
  CalendarDays,
  ArrowRight,
  ThumbsUp,
} from 'lucide-react'

import Card from '../../components/common/Card.jsx'
import Badge from '../../components/common/Badge.jsx'
import {
  getMyReports,
  toggleReportSupport,
} from '../../services/reportService'
import { useAuth } from '../../context/useAuth'

function MyReports() {
  const { t, i18n } = useTranslation()
  const { user } = useAuth()

  const [reports, setReports] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [supportingReportId, setSupportingReportId] = useState(null)
  const [supportError, setSupportError] = useState('')

  // Fetch the logged-in student's reports from MongoDB
  useEffect(() => {
    async function fetchReports() {
      try {
        setIsLoading(true)
        setError('')

        const response = await getMyReports()
        setReports(response.reports)
      } catch (error) {
        setError(
          error.response?.data?.message ||
          t('student.myReports.loadError')
        )
      } finally {
        setIsLoading(false)
      }
    }

    fetchReports()
  }, [t])

  // Toggle support for a report
  async function handleSupport(reportId) {
    try {
      setSupportingReportId(reportId)
      setSupportError('')

      const response = await toggleReportSupport(reportId)

      setReports((previousReports) =>
        previousReports.map((report) =>
          report._id === reportId ? response.report : report
        )
      )
    } catch (error) {
      setSupportError(
        error.response?.data?.message ||
        t('student.myReports.supportError')
      )
    } finally {
      setSupportingReportId(null)
    }
  }

  // Search and filter reports
  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus =
      selectedStatus === 'all' || report.status === selectedStatus

    const matchesCategory =
      selectedCategory === 'all' ||
      report.category === selectedCategory

    return matchesSearch && matchesStatus && matchesCategory
  })

  // Format the MongoDB creation date
  function formatDate(date) {
    return new Date(date).toLocaleDateString(
      i18n.language === 'am' ? 'am-ET' : 'en-US'
    )
  }

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary">
          {t('student.myReports.title')}
        </h1>

        <p className="mt-2 text-sm text-text-secondary">
          {t('student.myReports.description')}
        </p>
      </div>

      {/* Search and filters */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <input
          type="text"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder={t('student.myReports.searchPlaceholder')}
          aria-label={t('student.myReports.searchPlaceholder')}
          className="rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text-primary outline-none focus:border-primary"
        />

        <select
          value={selectedStatus}
          onChange={(event) => setSelectedStatus(event.target.value)}
          aria-label={t('student.myReports.filterStatus')}
          className="rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text-primary outline-none focus:border-primary"
        >
          <option value="all">
            {t('student.myReports.allStatuses')}
          </option>
          <option value="pending">
            {t('student.myReports.pending')}
          </option>
          <option value="in-progress">
            {t('student.myReports.inProgress')}
          </option>
          <option value="resolved">
            {t('student.myReports.resolved')}
          </option>
          <option value="rejected">
            {t('student.myReports.rejected')}
          </option>
        </select>

        <select
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
          aria-label={t('student.myReports.filterCategory')}
          className="rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text-primary outline-none focus:border-primary"
        >
          <option value="all">
            {t('student.myReports.allCategories')}
          </option>
          <option value="electricity">
            {t('categories.electricity')}
          </option>
          <option value="waste">
            {t('categories.waste')}
          </option>
          <option value="infrastructure">
            {t('categories.infrastructure')}
          </option>
          <option value="water">
            {t('categories.water')}
          </option>
          <option value="safety">
            {t('categories.safety')}
          </option>
          <option value="other">
            {t('categories.other')}
          </option>
        </select>
      </div>

      {/* Loading state */}
      {isLoading && (
        <Card className="py-10 text-center">
          <p className="text-sm text-text-secondary">
            {t('student.myReports.loading')}
          </p>
        </Card>
      )}

      {/* Error state */}
      {!isLoading && error && (
        <Card className="py-10 text-center">
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        </Card>
      )}

      {/* Reports list */}
      {!isLoading && !error && (
        filteredReports.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {filteredReports.map((report) => {
              const hasSupported = report.supporters?.some(
                (supporter) =>
                  (typeof supporter === 'string'
                    ? supporter
                    : supporter._id) === user?._id
              ) || false

              const supportCount = report.supporters?.length || 0

              return (
                <Card key={report._id} className="flex flex-col gap-4">
                  {/* Report title and status */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-semibold text-text-primary">
                        {report.title}
                      </h2>

                      <span className="mt-2 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        {t(`categories.${report.category}`, {
                          defaultValue: report.category,
                        })}
                      </span>
                    </div>

                    <Badge status={report.status} />
                  </div>

                  {/* Report description */}
                  <p className="text-sm leading-6 text-text-secondary">
                    {report.description}
                  </p>

                  {/* Location and date */}
                  <div className="flex flex-wrap gap-4 text-xs text-text-secondary">
                    <span className="flex items-center gap-2">
                      <MapPin size={15} />
                      {report.location}
                    </span>

                    <span className="flex items-center gap-2">
                      <CalendarDays size={15} />
                      {formatDate(report.createdAt)}
                    </span>
                  </div>

                  {/* Support and details */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
                    <button
                      type="button"
                      onClick={() => handleSupport(report._id)}
                      disabled={supportingReportId === report._id}
                      aria-pressed={hasSupported}
                      className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
                        hasSupported
                          ? 'bg-primary text-white'
                          : 'border border-border text-text-primary hover:bg-primary/10'
                      }`}
                    >
                      <ThumbsUp size={16} />

                      {supportingReportId === report._id
                        ? t('student.myReports.updating')
                        : hasSupported
                          ? t('student.myReports.supported')
                          : t('student.myReports.support')}

                      <span>({supportCount})</span>
                    </button>

                    <Link
                      to={`/student/reports/${report._id}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                    >
                      {t('student.myReports.viewDetails')}
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </Card>
              )
            })}
          </div>
        ) : (
          <Card className="py-10 text-center">
            <h2 className="text-lg font-semibold text-text-primary">
              {reports.length === 0
                ? t('student.myReports.noReports')
                : t('student.myReports.noMatchingReports')}
            </h2>

            <p className="mt-2 text-sm text-text-secondary">
              {reports.length === 0
                ? t('student.myReports.noReportsDescription')
                : t('student.myReports.noMatchingReportsDescription')}
            </p>
          </Card>
        )
      )}

      {supportError && (
        <p className="text-sm text-red-600" role="alert">
          {supportError}
        </p>
      )}
    </div>
  )
}

export default MyReports
