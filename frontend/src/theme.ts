import { createTheme } from '@mui/material/styles'

// Tema consistente do Comanda Digital
export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#B71C1C' },
    secondary: { main: '#FF7043' },
    background: { default: '#F7F3EE', paper: '#FFFFFF' },
    success: { main: '#2E7D32' },
    warning: { main: '#ED6C02' },
    error: { main: '#D32F2F' },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 12 },
  spacing: 8,
  components: {
    MuiCard: {
      styleOverrides: {
        root: { border: '1px solid #E7DED4' },
      },
    },
  },
})