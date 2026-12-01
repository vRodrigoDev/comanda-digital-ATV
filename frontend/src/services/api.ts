import axios from 'axios'
import type { ApiError } from '../types'

// Instância única com baseURL relativa (usa o proxy do Vite)
export const api = axios.create({
  baseURL: '/',
  headers: { 'Content-Type': 'application/json' },
})

// Extrai a mensagem de erro nos dois formatos: { erro } ou texto puro
export function extrairErro(err: unknown): ApiError {
  if (axios.isAxiosError(err)) {
    const status = err.response?.status ?? 0
    const data = err.response?.data
    let message = 'Erro inesperado. Tente novamente.'

    if (typeof data === 'string' && data.trim().length > 0) {
      message = data
    } else if (data && typeof data === 'object' && 'erro' in data) {
      message = String((data as { erro: unknown }).erro)
    } else if (err.message) {
      message = err.message
    }

    return { status, message }
  }

  return { status: 0, message: 'Erro inesperado. Tente novamente.' }
}