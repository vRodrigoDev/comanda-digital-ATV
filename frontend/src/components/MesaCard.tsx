import { Card, CardContent, Chip, Typography } from '@mui/material'
import type { Mesa } from '../types'

interface MesaCardProps {
  mesa: Mesa
}

// Cartão de mesa
export function MesaCard({ mesa }: MesaCardProps) {
  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h6">Mesa {mesa.numero}</Typography>
        <Chip
          size="small"
          sx={{ mt: 1 }}
          label={mesa.ocupada ? 'Ocupada' : 'Livre'}
          color={mesa.ocupada ? 'error' : 'success'}
        />
      </CardContent>
    </Card>
  )
}