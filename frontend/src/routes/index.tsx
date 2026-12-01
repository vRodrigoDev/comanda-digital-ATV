import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '../components/Layout'
import DashboardPage from '../pages/DashboardPage'
import CardapioPage from '../pages/CardapioPage'
import ProdutoNovoPage from '../pages/ProdutoNovoPage'
import MesasPage from '../pages/MesasPage'
import TagsPage from '../pages/TagsPage'
import SobrePage from '../pages/SobrePage'

// Registro central de todas as rotas
export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'cardapio', element: <CardapioPage /> },
      { path: 'produtos/novo', element: <ProdutoNovoPage /> },
      { path: 'mesas', element: <MesasPage /> },
      { path: 'tags', element: <TagsPage /> },
      { path: 'sobre', element: <SobrePage /> },
    ],
  },
])