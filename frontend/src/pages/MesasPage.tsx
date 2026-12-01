import { useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Snackbar,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material'
import { PageHeader } from '../components/PageHeader'
import { MesaCard } from '../components/MesaCard'
import { LoadingState } from '../components/LoadingState'
import { ErrorState } from '../components/ErrorState'
import { EmptyState } from '../components/EmptyState'
import { useMesas } from '../hooks/useMesas'
import { extrairErro } from '../services/api'

type Filtro = 'todas' | 'livres'

// Tela de mesas: filtro, cadastro e estados de carga
export default function MesasPage() {
  const { data: mesas, loading, error, reload, criar } = useMesas()
  const [filtro, setFiltro] = useState<Filtro>('todas')
  const [open, setOpen] = useState(false)
  const [numero, setNumero] = useState('')
  const [salvando, setSalvando] = useState(false)
  const [erroForm, setErroForm] = useState<string | null>(null)
  const [sucesso, setSucesso] = useState<string | null>(null)

  const mesasFiltradas = mesas.filter((mesa) => filtro === 'todas' || !mesa.ocupada)

  const abrirDialog = () => {
    setNumero('')
    setErroForm(null)
    setOpen(true)
  }

  const fecharDialog = () => {
    if (!salvando) setOpen(false)
  }

  const confirmar = async () => {
    const valor = Number(numero)
    if (!numero.trim() || !Number.isInteger(valor) || valor <= 0) {
      setErroForm('Informe um número inteiro positivo.')
      return
    }

    setSalvando(true)
    setErroForm(null)
    try {
      await criar(valor)
      setOpen(false)
      setNumero('')
      setSucesso('Mesa criada com sucesso!')
    } catch (err) {
      // Erro do backend: { erro } ou texto puro
      setErroForm(extrairErro(err).message)
    } finally {
      setSalvando(false)
    }
  }

  return (
    <>
      <PageHeader
        title="Mesas"
        subtitle="Controle de ocupação"
        action={<Button variant="contained" onClick={abrirDialog}>Nova mesa</Button>}
      />

      <Box sx={{ p: 3 }}>
        <ToggleButtonGroup
          value={filtro}
          exclusive
          size="small"
          onChange={(_, value: Filtro | null) => {
            if (value) setFiltro(value)
          }}
          sx={{ mb: 3 }}
        >
          <ToggleButton value="todas">Todas</ToggleButton>
          <ToggleButton value="livres">Livres</ToggleButton>
        </ToggleButtonGroup>

        {loading ? (
          <LoadingState label="Carregando mesas..." />
        ) : error ? (
          <ErrorState message={error} onRetry={() => void reload()} />
        ) : mesasFiltradas.length === 0 ? (
          <EmptyState message={filtro === 'livres' ? 'Nenhuma mesa livre.' : 'Nenhuma mesa cadastrada.'} />
        ) : (
          <Grid container spacing={2}>
            {mesasFiltradas.map((mesa) => (
              <Grid key={mesa.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <MesaCard mesa={mesa} />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      <Dialog open={open} onClose={fecharDialog} fullWidth maxWidth="xs">
        <DialogTitle>Cadastrar mesa</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Número da mesa"
              type="number"
              value={numero}
              onChange={(e) => setNumero(e.target.value)}
              error={Boolean(erroForm)}
              helperText={erroForm ?? 'Informe um inteiro positivo e único.'}
              disabled={salvando}
              fullWidth
            />
            {erroForm && <Alert severity="error">{erroForm}</Alert>}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={fecharDialog} disabled={salvando}>Cancelar</Button>
          <Button variant="contained" onClick={() => void confirmar()} disabled={salvando}>
            {salvando ? 'Salvando...' : 'Cadastrar'}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={Boolean(sucesso)}
        autoHideDuration={6000}
        onClose={() => setSucesso(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setSucesso(null)}>
          {sucesso}
        </Alert>
      </Snackbar>
    </>
  )
}
