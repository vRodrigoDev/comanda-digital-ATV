import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Grid,
  Stack,
  Typography,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import LocalOfferIcon from '@mui/icons-material/LocalOffer'
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu'
import TableBarIcon from '@mui/icons-material/TableBar'
import { Link as RouterLink } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { StatCard } from '../components/StatCard'
import { LoadingState } from '../components/LoadingState'
import { ErrorState } from '../components/ErrorState'
import { EmptyState } from '../components/EmptyState'
import { useProdutos } from '../hooks/useProdutos'
import { useMesas } from '../hooks/useMesas'

const atalhos = [
  { titulo: 'Cardápio', descricao: 'Ver e gerenciar produtos', caminho: '/cardapio', icone: <RestaurantMenuIcon /> },
  { titulo: 'Novo produto', descricao: 'Cadastrar item do cardápio', caminho: '/produtos/novo', icone: <AddIcon /> },
  { titulo: 'Mesas', descricao: 'Controlar ocupação', caminho: '/mesas', icone: <TableBarIcon /> },
  { titulo: 'Tags', descricao: 'Organizar categorias', caminho: '/tags', icone: <LocalOfferIcon /> },
]

// Dashboard com indicadores e atalhos
export default function DashboardPage() {
  const produtos = useProdutos()
  const mesas = useMesas()

  const carregando = produtos.loading || mesas.loading
  const mensagemErro = [produtos.error, mesas.error].filter(Boolean).join(' ')
  const vazio = produtos.data.length === 0 && mesas.data.length === 0

  const recarregar = () => {
    void produtos.reload()
    void mesas.reload()
  }

  const totalProdutos = produtos.data.length
  const produtosDisponiveis = produtos.data.filter((produto) => produto.disponivel).length
  const mesasLivres = mesas.data.filter((mesa) => !mesa.ocupada).length
  const mesasOcupadas = mesas.data.filter((mesa) => mesa.ocupada).length

  return (
    <>
      <PageHeader title="Dashboard" subtitle="Visão geral do restaurante" />

      {carregando ? (
        <LoadingState label="Carregando indicadores..." />
      ) : mensagemErro ? (
        <ErrorState message={mensagemErro} onRetry={recarregar} />
      ) : vazio ? (
        <EmptyState message="Nenhum dado cadastrado ainda." />
      ) : (
        <>
          <Grid container spacing={2} sx={{ mb: 4 }}>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <StatCard title="Total de produtos" value={totalProdutos} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <StatCard title="Produtos disponíveis" value={produtosDisponiveis} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <StatCard title="Mesas livres" value={mesasLivres} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <StatCard title="Mesas ocupadas" value={mesasOcupadas} />
            </Grid>
          </Grid>

          <Typography variant="h6" gutterBottom>
            Atalhos
          </Typography>
          <Grid container spacing={2}>
            {atalhos.map((atalho) => (
              <Grid key={atalho.caminho} size={{ xs: 12, sm: 6, md: 3 }}>
                <Card variant="outlined" sx={{ height: '100%' }}>
                  <CardActionArea component={RouterLink} to={atalho.caminho} sx={{ height: '100%' }}>
                    <CardContent>
                      <Box sx={{ color: 'primary.main', mb: 1 }}>{atalho.icone}</Box>
                      <Typography variant="subtitle1">{atalho.titulo}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {atalho.descricao}
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            ))}
          </Grid>
        </>
      )}

      <Stack direction="row" spacing={1} sx={{ mt: 4 }}>
        <Button component={RouterLink} to="/sobre" size="small">
          Sobre o projeto
        </Button>
      </Stack>
    </>
  )
}
