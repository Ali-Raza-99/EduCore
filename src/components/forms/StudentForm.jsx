import React, { useState, useEffect } from 'react'
import {
  Box,
  Grid,
  TextField,
  MenuItem,
  useTheme,
  Typography,
} from '@mui/material'
import * as MuiIcons from '@mui/icons-material'
import { GENDER } from '../../constants'
import cloudinaryService from '../../services/cloudinary/upload'
import Button from '../common/Button'

export const StudentForm = ({ initialData = null, onSubmit, loading = false }) => {
  const theme = useTheme()
  const [formData, setFormData] = useState(
    initialData || {
      name: '',
      rollNumber: '',
      class: '',
      section: '',
      gender: GENDER.MALE,
      dob: '',
      parentName: '',
      parentPhone: '',
      address: '',
      photo: null,
      photoURL: null,
    }
  )
  const [photoPreview, setPhotoPreview] = useState(initialData?.photoURL || null)
  const [uploadingPhoto, setUploadingPhoto] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadingPhoto(true)
    try {
      const result = await cloudinaryService.uploadImage(file, 'educore/students')
      if (result.success) {
        setFormData(prev => ({
          ...prev,
          photoURL: result.url,
        }))
        setPhotoPreview(result.url)
      }
    } catch (error) {
      console.error('Photo upload failed:', error)
    } finally {
      setUploadingPhoto(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
      {/* Photo Upload */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 2,
          p: 2,
          border: `2px dashed ${theme.palette.divider}`,
          borderRadius: '12px',
          textAlign: 'center',
        }}
      >
        {photoPreview ? (
          <Box
            component="img"
            src={photoPreview}
            sx={{
              width: 100,
              height: 100,
              borderRadius: '8px',
              objectFit: 'cover',
            }}
          />
        ) : (
          <MuiIcons.PhotoCamera sx={{ fontSize: 48, color: 'text.secondary' }} />
        )}
        <Box>
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            disabled={uploadingPhoto}
            style={{ display: 'none' }}
            id="photo-input"
          />
          <label htmlFor="photo-input" style={{ cursor: 'pointer' }}>
            <Button
              component="span"
              variant="outlined"
              size="small"
              loading={uploadingPhoto}
            >
              Upload Photo
            </Button>
          </label>
        </Box>
      </Box>

      {/* Student Information */}
      <TextField
        name="name"
        label="Full Name"
        fullWidth
        value={formData.name}
        onChange={handleChange}
        required
        disabled={loading}
      />

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField
            name="rollNumber"
            label="Roll Number"
            fullWidth
            value={formData.rollNumber}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            name="class"
            label="Class"
            fullWidth
            value={formData.class}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField
            name="section"
            label="Section"
            fullWidth
            value={formData.section}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            name="gender"
            label="Gender"
            select
            fullWidth
            value={formData.gender}
            onChange={handleChange}
            disabled={loading}
          >
            {Object.entries(GENDER).map(([key, value]) => (
              <MenuItem key={value} value={value}>
                {key}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
      </Grid>

      <TextField
        name="dob"
        label="Date of Birth"
        type="date"
        fullWidth
        value={formData.dob}
        onChange={handleChange}
        InputLabelProps={{ shrink: true }}
        disabled={loading}
      />

      {/* Parent Information */}
      <Typography variant="h6" sx={{ fontWeight: 600, mt: 2 }}>
        Parent Information
      </Typography>

      <TextField
        name="parentName"
        label="Parent/Guardian Name"
        fullWidth
        value={formData.parentName}
        onChange={handleChange}
        required
        disabled={loading}
      />

      <TextField
        name="parentPhone"
        label="Parent Phone Number"
        fullWidth
        value={formData.parentPhone}
        onChange={handleChange}
        required
        disabled={loading}
      />

      <TextField
        name="address"
        label="Address"
        fullWidth
        multiline
        rows={3}
        value={formData.address}
        onChange={handleChange}
        disabled={loading}
      />

      <Button
        type="submit"
        variant="contained"
        fullWidth
        loading={loading}
        sx={{ mt: 2 }}
      >
        {initialData ? 'Update Student' : 'Add Student'}
      </Button>
    </Box>
  )
}

export default StudentForm
