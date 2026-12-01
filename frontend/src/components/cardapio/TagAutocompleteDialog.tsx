import { useState, type SyntheticEvent } from 'react';
import {
  Autocomplete,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from '@mui/material';
import { useProdutos } from '../../hooks/useProdutos';
import { useTags } from '../../hooks/useTags';
import type { Tag } from '../../types';

interface TagAutocompleteDialogProps {
  open: boolean;
  onClose: () => void;
  productId: number;
  selectedTags: string[];
}

export function TagAutocompleteDialog({
  open,
  onClose,
  productId,
  selectedTags,
}: TagAutocompleteDialogProps) {
  const { data: tags } = useTags();
  const { associarTags } = useProdutos();

  const [value, setValue] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [lastOpen, setLastOpen] = useState(open);

  // sincroniza o estado interno com o ciclo de vida do diálogo
  if (open !== lastOpen) {
    setLastOpen(open);
    if (open) {
      setValue(selectedTags);
      setInputValue('');
    }
  }

  const options: string[] = (tags ?? []).map((tag: Tag) => tag.nome);

  const handleChange = (
    _event: SyntheticEvent,
    newValue: string[] | null,
    _reason: string,
  ) => {
    setValue(newValue ?? []);
  };

  const handleInputChange = (
    _event: SyntheticEvent | null,
    newInputValue: string,
    _reason: string,
  ) => {
    setInputValue(newInputValue);
  };

  const handleConfirm = async () => {
    const nomes = value.map((nome) => nome.trim()).filter((nome) => nome.length > 0);
    if (nomes.length === 0) {
      onClose();
      return;
    }
    try {
      await associarTags(productId, nomes);
      onClose();
    } catch {
      // erro tratado: mantém o diálogo aberto para nova tentativa
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Associar tags ao produto</DialogTitle>
      <DialogContent>
        <Autocomplete
          multiple
          freeSolo
          options={options}
          value={value}
          onChange={handleChange}
          inputValue={inputValue}
          onInputChange={handleInputChange}
          renderInput={(params) => (
            <TextField {...params} label="Tags" placeholder="Selecione ou digite uma tag" />
          )}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button variant="contained" onClick={handleConfirm}>
          Confirmar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
