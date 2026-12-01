import { useState, type ChangeEvent } from 'react';
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Grid,
  MenuItem,
  Select,
  Stack,
  TextField,
  type SelectChangeEvent,
} from '@mui/material';
import { useProdutos } from '../hooks/useProdutos';
import { useTags } from '../hooks/useTags';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { PageHeader } from '../components/PageHeader';
import { ProdutoCard } from '../components/ProdutoCard';
import { TagAutocompleteDialog } from '../components/cardapio/TagAutocompleteDialog';
import type { Produto } from '../types';

interface ConfirmacaoState {
  produto: Produto;
  acao: 'pausar' | 'reativar';
}

export default function CardapioPage() {
  const { data: produtos, loading, error, reload, pausar, reativar } = useProdutos();
  const { data: tags, loading: tagsLoading, error: tagsError, reload: reloadTags } = useTags();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [availableOnly, setAvailableOnly] = useState(false);

  const [confirmState, setConfirmState] = useState<ConfirmacaoState | null>(null);
  const [confirmLoading, setConfirmLoading] = useState(false);

  const [associarOpen, setAssociarOpen] = useState(false);
  const [associarProdutoId, setAssociarProdutoId] = useState(0);
  const [associarSelectedTags, setAssociarSelectedTags] = useState<string[]>([]);

  const filteredProducts = produtos.filter((produto) => {
    const termo = searchTerm.trim().toLowerCase();
    const matchesSearch = termo === '' || produto.nome.toLowerCase().includes(termo);
    const matchesTag =
      selectedTag === '' || produto.tags.some((tag) => tag.toLowerCase() === selectedTag.toLowerCase());
    const matchesAvailable = !availableOnly || produto.disponivel;
    return matchesSearch && matchesTag && matchesAvailable;
  });

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleTagChange = (event: SelectChangeEvent<unknown>) => {
    setSelectedTag(String(event.target.value));
  };

  const abrirConfirmacao = (produto: Produto, acao: 'pausar' | 'reativar') => {
    setConfirmState({ produto, acao });
  };

  const fecharConfirmacao = () => {
    setConfirmState(null);
  };

  const handleConfirmar = async () => {
    if (!confirmState) return;
    const { produto, acao } = confirmState;
    setConfirmLoading(true);
    try {
      if (acao === 'pausar') {
        await pausar(produto.id);
        setConfirmState(null);
      } else {
        await reativar(produto.id);
        setConfirmState(null);
      }
    } catch {
      // erro tratado: mantem o dialogo aberto para nova tentativa
    } finally {
      setConfirmLoading(false);
    }
  };

  const abrirAssociarTags = (produto: Produto) => {
    setAssociarOpen(true);
    setAssociarProdutoId(produto.id);
    setAssociarSelectedTags([...produto.tags]);
  };

  const fecharAssociarTags = () => {
    setAssociarOpen(false);
    setAssociarProdutoId(0);
    setAssociarSelectedTags([]);
  };

  if (loading) {
    return (
      <>
        <PageHeader title="Cardápio" subtitle="Produtos do cardápio" />
        <LoadingState label="Carregando produtos..." />
      </>
    );
  }

  if (error) {
    return (
      <>
        <PageHeader title="Cardápio" subtitle="Produtos do cardápio" />
        <ErrorState message={error} onRetry={() => void reload()} />
      </>
    );
  }

  return (
    <>
      <PageHeader title="Cardápio" subtitle="Produtos do cardápio" />

      <Box sx={{ p: 3 }}>
        <Stack spacing={2}>
          <TextField
            label="Buscar por nome"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Buscar produto"
            fullWidth
          />
          <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
            {tagsError ? (
              <ErrorState message={tagsError} onRetry={() => void reloadTags()} />
            ) : (
              <Select
                label="Filtrar por tag"
                value={selectedTag}
                onChange={handleTagChange}
                displayEmpty
                disabled={tagsLoading}
              >
                <MenuItem value="">
                  Nenhum
                </MenuItem>
                {tags.map((tag) => (
                  <MenuItem key={tag.id} value={tag.nome}>
                    {tag.nome}
                  </MenuItem>
                ))}
              </Select>
            )}
            <FormControlLabel
              control={
                <Checkbox
                  color="primary"
                  checked={availableOnly}
                  onChange={(e) => setAvailableOnly(e.target.checked)}
                />
              }
              label="Somente disponíveis"
            />
          </Stack>
        </Stack>
      </Box>

      {filteredProducts.length > 0 ? (
        <Grid container spacing={2}>
          {filteredProducts.map((produto) => (
            <Grid key={produto.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <ProdutoCard
                  produto={produto}
                  onPausar={() => abrirConfirmacao(produto, 'pausar')}
                  onReativar={() => abrirConfirmacao(produto, 'reativar')}
                />
                <Button size="small" variant="outlined" onClick={() => abrirAssociarTags(produto)}>
                  Associar tags
                </Button>
              </Box>
            </Grid>
          ))}
        </Grid>
      ) : (
        <EmptyState message="Nenhum produto encontrado." />
      )}

      <ConfirmDialog
        open={confirmState !== null}
        title={confirmState?.acao === 'pausar' ? 'Pausar produto' : 'Reativar produto'}
        message={confirmState ? `Deseja pausar o produto "${confirmState.produto.nome}"?` : undefined}
        confirmLabel={confirmState?.acao === 'pausar' ? 'Pausar' : 'Reativar'}
        cancelLabel="Cancelar"
        loading={confirmLoading}
        onConfirm={() => void handleConfirmar()}
        onClose={fecharConfirmacao}
      />

      <TagAutocompleteDialog
        open={associarOpen}
        productId={associarProdutoId}
        selectedTags={associarSelectedTags}
        onClose={fecharAssociarTags}
      />
    </>
  );
}
