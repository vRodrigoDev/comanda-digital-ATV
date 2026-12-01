// Tipos de domínio consumidos pelo front

export interface Produto {
  id: number
  nome: string
  preco: number
  disponivel: boolean
  tags: string[]
}

export interface Tag {
  id: number
  nome: string
}

export interface Mesa {
  id: number
  numero: number
  ocupada: boolean
  // comandaAtual é opcional/nulo (relação circular no backend)
  comandaAtual?: unknown | null
}

// Formato de erro da API: { erro: "..." } ou texto puro
export interface ApiError {
  status: number
  message: string
}