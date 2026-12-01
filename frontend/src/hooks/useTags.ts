import { useCallback, useEffect, useState } from 'react'
import * as tagService from '../services/tagService'
import { extrairErro } from '../services/api'
import type { Tag } from '../types'

// Hook de tags: dados, estados e ações
export function useTags() {
  const [data, setData] = useState<Tag[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const reload = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const tags = await tagService.listarTags()
      setData(tags)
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
        const tags = await tagService.listarTags()
        if (ativo) setData(tags)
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
    async (nome: string) => {
      const nova = await tagService.criarTag(nome)
      await reload()
      return nova
    },
    [reload],
  )

  return { data, loading, error, reload, criar }
}