import { Box, Chip, Divider, Grid, Paper, Typography } from '@mui/material'
import { PageHeader } from '../components/PageHeader'

const tecnologias = [
  'Java 21',
  'Spring Boot 4.1.2',
  'H2',
  'React 19',
  'TypeScript',
  'Vite',
  'MUI',
  'react-router-dom',
  'Axios',
]

const integrantes = [
  'Vitor Rodrigo de Assis Cavalcanti Buarque',
  'Abraão',
  'André Luiz Coelho',
]

// Página sobre o projeto e o time
export default function SobrePage() {
  return (
    <>
      <PageHeader title="Sobre" subtitle="Informações do projeto" />

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Paper variant="outlined" sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Comanda Digital
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Sistema para gerenciar o cardápio e as mesas de um restaurante. Permite cadastrar produtos e tags,
              pausar ou reativar itens, associar tags e acompanhar a ocupação das mesas em um painel simples.
            </Typography>
            <Divider sx={{ my: 2 }} />
            <Typography variant="subtitle2" gutterBottom>
              Tecnologias
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {tecnologias.map((tecnologia) => (
                <Chip key={tecnologia} label={tecnologia} size="small" variant="outlined" />
              ))}
            </Box>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <Paper variant="outlined" sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Integrantes
            </Typography>
            <Box component="ul" sx={{ m: 0, pl: 2 }}>
              {integrantes.map((nome) => (
                <Typography component="li" variant="body2" key={nome} sx={{ mb: 1 }}>
                  {nome}
                </Typography>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </>
  )
}
