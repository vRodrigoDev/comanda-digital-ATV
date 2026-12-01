import { RouterProvider } from 'react-router-dom'
import { router } from './routes'

// Ponto de entrada da aplicação
export default function App() {
  return <RouterProvider router={router} />
}