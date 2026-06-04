import React, { useState, useEffect } from 'react'
import {
  Box,
  Typography,
  useTheme,
  TextField,
  InputAdornment,
  Button as MuiButton,
} from '@mui/material'
import * as MuiIcons from '@mui/icons-material'
import { useQuery } from 'react-query'
import toast from 'react-hot-toast'
import MainLayout from '../../components/layouts/MainLayout'
import DataTable from '../../components/common/DataTable'
import Card from '../../components/common/Card'
import Modal from '../../components/common/Modal'
import StudentForm from '../../components/forms/StudentForm'
import Button from '../../components/common/Button'
import { useAuth } from '../../context/AuthContext'
import { firestoreService } from '../../services/firebase/firestore'
import { SCHOOL_ADMIN_MENU } from '../../constants'
import { motion } from 'framer-motion'

const MotionBox = motion(Box)

export const StudentManagement = () => {
  const theme = useTheme()
  const { userProfile } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [openModal, setOpenModal] = useState(false)
  const [editingStudent, setEditingStudent] = useState(null)
  const [loading, setLoading] = useState(false)
  const [students, setStudents] = useState([])

  // Fetch students
  const { data, isLoading, refetch } = useQuery(
    ['students', userProfile?.schoolId],
    () => firestoreService.getDocumentsBySchool('students', userProfile?.schoolId),
    {
      enabled: !!userProfile?.schoolId,
    }
  )

  useEffect(() => {
    if (data?.data) {
      setStudents(data.data)
    }
  }, [data])

  const filteredStudents = students.filter(student =>
    student.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNumber?.includes(searchTerm)
  )

  const handleAddStudent = async (formData) => {
    setLoading(true)
    try {
      if (editingStudent) {
        const result = await firestoreService.updateDocument('students', editingStudent.id, formData)
        if (result.success) {
          toast.success('Student updated successfully')
          setEditingStudent(null)
        }
      } else {
        const result = await firestoreService.createDocument('students', formData, userProfile?.schoolId)
        if (result.success) {
          toast.success('Student added successfully')
        }
      }
      setOpenModal(false)
      refetch()
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteStudent = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        const result = await firestoreService.deleteDocument('students', id)
        if (result.success) {
          toast.success('Student deleted successfully')
          refetch()
        }
      } catch (error) {
        toast.error(error.message)
      }
    }
  }

  const columns = [
    { id: 'name', label: 'Name' },
    { id: 'rollNumber', label: 'Roll No' },
    { id: 'class', label: 'Class' },
    { id: 'section', label: 'Section' },
    {
      id: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <Box sx={{ display: 'flex', gap: 1 }}>
          <MuiButton
            size="small"
            variant="outlined"
            startIcon={<MuiIcons.Edit />}
            onClick={() => {
              setEditingStudent(row)
              setOpenModal(true)
            }}
          >
            Edit
          </MuiButton>
          <MuiButton
            size="small"
            variant="outlined"
            color="error"
            startIcon={<MuiIcons.Delete />}
            onClick={() => handleDeleteStudent(row.id)}
          >
            Delete
          </MuiButton>
        </Box>
      ),
    },
  ]

  return (
    <MainLayout menuItems={SCHOOL_ADMIN_MENU} user={userProfile}>
      <MotionBox
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Header */}
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
              Student Management 👥
            </Typography>
            <Typography color="textSecondary">
              Manage all students in your school
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<MuiIcons.Add />}
            onClick={() => {
              setEditingStudent(null)
              setOpenModal(true)
            }}
          >
            Add Student
          </Button>
        </Box>

        {/* Search */}
        <Card sx={{ mb: 3 }}>
          <TextField
            placeholder="Search by name or roll number..."
            fullWidth
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <MuiIcons.Search />
                </InputAdornment>
              ),
            }}
          />
        </Card>

        {/* Table */}
        <Card>
          <DataTable
            columns={columns}
            rows={filteredStudents}
            loading={isLoading}
            pagination={true}
            initialRowsPerPage={10}
          />
        </Card>
      </MotionBox>

      {/* Modal */}
      <Modal
        open={openModal}
        title={editingStudent ? 'Edit Student' : 'Add New Student'}
        onClose={() => {
          setOpenModal(false)
          setEditingStudent(null)
        }}
        fullWidth
        maxWidth="sm"
        actions={null}
      >
        <StudentForm
          initialData={editingStudent}
          onSubmit={handleAddStudent}
          loading={loading}
        />
      </Modal>
    </MainLayout>
  )
}

export default StudentManagement
