import { Alert, Button } from '@mui/material'

interface ErrorStateProps {
  message: string
  onRetry?: () => void
}

// Estado de erro com opção de tentar novamente
export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <Alert
      severity="error"
      action={
        onRetry && (
          <Button color="inherit" size="small" onClick={onRetry}>
            Tentar novamente
          </Button>
        )
      }
    >
      {message}
    </Alert>
  )
}