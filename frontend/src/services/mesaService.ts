import { api } from './api'
import type { Mesa } from '../types'

// Mesas
export async function listarMesas(): Promise<Mesa[]> {
  const { data } = await api.get<Mesa[]>('/api/mesas')
  return data
}

export async function listarMesasLivres(): Promise<Mesa[]> {
  const { data } = await api.get<Mesa[]>('/api/mesas/livres')
  return data
}

export async function buscarMesa(numero: number): Promise<Mesa> {
  const { data } = await api.get<Mesa>(`/api/mesas/${numero}`)
  return data
}

export async function criarMesa(numero: number): Promise<Mesa> {
  const { data } = await api.post<Mesa>('/api/mesas', { numero })
  return data
}