import { Alert } from '@mui/material'
import { PageHeader } from '../components/PageHeader'

// Sobre (placeholder)
export default function SobrePage() {
  return (
    <>
      <PageHeader title="Sobre" subtitle="Informações do projeto" />
      <Alert severity="info">Página em construção.</Alert>
    </>
  )
}