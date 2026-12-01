import { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { LoadingState } from '../components/LoadingState';
import { ErrorState } from '../components/ErrorState';
import { EmptyState } from '../components/EmptyState';
import { Alert, Box, Button, Chip, Snackbar, Stack, TextField, Typography } from '@mui/material';
import type { AlertColor } from '@mui/material';
import { useTags } from '../hooks/useTags';
import { extrairErro } from '../services/api';

const SNACKBAR_AUTO_HIDE_DURATION = 6000;

export default function TagsPage() {
  const { data: tags, loading, error, reload, criar } = useTags();
  const [newTagName, setNewTagName] = useState('');
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState<AlertColor>('success');
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleTagNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewTagName(e.target.value);
  };

  const mostrarSnackbar = (message: string, severity: AlertColor) => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  const handleCreateTag = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nome = newTagName.trim();
    if (!nome) {
      mostrarSnackbar('Nome da tag é obrigatório.', 'error');
      return;
    }

    try {
      await criar(nome);
      setNewTagName('');
      mostrarSnackbar('Tag criada com sucesso!', 'success');
    } catch (err) {
      mostrarSnackbar(extrairErro(err).message, 'error');
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <>
      <PageHeader title="Tags" subtitle="Categorias de produtos" />
      <Box sx={{ p: 3 }}>
        <Stack spacing={2}>
          <form onSubmit={handleCreateTag}>
            <TextField
              label="Nome da nova tag"
              value={newTagName}
              onChange={handleTagNameChange}
              fullWidth
              margin="normal"
            />
            <Button variant="contained" color="primary" type="submit" fullWidth>
              Criar Tag
            </Button>
          </form>
        </Stack>
      </Box>

      <Alert severity="info" sx={{ mb: 2 }}>
        <Typography variant="body2">
          Tags salvas em MAIÚSCULAS e são únicas.
        </Typography>
      </Alert>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={SNACKBAR_AUTO_HIDE_DURATION}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackbarSeverity} onClose={handleCloseSnackbar}>
          {snackbarMessage}
        </Alert>
      </Snackbar>

      {loading && <LoadingState label="Carregando tags..." />}

      {!loading && error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : null}

      {!loading && !error && tags.length === 0 ? (
        <EmptyState message="Nenhuma tag cadastrada." />
      ) : null}

      {!loading && !error && tags.length > 0 && (
        <Box sx={{ p: 3 }}>
          <Stack direction="row" spacing={1}>
            {tags.map((tag) => (
              <Chip key={tag.id} label={tag.nome} />
            ))}
          </Stack>
        </Box>
      )}
    </>
  );
}
