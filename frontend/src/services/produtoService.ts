import { api } from './api'
import type { Produto } from '../types'

// Produtos
export async function listarProdutos(): Promise<Produto[]> {
  const { data } = await api.get<Produto[]>('/produtos')
  return data
}

export async function criarProduto(nome: string, preco: number): Promise<Produto> {
  const { data } = await api.post<Produto>('/produtos', { nome, preco })
  return data
}

export async function pausarProduto(id: number): Promise<Produto> {
  const { data } = await api.patch<Produto>(`/produtos/${id}/pausar`)
  return data
}

export async function reativarProduto(id: number): Promise<Produto> {
  const { data } = await api.patch<Produto>(`/produtos/${id}/reativar`)
  return data
}

export async function associarTags(id: number, nomes: string[]): Promise<Produto> {
  const { data } = await api.post<Produto>(`/produtos/${id}/tags`, { nomes })
  return data
}