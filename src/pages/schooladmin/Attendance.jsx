import React, { useState } from 'react'
import {
  Box,
  Typography,
  useTheme,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Checkbox,
  TextField,
  MenuItem,
} from '@mui/material'
import * as MuiIcons from '@mui/icons-material'
import MainLayout from '../../components/layouts/MainLayout'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import { useAuth } from '../../context/AuthContext'
import { SCHOOL_ADMIN_MENU, ATTENDANCE_STATUS } from '../../constants'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'

const MotionBox = motion(Box)

export const AttendanceManagement = () => {
  const theme = useTheme()
  const { userProfile } = useAuth()
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [selectedClass, setSelectedClass] = useState('10-A')
  const [loading, setLoading] = useState(false)
  
  // Mock student data
  const [attendance, setAttendance] = useState([
    { id: 1, name: 'Raj Kumar', rollNumber: '001', status: ATTENDANCE_STATUS.PRESENT },
    { id: 2, name: 'Priya Singh', rollNumber: '002', status: ATTENDANCE_STATUS.ABSENT },
    { id: 3, name: 'Amit Patel', rollNumber: '003', status: ATTENDANCE_STATUS.PRESENT },
    { id: 4, name: 'Neha Gupta', rollNumber: '004', status: ATTENDANCE_STATUS.LATE },
  ])

  const handleAttendanceChange = (index, status) => {
    const newAttendance = [...attendance]
    newAttendance[index].status = status
    setAttendance(newAttendance)
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      // Submit attendance to Firebase
      toast.success('Attendance saved successfully')
    } catch (error) {
      toast.error('Failed to save attendance')
    } finally {
      setLoading(false)
    }
  }

  const presentCount = attendance.filter(a => a.status === ATTENDANCE_STATUS.PRESENT).length
  const absentCount = attendance.filter(a => a.status === ATTENDANCE_STATUS.ABSENT).length
  const lateCount = attendance.filter(a => a.status === ATTENDANCE_STATUS.LATE).length

  return (
    <MainLayout menuItems={SCHOOL_ADMIN_MENU} user={userProfile}>
      <MotionBox
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
            Attendance Management 📋
          </Typography>
          <Typography color="textSecondary">
            Mark and manage student attendance
          </Typography>
        </Box>

        {/* Controls */}
        <Card sx={{ mb: 3 }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' }, gap: 2 }}>
            <TextField
              type="date"
              label="Date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              select
              label="Class"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              <MenuItem value="10-A">10-A</MenuItem>
              <MenuItem value="10-B">10-B</MenuItem>
              <MenuItem value="9-A">9-A</MenuItem>
            </TextField>
          </Box>
        </Card>

        {/* Stats */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr 1fr 1fr' }, gap: 2, mb: 3 }}>
          <Card>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography color="textSecondary" sx={{ fontSize: '0.875rem' }}>
                  Total Students
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  {attendance.length}
                </Typography>
              </Box>
              <MuiIcons.People sx={{ fontSize: 40, color: theme.palette.primary.main }} />
            </Box>
          </Card>

          <Card>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography color="textSecondary" sx={{ fontSize: '0.875rem' }}>
                  Present
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: theme.palette.success.main }}>
                  {presentCount}
                </Typography>
              </Box>
              <MuiIcons.CheckCircle sx={{ fontSize: 40, color: theme.palette.success.main }} />
            </Box>
          </Card>

          <Card>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography color="textSecondary" sx={{ fontSize: '0.875rem' }}>
                  Absent
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: theme.palette.error.main }}>
                  {absentCount}
                </Typography>
              </Box>
              <MuiIcons.Cancel sx={{ fontSize: 40, color: theme.palette.error.main }} />
            </Box>
          </Card>

          <Card>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography color="textSecondary" sx={{ fontSize: '0.875rem' }}>
                  Late
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: theme.palette.warning.main }}>
                  {lateCount}
                </Typography>
              </Box>
              <MuiIcons.AccessTime sx={{ fontSize: 40, color: theme.palette.warning.main }} />
            </Box>
          </Card>
        </Box>

        {/* Attendance Table */}
        <Card>
          <TableContainer component={Paper} sx={{ borderRadius: '12px' }}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: theme.palette.action.hover }}>
                  <TableCell sx={{ fontWeight: 600 }}>Roll No</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Student Name</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {attendance.map((student, index) => (
                  <TableRow key={student.id} sx={{ '&:hover': { backgroundColor: theme.palette.action.hover } }}>
                    <TableCell>{student.rollNumber}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>
                      <TextField
                        select
                        value={student.status}
                        onChange={(e) => handleAttendanceChange(index, e.target.value)}
                        size="small"
                        sx={{ minWidth: 120 }}
                      >
                        <MenuItem value={ATTENDANCE_STATUS.PRESENT}>Present</MenuItem>
                        <MenuItem value={ATTENDANCE_STATUS.ABSENT}>Absent</MenuItem>
                        <MenuItem value={ATTENDANCE_STATUS.LATE}>Late</MenuItem>
                        <MenuItem value={ATTENDANCE_STATUS.LEAVE}>Leave</MenuItem>
                      </TextField>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Box sx={{ p: 2, display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            <Button variant="outlined" onClick={() => setAttendance(attendance.map(a => ({ ...a, status: ATTENDANCE_STATUS.PRESENT })))}>
              Mark All Present
            </Button>
            <Button
              variant="contained"
              loading={loading}
              onClick={handleSubmit}
            >
              Save Attendance
            </Button>
          </Box>
        </Card>
      </MotionBox>
    </MainLayout>
  )
}

export default AttendanceManagement
