import React from 'react'
import {
  Card as MuiCard,
  CardContent,
  CardHeader,
  Skeleton,
  Box,
  useTheme,
} from '@mui/material'
import { motion } from 'framer-motion'

const MotionCard = motion(MuiCard)

export const Card = ({
  title,
  subtitle,
  children,
  elevation = 1,
  action,
  loading = false,
  sx = {},
  ...props
}) => {
  const theme = useTheme()

  return (
    <MotionCard
      elevation={elevation}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      sx={{
        borderRadius: '12px',
        backgroundColor: theme.palette.background.paper,
        ...sx,
      }}
      {...props}
    >
      {(title || action) && (
        <CardHeader
          title={title}
          subheader={subtitle}
          action={action}
          sx={{
            '& .MuiCardHeader-title': {
              fontSize: '1.25rem',
              fontWeight: 600,
            },
          }}
        />
      )}
      <CardContent>
        {loading ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Skeleton variant="rectangular" height={40} />
            <Skeleton variant="rectangular" height={40} />
            <Skeleton variant="rectangular" height={40} />
          </Box>
        ) : (
          children
        )}
      </CardContent>
    </MotionCard>
  )
}

export default Card
