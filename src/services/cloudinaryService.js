
const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET

const MAX_IMAGE_SIZE = 5 * 1024 * 1024

const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]

// Upload an image to Cloudinary
export const uploadImage = async (imageFile) => {
  if (!(imageFile instanceof File)) {
    throw new Error('Please select a valid image file.')
  }

  if (!ALLOWED_IMAGE_TYPES.includes(imageFile.type)) {
    throw new Error('Only JPEG, PNG, WEBP, and GIF images are allowed.')
  }

  if (imageFile.size > MAX_IMAGE_SIZE) {
    throw new Error('Image size must not exceed 5 MB.')
  }

  if (!CLOUD_NAME || !UPLOAD_PRESET) {
    throw new Error('Cloudinary configuration is missing.')
  }

  const formData = new FormData()

  formData.append('file', imageFile)
  formData.append('upload_preset', UPLOAD_PRESET)

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    {
      method: 'POST',
      body: formData,
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error?.message || 'Image upload failed.')
  }

  return data.secure_url
}
