
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  User,
  History,
} from 'lucide-react'

import Card from '../../components/common/Card.jsx'
import Badge from '../../components/common/Badge.jsx'
import {
  getAdminReportById,
  updateReportStatus,
} from '../../services/reportService'

function AdminReportDetails() {
  const { id } = useParams()
  const { t, i18n } = useTranslation()

  const [report, setReport] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  // Status update form state
  const [newStatus, setNewStatus] = useState('pending')
  const [adminNote, setAdminNote] = useState('')
  const [isUpdating, setIsUpdating] = useState(false)
  const [updateError, setUpdateError] = useState('')
  const [updateSuccess, setUpdateSuccess] = useState('')

  useEffect(() => {
    async function fetchReport() {
      try {
        setIsLoading(true)
        setError('')

        const response = await getAdminReportById(id)

        setReport(response.report)
        setNewStatus(response.report.status)
      } catch (error) {
        setError(
          error.response?.data?.message ||
            t('adminReportDetailsPage.loadError')
        )
      } finally {
        setIsLoading(false)
      }
    }

    fetchReport()
  }, [id, t])

  // Update report status and save administrator note
  const handleStatusUpdate = async (event) => {
    event.preventDefault()

    try {
      setIsUpdating(true)
      setUpdateError('')
      setUpdateSuccess('')

      const response = await updateReportStatus(
        id,
        newStatus,
        adminNote
      )

      setReport(response.report)
      setNewStatus(response.report.status)
      setAdminNote('')
      setUpdateSuccess(t('adminReportDetailsPage.updateSuccess'))
    } catch (error) {
      setUpdateError(
        error.response?.data?.message ||
          t('adminReportDetailsPage.updateError')
      )
    } finally {
      setIsUpdating(false)
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleString(
      i18n.language === 'am' ? 'am-ET' : 'en-US'
    )
  }

  const getStatusLabel = (status) => {
    return t(`status.${status}`, {
      defaultValue: status?.replace('-', ' '),
    })
  }

  if (isLoading) {
    return (
      <Card padding="medium">
        <p className="text-sm text-text-secondary">
          {t('adminReportDetailsPage.loading')}
        </p>
      </Card>
    )
  }

  if (error) {
    return (
      <Card padding="medium">
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>

        <Link
          to="/admin/reports"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft size={16} />
          {t('adminReportDetailsPage.backToReports')}
        </Link>
      </Card>
    )
  }

  if (!report) {
    return null
  }

  return (
    <div className="space-y-6">
      <Link
        to="/admin/reports"
        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft size={16} />
        {t('adminReportDetailsPage.backToReports')}
      </Link>

      <section>
        <p className="text-sm font-medium text-primary">
          {t('adminReportDetailsPage.administration')}
        </p>

        <h1 className="mt-2 text-3xl font-bold text-text-primary">
          {t('adminReportDetailsPage.title')}
        </h1>

        <p className="mt-2 text-text-secondary">
          {t('adminReportDetailsPage.subtitle')}
        </p>
      </section>

      <Card className="space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-text-primary">
              {report.title}
            </h2>

            <span className="mt-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium capitalize text-primary">
              {t(`categories.${report.category?.toLowerCase()}`, {
                defaultValue: report.category,
              })}
            </span>
          </div>

          <Badge status={report.status} />
        </div>

        <div className="rounded-xl border border-border bg-surface p-5">
          <h3 className="text-lg font-semibold text-text-primary">
            {t('adminReportDetailsPage.updateStatus')}
          </h3>

          <form onSubmit={handleStatusUpdate} className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="report-status"
                className="mb-2 block text-sm font-medium text-text-primary"
              >
                {t('adminReportDetailsPage.newStatus')}
              </label>

              <select
                id="report-status"
                value={newStatus}
                onChange={(event) => setNewStatus(event.target.value)}
                className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text-primary outline-none focus:border-primary"
              >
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
              <label
                htmlFor="admin-note"
                className="mb-2 block text-sm font-medium text-text-primary"
              >
                {t('adminReportDetailsPage.administratorNote')}
              </label>

              <textarea
                id="admin-note"
                value={adminNote}
                onChange={(event) => setAdminNote(event.target.value)}
                placeholder={t('adminReportDetailsPage.notePlaceholder')}
                rows={3}
                className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text-primary outline-none focus:border-primary"
              />
            </div>

            {updateError && (
              <p className="text-sm text-red-600" role="alert">
                {updateError}
              </p>
            )}

            {updateSuccess && (
              <p className="text-sm text-green-600" role="status">
                {updateSuccess}
              </p>
            )}

            <button
              type="submit"
              disabled={isUpdating}
              className="rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isUpdating
                ? t('adminReportDetailsPage.saving')
                : t('adminReportDetailsPage.saveUpdate')}
            </button>
          </form>
        </div>

        <div>
          <h3 className="mb-2 text-sm font-semibold text-text-primary">
            {t('adminReportDetailsPage.description')}
          </h3>

          <p className="text-sm leading-7 text-text-secondary">
            {report.description}
          </p>
        </div>

        {report.image && (
          <div>
            <h3 className="mb-2 text-sm font-semibold text-text-primary">
              {t('adminReportDetailsPage.attachedImage')}
            </h3>

            <img
              src={report.image}
              alt={t('adminReportDetailsPage.imageAlt')}
              className="max-h-96 w-full rounded-lg border border-border object-cover"
            />
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 border-t border-border pt-5 sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <User size={18} className="mt-1 text-primary" />

            <div>
              <p className="text-xs text-text-secondary">
                {t('adminReportDetailsPage.reportedBy')}
              </p>
              <p className="mt-1 text-sm font-medium text-text-primary">
                {report.reporter?.name ||
                  t('adminReportDetailsPage.unknownReporter')}
              </p>
              <p className="text-xs text-text-secondary">
                {report.reporter?.email || ''}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin size={18} className="mt-1 text-primary" />

            <div>
              <p className="text-xs text-text-secondary">
                {t('adminReportDetailsPage.location')}
              </p>
              <p className="mt-1 text-sm font-medium text-text-primary">
                {report.location}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CalendarDays size={18} className="mt-1 text-primary" />

            <div>
              <p className="text-xs text-text-secondary">
                {t('adminReportDetailsPage.dateSubmitted')}
              </p>
              <p className="mt-1 text-sm font-medium text-text-primary">
                {formatDate(report.createdAt)}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-5">
          <div className="mb-4 flex items-center gap-2">
            <History size={18} className="text-primary" />

            <h3 className="text-sm font-semibold text-text-primary">
              {t('adminReportDetailsPage.statusTimeline')}
            </h3>
          </div>

          {report.statusHistory?.length > 0 ? (
            <div className="space-y-4">
              {report.statusHistory.map((entry, index) => (
                <div
                  key={entry._id || index}
                  className="flex gap-3"
                >
                  <div className="flex flex-col items-center">
                    <div className="h-3 w-3 rounded-full bg-primary" />

                    {index !== report.statusHistory.length - 1 && (
                      <div className="mt-1 min-h-8 w-px bg-border" />
                    )}
                  </div>

                  <div className="flex-1 pb-2">
                    <p className="text-sm font-semibold capitalize text-text-primary">
                      {getStatusLabel(entry.status)}
                    </p>

                    {entry.note && (
                      <p className="mt-1 text-sm text-text-secondary">
                        {entry.note}
                      </p>
                    )}

                    <p className="mt-1 text-xs text-text-secondary">
                      {formatDate(entry.changedAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-text-secondary">
              {t('adminReportDetailsPage.noStatusHistory')}
            </p>
          )}
        </div>
      </Card>
    </div>
  )
}

export default AdminReportDetails
