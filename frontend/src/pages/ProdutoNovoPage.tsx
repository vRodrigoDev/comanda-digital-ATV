import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { TextField, Button, Stack, Box, Alert, Snackbar } from '@mui/material';
import { useProdutos } from '../hooks/useProdutos';
import { extrairErro } from '../services/api';

export default function ProdutoNovoPage() {
  const { criar } = useProdutos();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error'>('error');
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPrice(e.target.value);
  };

  const handleSubmit = async () => {
    if (!name.trim()) {
      setSnackbarMessage('Nome é obrigatório.');
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
      return;
    }

    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0) {
      setSnackbarMessage('Preço deve ser maior que zero.');
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
      return;
    }

    try {
      setSubmitting(true);
      await criar(nome.trim(), priceNum);
      setSnackbarMessage('Produto criado com sucesso!');
      setSnackbarSeverity('success');
      setSnackbarOpen(true);
      navigate('/cardapio');
    } catch (err) {
      setSnackbarMessage(extrairErro(err).message);
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <>
      <PageHeader title="Novo produto" subtitle="Cadastre um item do cardápio" />
      <Box sx={{ p: 3 }}>
        <Stack spacing={2}>
          <TextField
            label="Nome"
            value={name}
            onChange={handleNameChange}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Preço (R$)"
            type="number"
            value={price}
            onChange={handlePriceChange}
            fullWidth
            margin="normal"
            required
          />
          <Button
            variant="contained"
            color="primary"
            onClick={handleSubmit}
            fullWidth
            disabled={submitting}
          >
            Criar Produto
          </Button>
        </Stack>
      </Box>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackbarSeverity} onClose={handleCloseSnackbar}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </>
  );
}
