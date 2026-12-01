import { useState } from 'react'
import { Link as RouterLink, Outlet, useLocation } from 'react-router-dom'
import {
  AppBar,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import DashboardIcon from '@mui/icons-material/Dashboard'
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu'
import TableBarIcon from '@mui/icons-material/TableBar'
import LocalOfferIcon from '@mui/icons-material/LocalOffer'
import InfoIcon from '@mui/icons-material/Info'

const DRAWER_WIDTH = 240

const itens = [
  { texto: 'Dashboard', caminho: '/', icone: <DashboardIcon /> },
  { texto: 'Cardápio', caminho: '/cardapio', icone: <RestaurantMenuIcon /> },
  { texto: 'Mesas', caminho: '/mesas', icone: <TableBarIcon /> },
  { texto: 'Tags', caminho: '/tags', icone: <LocalOfferIcon /> },
  { texto: 'Sobre', caminho: '/sobre', icone: <InfoIcon /> },
]

// Layout principal com AppBar e Drawer responsivo
export function Layout() {
  const theme = useTheme()
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'))
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const tituloAtual = itens.find((i) => i.caminho === location.pathname)?.texto ?? 'Comanda Digital'

  const conteudoDrawer = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Toolbar />
      <List>
        {itens.map((item) => (
          <ListItemButton
            key={item.caminho}
            component={RouterLink}
            to={item.caminho}
            selected={location.pathname === item.caminho}
            onClick={() => !isDesktop && setOpen(false)}
          >
            <ListItemIcon>{item.icone}</ListItemIcon>
            <ListItemText primary={item.texto} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  )

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AppBar position="fixed" sx={{ zIndex: theme.zIndex.drawer + 1 }}>
        <Toolbar>
          {!isDesktop && (
            <IconButton
              color="inherit"
              edge="start"
              onClick={() => setOpen(!open)}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}
          <Typography variant="h6" noWrap>
            {tituloAtual}
          </Typography>
        </Toolbar>
      </AppBar>

      {isDesktop ? (
        <Drawer
          variant="permanent"
          sx={{
            width: DRAWER_WIDTH,
            flexShrink: 0,
            '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box' },
          }}
        >
          {conteudoDrawer}
        </Drawer>
      ) : (
        <Drawer variant="temporary" open={open} onClose={() => setOpen(false)} ModalProps={{ keepMounted: true }}>
          {conteudoDrawer}
        </Drawer>
      )}

      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        <Divider sx={{ display: 'none' }} />
        <Outlet />
      </Box>
    </Box>
  )
}