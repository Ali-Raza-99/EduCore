import axios from 'axios'

const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'ml_default'

export const cloudinaryService = {
  // Upload image
  async uploadImage(file, folder = 'educore') {
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET)
      formData.append('folder', folder)

      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        }
      )

      return {
        url: response.data.secure_url,
        publicId: response.data.public_id,
        success: true,
      }
    } catch (error) {
      console.error('Upload error:', error)
      return { error: error.message, success: false }
    }
  },

  // Delete image
  async deleteImage(publicId) {
    try {
      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/destroy`,
        {
          public_id: publicId,
          api_key: import.meta.env.VITE_CLOUDINARY_API_KEY,
        }
      )

      return { success: response.data.result === 'ok' }
    } catch (error) {
      console.error('Delete error:', error)
      return { error: error.message, success: false }
    }
  },

  // Generate image URL with transformations
  generateUrl(publicId, options = {}) {
    const {
      width = 400,
      height = 400,
      crop = 'fill',
      gravity = 'face',
      quality = 'auto',
    } = options

    return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/w_${width},h_${height},c_${crop},g_${gravity},q_${quality}/${publicId}`
  },

  // Upload video
  async uploadVideo(file, folder = 'educore') {
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET)
      formData.append('folder', folder)

      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/video/upload`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        }
      )

      return {
        url: response.data.secure_url,
        publicId: response.data.public_id,
        success: true,
      }
    } catch (error) {
      console.error('Video upload error:', error)
      return { error: error.message, success: false }
    }
  },
}

export default cloudinaryService
