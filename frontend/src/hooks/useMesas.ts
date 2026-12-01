import { useCallback, useEffect, useState } from 'react'
import * as mesaService from '../services/mesaService'
import { extrairErro } from '../services/api'
import type { Mesa } from '../types'

// Hook de mesas: dados, estados e ações
export function useMesas() {
  const [data, setData] = useState<Mesa[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const reload = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const mesas = await mesaService.listarMesas()
      setData(mesas)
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
        const mesas = await mesaService.listarMesas()
        if (ativo) setData(mesas)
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
    async (numero: number) => {
      const nova = await mesaService.criarMesa(numero)
      await reload()
      return nova
    },
    [reload],
  )

  return { data, loading, error, reload, criar }
}