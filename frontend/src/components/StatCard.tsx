import type { ReactNode } from 'react'
import { Box, Card, CardContent, Typography } from '@mui/material'

interface StatCardProps {
  title: string
  value: ReactNode
  icon?: ReactNode
}

// Cartão de indicador
export function StatCard({ title, value, icon }: StatCardProps) {
  return (
    <Card variant="outlined" sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {title}
        </Typography>
        <Typography variant="h4">{value}</Typography>
        {icon && <Box sx={{ mt: 1, color: 'primary.main' }}>{icon}</Box>}
      </CardContent>
    </Card>
  )
}