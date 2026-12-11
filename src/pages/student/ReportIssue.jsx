
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Card from '../../components/common/Card.jsx'
import Input from '../../components/common/Input.jsx'
import Textarea from '../../components/common/Textarea.jsx'
import Button from '../../components/common/Button.jsx'
import { uploadImage } from '../../services/cloudinaryService'
import { createReport } from '../../services/reportService'
import CampusMap from '../../components/maps/CampusMap.jsx'
import { campusLocations } from '../../components/maps/campusLocations.js'

function ReportIssue() {
  const { t } = useTranslation()

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    location: '',
  })

  const [coordinates, setCoordinates] = useState(null)
  const [selectedCampus, setSelectedCampus] = useState('endayesus')

  // Image upload states
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')

  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview)
      }
    }
  }, [imagePreview])

  const [imageError, setImageError] = useState('')

  // Form states
  const [errors, setErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Possible duplicate report states
  const [possibleDuplicates, setPossibleDuplicates] = useState([])
  const [uploadedImageUrl, setUploadedImageUrl] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))

    // Clear an old duplicate warning when the report details change
    setPossibleDuplicates([])
  }

  function handleImageChange(event) {
    const file = event.target.files[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      setImageError(t('student.reportIssue.invalidImage'))
      setImageFile(null)
      setImagePreview('')
      setUploadedImageUrl('')
      event.target.value = ''
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setImageError(t('student.reportIssue.imageTooLarge'))
      setImageFile(null)
      setImagePreview('')
      setUploadedImageUrl('')
      event.target.value = ''
      return
    }

    setImageError('')
    setUploadedImageUrl('')
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  function removeImage() {
    setUploadedImageUrl('')
    setImageFile(null)
    setImagePreview('')
    setImageError('')

    const imageInput = document.getElementById('report-image')

    if (imageInput) {
      imageInput.value = ''
    }
  }

  function validateForm() {
    const newErrors = {}

    if (!formData.title.trim()) {
      newErrors.title = t('student.reportIssue.titleRequired')
    } else if (
      formData.title.trim().length < 5 ||
      formData.title.trim().length > 100
    ) {
      newErrors.title = t('student.reportIssue.titleLength')
    }

    if (!formData.category) {
      newErrors.category = t('student.reportIssue.categoryRequired')
    }

    if (!formData.description.trim()) {
      newErrors.description = t('student.reportIssue.descriptionRequired')
    } else if (formData.description.trim().length < 20) {
      newErrors.description = t('student.reportIssue.descriptionLength')
    }

    if (!formData.location) {
      newErrors.location = t('student.reportIssue.locationRequired')
    }

    if (!coordinates) {
      newErrors.coordinates = t('student.reportIssue.coordinatesRequired')
    }

    const selectedCampusExists = campusLocations.some(
      (campus) => campus.id === selectedCampus
    )

    if (!selectedCampusExists) {
      newErrors.campus = t('student.reportIssue.campusRequired')
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  async function submitReport(confirmDuplicate = false) {
    if (isLoading || imageError) return

    setSuccessMessage('')
    setSubmitError('')

    const isValid = validateForm()

    if (!isValid) return

    setIsLoading(true)

    try {
      let imageUrl = uploadedImageUrl

      // Upload the image only once, including when the student confirms
      if (imageFile && !imageUrl) {
        imageUrl = await uploadImage(imageFile)
        setUploadedImageUrl(imageUrl)
      }

      const campus = campusLocations.find(
        (item) => item.id === selectedCampus
      )

      const response = await createReport({
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
        location: `${campus.name} - ${formData.location}`,
        coordinates,
        image: imageUrl,
        confirmDuplicate,
      })

      setSuccessMessage(
        response.message || t('student.reportIssue.success')
      )

      setPossibleDuplicates([])

      setFormData({
        title: '',
        category: '',
        description: '',
        location: '',
      })

      setCoordinates(null)
      setSelectedCampus('endayesus')
      setImageFile(null)
      setImagePreview('')
      setImageError('')
      setUploadedImageUrl('')
      setErrors({})

      const imageInput = document.getElementById('report-image')

      if (imageInput) {
        imageInput.value = ''
      }
    } catch (error) {
      const responseData = error.response?.data

      if (
        error.response?.status === 409 &&
        responseData?.possibleDuplicate
      ) {
        setPossibleDuplicates(responseData.duplicates || [])
        setSubmitError('')
      } else {
        setSubmitError(
          responseData?.message ||
          error.message ||
          t('student.reportIssue.submitError')
        )
      }
    } finally {
      setIsLoading(false)
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setPossibleDuplicates([])
    await submitReport(false)
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <section>
        <p className="text-sm font-medium text-primary">
          {t('student.reportIssue.portal')}
        </p>

        <h1 className="mt-2 text-3xl font-bold text-text-primary">
          {t('student.reportIssue.title')}
        </h1>

        <p className="mt-2 text-text-secondary">
          {t('student.reportIssue.description')}
        </p>
      </section>

      <Card padding="large">
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label={t('student.reportIssue.reportTitle')}
            name="title"
            placeholder={t('student.reportIssue.titlePlaceholder')}
            value={formData.title}
            onChange={handleChange}
            error={errors.title}
          />

          <div>
            <label
              htmlFor="category"
              className="mb-2 block text-sm font-medium text-text-primary"
            >
              {t('student.reportIssue.category')}
            </label>

            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
              <option value="">
                {t('student.reportIssue.selectCategory')}
              </option>
              <option value="water">{t('student.reportIssue.water')}</option>
              <option value="electricity">{t('student.reportIssue.electricity')}</option>
              <option value="waste">{t('student.reportIssue.waste')}</option>
              <option value="infrastructure">{t('student.reportIssue.infrastructure')}</option>
              <option value="safety">{t('student.reportIssue.safety')}</option>
              <option value="other">{t('student.reportIssue.other')}</option>
            </select>

            {errors.category && (
              <p className="mt-2 text-sm text-red-600" role="alert">
                {errors.category}
              </p>
            )}
          </div>

          <Textarea
            label={t('student.reportIssue.descriptionLabel')}
            name="description"
            placeholder={t('student.reportIssue.descriptionPlaceholder')}
            value={formData.description}
            onChange={handleChange}
            rows={5}
            error={errors.description}
          />

          <div>
            <label
              htmlFor="location"
              className="mb-2 block text-sm font-medium text-text-primary"
            >
              {t('student.reportIssue.campusLocation')}
            </label>

            <select
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
              <option value="">
                {t('student.reportIssue.selectLocation')}
              </option>
              <option value="Main Gate">{t('student.reportIssue.mainGate')}</option>
              <option value="Library">{t('student.reportIssue.library')}</option>
              <option value="Student Cafeteria">{t('student.reportIssue.cafeteria')}</option>
              <option value="Academic Block">{t('student.reportIssue.academicBlock')}</option>
              <option value="Dormitories">{t('student.reportIssue.dormitories')}</option>
              <option value="Sports Field">{t('student.reportIssue.sportsField')}</option>
              <option value="Other">{t('student.reportIssue.other')}</option>
            </select>

            {errors.location && (
              <p className="mt-2 text-sm text-red-600" role="alert">
                {errors.location}
              </p>
            )}
          </div>

          {/* Campus Selection */}
          <div>
            <label
              htmlFor="report-campus"
              className="mb-2 block text-sm font-medium text-text-primary"
            >
              {t('student.reportIssue.selectCampus')}
            </label>

            <select
              id="report-campus"
              value={selectedCampus}
              onChange={(event) => {
                setSelectedCampus(event.target.value)
                setCoordinates(null)
                setPossibleDuplicates([])
                setErrors((previous) => ({
                  ...previous,
                  coordinates: '',
                  campus: '',
                }))
              }}
              className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-text-primary"
            >
              {campusLocations.map((campus) => (
                <option key={campus.id} value={campus.id}>
                  {campus.name}
                </option>
              ))}
            </select>

            {errors.campus && (
              <p className="mt-1 text-sm text-red-500">
                {errors.campus}
              </p>
            )}
          </div>

          {/* Geographical Location */}
          <div>
            <h3 className="mb-2 text-sm font-medium text-text-primary">
              {t('student.reportIssue.pinpoint')}
            </h3>

            <p className="mb-3 text-sm text-text-secondary">
              {t('student.reportIssue.mapInstruction')}
            </p>

            <CampusMap
              campusId={selectedCampus}
              onCampusChange={(campusId) => {
                setSelectedCampus(campusId)
                setPossibleDuplicates([])
              }}
              onLocationSelect={(newCoordinates) => {
                setCoordinates(newCoordinates)
                setPossibleDuplicates([])
                setErrors((previous) => ({
                  ...previous,
                  coordinates: '',
                }))
              }}
            />

            {coordinates && (
              <p className="mt-2 text-sm text-green-700">
                {t('student.reportIssue.selectedCoordinates')}{' '}
                {coordinates[0].toFixed(6)},{' '}
                {coordinates[1].toFixed(6)}
              </p>
            )}

            {errors.coordinates && (
              <p className="mt-2 text-sm text-red-600" role="alert">
                {errors.coordinates}
              </p>
            )}
          </div>

          {/* Image Upload */}
          <div>
            <label
              htmlFor="report-image"
              className="mb-2 block text-sm font-medium text-text-primary"
            >
              {t('student.reportIssue.attachImage')}
            </label>

            <input
              id="report-image"
              type="file"
              accept="image/*,.pdf,video/*"
              onChange={handleImageChange}
              className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text-secondary"
            />

            {imageError && (
              <p className="mt-2 text-sm text-red-600" role="alert">
                {imageError}
              </p>
            )}

            {imagePreview && (
              <div className="mt-4">
                <img
                  src={imagePreview}
                  alt={t('student.reportIssue.imagePreview')}
                  className="h-48 w-full rounded-lg border border-border object-cover"
                />

                <button
                  type="button"
                  onClick={removeImage}
                  className="mt-2 text-sm font-medium text-red-600 hover:underline"
                >
                  {t('student.reportIssue.removeImage')}
                </button>
              </div>
            )}
          </div>

          {possibleDuplicates.length > 0 && (
            <div
              className="space-y-4 rounded-lg border border-amber-300 bg-amber-50 p-4"
              role="alert"
            >
              <div>
                <h3 className="font-semibold text-amber-900">
                  {t('student.reportIssue.possibleDuplicate')}
                </h3>

                <p className="mt-1 text-sm text-amber-800">
                  {t('student.reportIssue.duplicateDescription')}
                </p>
              </div>

              <div className="space-y-3">
                {possibleDuplicates.map((report) => (
                  <div
                    key={report._id}
                    className="rounded-lg border border-amber-200 bg-white p-3"
                  >
                    <h4 className="font-semibold text-text-primary">
                      {report.title}
                    </h4>

                    <p className="mt-1 text-sm text-text-secondary">
                      {report.description}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-3 text-xs text-text-secondary">
                      <span>
                        {t('student.reportIssue.status')}:{' '}
                        {report.status}
                      </span>

                      <span>
                        {t('student.reportIssue.similarity')}:{' '}
                        {report.similarityScore}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-sm text-amber-900">
                {t('student.reportIssue.separateIssue')}
              </p>

              <div className="flex flex-wrap gap-3">
                <Button
                  type="button"
                  onClick={() => submitReport(true)}
                  disabled={isLoading}
                >
                  {isLoading
                    ? t('student.reportIssue.submitting')
                    : t('student.reportIssue.submitAnyway')}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setPossibleDuplicates([])}
                  disabled={isLoading}
                >
                  {t('student.reportIssue.cancel')}
                </Button>
              </div>
            </div>
          )}

          {successMessage && (
            <p
              className="rounded-lg bg-green-50 p-4 text-sm font-medium text-green-700"
              role="status"
            >
              {successMessage}
            </p>
          )}

          {submitError && (
            <p
              className="rounded-lg bg-red-50 p-4 text-sm font-medium text-red-700"
              role="alert"
            >
              {submitError}
            </p>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={isLoading}
          >
            {isLoading
              ? t('student.reportIssue.submitting')
              : t('student.reportIssue.submitReport')}
          </Button>
        </form>
      </Card>
    </div>
  )
}

export default ReportIssue
