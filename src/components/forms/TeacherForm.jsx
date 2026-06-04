import React, { useState } from 'react'
import {
  Box,
  Grid,
  TextField,
  MenuItem,
  useTheme,
  Typography,
  Chip,
  OutlinedInput,
  InputAdornment,
} from '@mui/material'
import * as MuiIcons from '@mui/icons-material'
import { GENDER } from '../../constants'
import cloudinaryService from '../../services/cloudinary/upload'
import Button from '../common/Button'

export const TeacherForm = ({ initialData = null, onSubmit, loading = false }) => {
  const theme = useTheme()
  const [formData, setFormData] = useState(
    initialData || {
      name: '',
      email: '',
      phone: '',
      gender: GENDER.MALE,
      dob: '',
      qualification: '',
      experience: 0,
      subjects: [],
      classes: [],
      salary: 0,
      photoURL: null,
    }
  )
  const [photoPreview, setPhotoPreview] = useState(initialData?.photoURL || null)
  const [uploadingPhoto, setUploadingPhoto] = useState(false)
  const [subjectInput, setSubjectInput] = useState('')
  const [classInput, setClassInput] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'experience' || name === 'salary' ? parseInt(value) : value,
    }))
  }

  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadingPhoto(true)
    try {
      const result = await cloudinaryService.uploadImage(file, 'educore/teachers')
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

  const addSubject = () => {
    if (subjectInput && !formData.subjects.includes(subjectInput)) {
      setFormData(prev => ({
        ...prev,
        subjects: [...prev.subjects, subjectInput],
      }))
      setSubjectInput('')
    }
  }

  const addClass = () => {
    if (classInput && !formData.classes.includes(classInput)) {
      setFormData(prev => ({
        ...prev,
        classes: [...prev.classes, classInput],
      }))
      setClassInput('')
    }
  }

  const removeSubject = (subject) => {
    setFormData(prev => ({
      ...prev,
      subjects: prev.subjects.filter(s => s !== subject),
    }))
  }

  const removeClass = (cls) => {
    setFormData(prev => ({
      ...prev,
      classes: prev.classes.filter(c => c !== cls),
    }))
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

      {/* Personal Information */}
      <Typography variant="h6" sx={{ fontWeight: 600, mt: 1 }}>
        Personal Information
      </Typography>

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
            name="email"
            label="Email"
            type="email"
            fullWidth
            value={formData.email}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            name="phone"
            label="Phone"
            fullWidth
            value={formData.phone}
            onChange={handleChange}
            required
            disabled={loading}
          />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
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
        <Grid item xs={12} sm={6}>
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
        </Grid>
      </Grid>

      {/* Professional Information */}
      <Typography variant="h6" sx={{ fontWeight: 600, mt: 2 }}>
        Professional Information
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField
            name="qualification"
            label="Qualification"
            fullWidth
            value={formData.qualification}
            onChange={handleChange}
            disabled={loading}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            name="experience"
            label="Experience (years)"
            type="number"
            fullWidth
            value={formData.experience}
            onChange={handleChange}
            disabled={loading}
          />
        </Grid>
      </Grid>

      {/* Subjects */}
      <Box>
        <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, mb: 1 }}>
          Subjects
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
          <TextField
            size="small"
            placeholder="Add subject"
            value={subjectInput}
            onChange={(e) => setSubjectInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addSubject()}
          />
          <Button
            variant="outlined"
            size="small"
            onClick={addSubject}
          >
            Add
          </Button>
        </Box>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {formData.subjects.map(subject => (
            <Chip
              key={subject}
              label={subject}
              onDelete={() => removeSubject(subject)}
              color="primary"
              variant="outlined"
            />
          ))}
        </Box>
      </Box>

      {/* Classes */}
      <Box>
        <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, mb: 1 }}>
          Classes
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
          <TextField
            select
            size="small"
            value={classInput}
            onChange={(e) => setClassInput(e.target.value)}
            sx={{ minWidth: 150 }}
          >
            <MenuItem value="">Select Class</MenuItem>
            <MenuItem value="10-A">10-A</MenuItem>
            <MenuItem value="10-B">10-B</MenuItem>
            <MenuItem value="9-A">9-A</MenuItem>
            <MenuItem value="9-B">9-B</MenuItem>
          </TextField>
          <Button
            variant="outlined"
            size="small"
            onClick={addClass}
          >
            Add
          </Button>
        </Box>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {formData.classes.map(cls => (
            <Chip
              key={cls}
              label={cls}
              onDelete={() => removeClass(cls)}
              color="primary"
              variant="outlined"
            />
          ))}
        </Box>
      </Box>

      <TextField
        name="salary"
        label="Monthly Salary"
        type="number"
        fullWidth
        value={formData.salary}
        onChange={handleChange}
        InputProps={{
          startAdornment: <InputAdornment position="start">₹</InputAdornment>,
        }}
        disabled={loading}
      />

      <Button
        type="submit"
        variant="contained"
        fullWidth
        loading={loading}
        sx={{ mt: 2 }}
      >
        {initialData ? 'Update Teacher' : 'Add Teacher'}
      </Button>
    </Box>
  )
}

export default TeacherForm
