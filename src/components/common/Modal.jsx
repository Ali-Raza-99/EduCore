import React from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  useTheme,
  useMediaQuery,
} from '@mui/material'
import { motion } from 'framer-motion'
import Button from './Button'

const MotionDialog = motion(Dialog)

export const Modal = ({
  open = false,
  title,
  children,
  onClose,
  onConfirm,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  loading = false,
  fullWidth = true,
  maxWidth = 'sm',
  actions,
  ...props
}) => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

  return (
    <MotionDialog
      open={open}
      onClose={onClose}
      fullWidth={fullWidth}
      maxWidth={maxWidth}
      fullScreen={isMobile}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
      {...props}
    >
      {title && <DialogTitle sx={{ fontWeight: 600, fontSize: '1.25rem' }}>{title}</DialogTitle>}
      <DialogContent sx={{ py: 3 }}>{children}</DialogContent>
      <DialogActions sx={{ p: 2, gap: 1 }}>
        {actions ? (
          actions
        ) : (
          <>
            <Button variant="outlined" onClick={onClose}>
              {cancelText}
            </Button>
            <Button
              variant="contained"
              loading={loading}
              onClick={onConfirm}
              autoFocus
            >
              {confirmText}
            </Button>
          </>
        )}
      </DialogActions>
    </MotionDialog>
  )
}

export default Modal
