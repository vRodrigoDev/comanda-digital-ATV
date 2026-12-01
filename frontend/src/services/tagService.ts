import { api } from './api'
import type { Tag } from '../types'

// Tags
export async function listarTags(): Promise<Tag[]> {
  const { data } = await api.get<Tag[]>('/tags')
  return data
}

export async function criarTag(nome: string): Promise<Tag> {
  const { data } = await api.post<Tag>('/tags', { nome })
  return data
}