import { useCallback, useEffect, useState } from 'react'
import * as produtoService from '../services/produtoService'
import { extrairErro } from '../services/api'
import type { Produto } from '../types'

// Hook de produtos: dados, estados e ações
export function useProdutos() {
  const [data, setData] = useState<Produto[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const reload = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const produtos = await produtoService.listarProdutos()
      setData(produtos)
    } catch (err) {
      setError(extrairErro(err).message)
    } finally {
      setLoading(false)
    }
  }, [])

  // Carga inicial (sem setState síncrono no effect)
  useEffect(() => {
    let ativo = true
    void (async () => {
      try {
        const produtos = await produtoService.listarProdutos()
        if (ativo) setData(produtos)
      } catch (err) {
        if (ativo) setError(extrairErro(err).message)
      } finally {
        if (ativo) setLoading(false)
      }
    })()
    return () => {
      ativo = false
    }
  }, [])

  const criar = useCallback(
    async (nome: string, preco: number) => {
      const novo = await produtoService.criarProduto(nome, preco)
      await reload()
      return novo
    },
    [reload],
  )

  const pausar = useCallback(
    async (id: number) => {
      await produtoService.pausarProduto(id)
      await reload()
    },
    [reload],
  )

  const reativar = useCallback(
    async (id: number) => {
      await produtoService.reativarProduto(id)
      await reload()
    },
    [reload],
  )

  const associarTags = useCallback(
    async (id: number, nomes: string[]) => {
      await produtoService.associarTags(id, nomes)
      await reload()
    },
    [reload],
  )

  return { data, loading, error, reload, criar, pausar, reativar, associarTags }
}