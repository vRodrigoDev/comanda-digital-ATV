import { Box, CircularProgress, Typography } from '@mui/material'

// Estado de carregamento centralizado
export function LoadingState({ label = 'Carregando...' }: { label?: string }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, py: 6 }}>
      <CircularProgress />
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
    </Box>
  )
}