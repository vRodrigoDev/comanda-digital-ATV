# ComandaDigital — Modelagem de Domínio, Arquitetura e API REST

Sistema de gestão de mesas, comandas e cardápio digital. O projeto contempla a modelagem rica do domínio com JPA/Hibernate, o diagrama de classes UML, a definição arquitetural e o desenvolvimento colaborativo das camadas de persistência, serviço e API REST.

## Arquitetura Escolhida: Arquitetura em Camadas (Layered Architecture)

Foi adotada a **Arquitetura em Camadas** tradicional do Spring Boot:
1. **Camada de Domínio (`domain`)**: Entidades JPA, enums, regras de negócio intrínsecas e validações de estado.
2. **Camada de Persistência (`repository`)**: Interfaces Spring Data JPA.
3. **Camada de Serviço (`service`)**: Orquestração de casos de uso, regras de negócio e transações.
4. **Camada de Apresentação/API (`controller`)**: Endpoints REST e DTOs.

### Justificativa da Escolha
- **Necessidades do Negócio:** Exige consistência transacional forte (cálculo automático de totais, bloqueio de edição em comandas fechadas e controle de ocupação de mesas), atendida pelo modelo de domínio rico com JPA.
- **Complexidade do Sistema:** Sistema de porte enxuto, onde arquiteturas distribuídas ou muito cerimoniosas (Hexagonal/Clean) adicionariam complexidade desnecessária.
- **Características da Equipe:** Desenvolvimento colaborativo em equipe de 3 integrantes, priorizando produtividade, padronização e facilidade de integração via Git/GitHub.

## Organização do Código

### Camadas do Sistema

- **domain**: Entidades JPA com anotações `@Entity`, `@Table`, relacionamentos (@OneToOne, @ManyToMany, @OneToIds) e regras de negócio intrínsecas (validações de estado, cálculos automáticos).
- **repository**: Interfaces Spring Data JPA que estendem `JpaRepository`, responsável pela persistência em banco de dados H2.
- **service**: Orquestração de casos de uso, transações `@Transactional` e regras de negócio complexas. Serviços: `ProdutoService`, `MesaService`, `TagService`.
- **controller**: Endpoints REST `@RestController` com `@RequestMapping`, recebimento de DTOs via `@RequestBody` e validação Bean Validation `@Valid`.
- **dto**: Registros de transferência de dados usados nos controllers. Pacotes: `ProdutoRequest`, `ProdutoResponse`, `TagRequest`, `TagResponse`, `AssociarTagsRequest`, `CriarMesaRequest`, `MesaResponse`.
- **exception**: Exceções personalizadas para tratamento de erros padronizado: `ResourceNotFoundException` (404), `ConflitoException` (409), `IllegalArgumentException` (400), `IllegalStateException` (409). Controlador `ApiExceptionHandler` como `@RestControllerAdvice`.

### Integração entre Camadas

A camada **service** não pode importar nada da camada **controller**. As exceções são lançadas nas camadas service/repository e capturadas pelo `ApiExceptionHandler`.

## Divisão de Funcionalidades (Fluxo Git / Branches)

- **Vitor Rodrigo de Assis Cavalcanti Buarque** (`vRodrigoDev`): Modelagem de domínio, arquitetura base, diagrama UML, revisão de código e integração (`main`).
- **Abraão** (`abraao488`): Módulo de Catálogo e Tags (`repository`, `service` e `controller`) — branch `feature/catalogo-produtos`.
- **André Luiz Coelho** (`amdre2`): Módulo de Controle de Mesas (`repository`, `service` e `controller`) — branch `feature/controle-mesas`.

## Diagrama de Classes UML

![Diagrama de Classes UML](./diagrama-classes.png)

## Endpoints da API

| Método | Caminho | Corpo da Requisição | Resposta |
|--------|---------|---------------------|----------|
| POST | `/produtos` | `{"nome": "string", "preco": 9.99}` | `ProdutoResponse` |
| GET | `/produtos` | `?incluirPausados=true/false` | `List<ProdutoResponse>` |
| PATCH | `/produtos/{id}/pausar` | - | `ProdutoResponse` |
| PATCH | `/produtos/{id}/reativar` | - | `ProdutoResponse` |
| POST | `/produtos/{id}/tags` | `{"nomes": ["tag1", "tag2"]}` | `ProdutoResponse` |
| POST | `/api/mesas` | `{"numero": 5}` | `MesaResponse` |
| GET | `/api/mesas` | - | `List<MesaResponse>` |
| GET | `/api/mesas/livres` | - | `List<MesaResponse>` |
| GET | `/api/mesas/{numero}` | - | `MesaResponse` |
| POST | `/tags` | `{"nome": "string"}` | `TagResponse` |
| GET | `/tags` | - | `List<TagResponse>` |

## Instruções para Execução

1. Clonar o repositório: `git clone https://github.com/vRodrigoDev/comanda-digital-ATV.git`
2. Abrir em uma IDE Java (IntelliJ, Eclipse ou VS Code) com suporte a Maven e Java 21.
3. Executar a classe `ComandadigitalApplication.java` para validar o carregamento das entidades JPA no banco H2 em memória.
4. Para acessar o console H2: abra navegador em `http://localhost:8080/h2-console` com JDBC URL `jdbc:h2:mem:testdb`, usuário `sa` e senha em branco.
5. Para rodar a aplicação: `mvn spring-boot:run`

## Integrantes do Grupo

- Vitor Rodrigo de Assis Cavalcanti Buarque (`vRodrigoDev`)
- Abraão (`abraao488`)
- André Luiz Coelho (`amdre2`)

- **Vitor Rodrigo de Assis Cavalcanti Buarque** (`vRodrigoDev`): Modelagem de domínio, arquitetura base, diagrama UML, revisão de código e integração (`main`).
- **Abraão** (`abraao488`): Módulo de Catálogo e Tags (`repository`, `service` e `controller`) — branch `feature/catalogo-produtos`.
- **André Luiz Coelho** (`amdre2`): Módulo de Controle de Mesas (`repository`, `service` e `controller`) — branch `feature/controle-mesas`.

## Diagrama de Classes UML

![Diagrama de Classes UML](./diagrama-classes.png)

## Instruções para Execução

1. Clonar o repositório: `git clone https://github.com/vRodrigoDev/comanda-digital-ATV.git`
2. Abrir em uma IDE Java (IntelliJ, Eclipse ou VS Code) com suporte a Maven e Java 17+.
3. Executar a classe `ComandadigitalApplication.java` para validar o carregamento das entidades JPA no banco H2 e os testes de regras de negócio no console.

## Integrantes do Grupo

- Vitor Rodrigo de Assis Cavalcanti Buarque (`vRodrigoDev`)
- Abraão (`abraao488`)
- André Luiz Coelho (`amdre2`)
