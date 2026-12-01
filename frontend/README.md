# Front-end — Comanda Digital

Interface web para gestão do cardápio, das tags e das mesas do restaurante.

## Stack

- React 19 + TypeScript
- Vite 8
- Material UI (MUI)
- react-router-dom
- Axios

## Como rodar

Pré-requisitos: Java 21, Maven e Node.js com npm.

1. Backend (na raiz do repositório):

   ```bash
   mvn spring-boot:run
   ```

   A API sobe em `http://localhost:8080`.

2. Front-end (nesta pasta):

   ```bash
   npm install
   npm run dev
   ```

   A aplicação sobe em `http://localhost:5173`.

O Vite faz proxy de `/produtos`, `/tags` e `/api` para `http://localhost:8080`, então não é preciso configurar CORS.

## Comandos

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Type-check (`tsc -b`) e build de produção |
| `npm run lint` | Lint com oxlint |
| `npm run preview` | Serve o build de produção |

## Telas e rotas

| Rota | Tela |
| --- | --- |
| `/` | Dashboard com indicadores e atalhos |
| `/cardapio` | Cardápio com busca, filtros, pausar/reativar e associar tags |
| `/produtos/novo` | Cadastro de produto (nome e preço) |
| `/mesas` | Mesas com filtro todas/livres e cadastro de mesa |
| `/tags` | Lista de tags e cadastro de nova tag |
| `/sobre` | Sobre o projeto, tecnologias e integrantes |

## Estrutura

- `src/components/`: componentes reutilizáveis (cards, estados de carga/erro/vazio, diálogos).
- `src/hooks/`: `useProdutos`, `useMesas` e `useTags` (dados, loading, erro e ações).
- `src/services/`: cliente Axios e funções de acesso à API.
- `src/types/`: tipos de domínio consumidos pelo front.
- `src/pages/`: telas registradas em `src/routes/`.

Moeda exibida com `Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" })`.
