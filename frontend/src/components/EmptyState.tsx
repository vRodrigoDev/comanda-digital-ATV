import type { ReactNode } from 'react'
import { Box, Typography } from '@mui/material'
import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined'

interface EmptyStateProps {
  message: string
  action?: ReactNode
}

// Estado vazio padrão
export function EmptyState({ message, action }: EmptyStateProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5, py: 6 }}>
      <InboxOutlinedIcon color="disabled" sx={{ fontSize: 48 }} />
      <Typography variant="body2" color="text.secondary">
        {message}
      </Typography>
      {action}
    </Box>
  )
}