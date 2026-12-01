import {
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Stack,
  Typography,
} from '@mui/material'
import PauseCircleOutlinedIcon from '@mui/icons-material/PauseCircleOutlined'
import PlayCircleOutlinedIcon from '@mui/icons-material/PlayCircleOutlined'
import type { Produto } from '../types'

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

interface ProdutoCardProps {
  produto: Produto
  onPausar: (id: number) => void
  onReativar: (id: number) => void
}

// Cartão de produto
export function ProdutoCard({ produto, onPausar, onReativar }: ProdutoCardProps) {
  return (
    <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Stack direction="row" spacing={1} sx={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Typography variant="h6">{produto.nome}</Typography>
          <Chip
            size="small"
            label={produto.disponivel ? 'Disponível' : 'Pausado'}
            color={produto.disponivel ? 'success' : 'default'}
          />
        </Stack>
        <Typography variant="h5" color="primary" sx={{ mt: 1 }}>
          {brl.format(produto.preco)}
        </Typography>
        {produto.tags.length > 0 && (
          <Stack direction="row" spacing={0.5} sx={{ mt: 1.5, flexWrap: 'wrap' }}>
            {produto.tags.map((tag) => (
              <Chip key={tag} label={tag} size="small" variant="outlined" />
            ))}
          </Stack>
        )}
      </CardContent>
      <CardActions>
        {produto.disponivel ? (
          <Button
            size="small"
            color="warning"
            startIcon={<PauseCircleOutlinedIcon />}
            onClick={() => onPausar(produto.id)}
          >
            Pausar
          </Button>
        ) : (
          <Button
            size="small"
            color="success"
            startIcon={<PlayCircleOutlinedIcon />}
            onClick={() => onReativar(produto.id)}
          >
            Reativar
          </Button>
        )}
      </CardActions>
    </Card>
  )
}