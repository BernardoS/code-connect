# AGENTS.md

Orientações para agentes de codificação que atuam neste repositório (**CodeConnect**). Este documento registra a arquitetura base, os invariantes de integração e as convenções duráveis do projeto.

## Visão Geral e Arquitetura do Monorepo

O projeto é um monorepo híbrido que combina **npm workspaces** (`apps/*`) na raiz com uma **solução .NET** (`CodeConnect.slnx`):

- `apps/web` (`@code-connect/web`): Frontend SPA em **React 19 + Vite** (JavaScript/JSX com ES Modules, `"type": "module"`).
- `apps/api` (`@code-connect/api`): Backend **ASP.NET Core Minimal API (.NET 10)** em C#.
- `tests/CodeConnect.Api.Tests`: Projeto de testes unitários em **xUnit** (`net10.0`) vinculado a `CodeConnect.Api.csproj`.
- `code-connect.code-workspace`: Configuração de workspace multi-root (`dotnet.defaultSolution: CodeConnect.slnx`).

### Contratos e Invariantes de Integração

Estes acoplamentos sustentam o funcionamento conjunto entre frontend e backend e devem permanecer sincronizados em qualquer alteração de infraestrutura local:

- **Portas padrão**: frontend em `http://localhost:5173` (`apps/web/vite.config.js`) e backend em `http://localhost:5171` (`apps/api/Properties/launchSettings.json`, perfil `http`).
- **Prefixo de rotas**: todos os endpoints da API ficam agrupados sob `/api` (`app.MapGroup("/api")` em `apps/api/Program.cs`).
- **Proxy de desenvolvimento**: o Vite encaminha `/api` para `http://localhost:5171`. No frontend (`apps/web/src`), todas as chamadas HTTP devem usar caminhos relativos `/api/...` — não fixar URL absoluta do backend no código cliente.
- **CORS**: `apps/api/Program.cs` define a política `"WebClient"` liberando `http://localhost:5173` e `http://127.0.0.1:5173`. Ao alterar portas ou origens, atualize `launchSettings.json`, `Program.cs` e `vite.config.js` juntos.
- **Serialização JSON**: a API utiliza o padrão camelCase do ASP.NET Core Minimal API, consumido diretamente pelo frontend (ex.: `post.id`, `post.title`, `post.likes`).

## Comandos do Projeto

Execute sempre a partir da raiz do monorepo, usando os scripts do `package.json` raiz:

| Objetivo | Comando | Observações |
| --- | --- | --- |
| Instalar dependências Node | `npm install` | Instala dependências da raiz e dos workspaces |
| Restaurar pacotes .NET | `npm run restore` | Executa `dotnet restore CodeConnect.slnx` |
| Subir API + Web juntos | `npm run dev` | Usa `concurrently` (`dev:api` + `dev:web`) |
| Subir apenas API / Web | `npm run dev:api` / `npm run dev:web` | API usa `dotnet watch` com perfil `http` |
| Verificação completa | `npm run check` | Executa `lint`, `build` e `test` em sequência |
| Lint de todo o monorepo | `npm run lint` | `oxlint` no Web + `dotnet format --verify-no-changes` na API |
| Formatar código C# | `npm run format:api` | Aplica `dotnet format CodeConnect.Api.csproj` |
| Build completo | `npm run build` | `build:api` (`dotnet build`) e `build:web` (`vite build`) |
| Executar testes | `npm run test` | Roda `test` em todos os workspaces que definem o script |
| Limpar artefatos | `npm run clean` | Remove `dist/`, `bin/` e `obj/` |

> **Nota sobre testes e estilização no frontend**: até o momento, `@code-connect/web` possui apenas `lint` e `build` em `apps/web/package.json` (sem Tailwind CSS nem runner de testes instalados). Antes de assumir suporte ativo, verifique `apps/web/package.json`; ao configurar a suíte de testes no frontend, exponha o script `"test"` para integrá-la ao `npm run test` e ao `npm run check` da raiz.

## Convenções por Camada

### Backend (`apps/api`)

- **Target e compilação**: `.NET 10` (`net10.0`), com `<Nullable>enable</Nullable>` e `<ImplicitUsings>enable</ImplicitUsings>` em `CodeConnect.Api.csproj`. Respeite a segurança contra nulos em todo código novo.
- **Estilo arquitetural e princípios REST**: Minimal APIs organizadas em `Program.cs` com tipos de domínio/armazenamento em pastas por recurso (ex.: `apps/api/Posts/`). OpenAPI é mapeado apenas em ambiente `Development`. Todo endpoint novo ou refatorado deve ser estritamente aderente aos **princípios REST**:
  - **URIs baseadas em recursos**: use substantivos no plural e hierarquia clara (ex.: `/api/posts`, `/api/posts/{id}`), evitando verbos nas rotas.
  - **Semântica HTTP correta**: `GET` apenas para leitura segura e idempotente; `POST` para criação de recursos (ou sub-recursos); `PUT` para substituição completa e idempotente; `PATCH` para atualização parcial; `DELETE` para remoção idempotente.
  - **Status codes fiéis**: `200 OK` (leitura/atualização com corpo), `201 Created` com header `Location` na criação, `204 No Content` quando não houver corpo (ex.: `DELETE`), `400 Bad Request` / `422 Unprocessable Entity` para erros de validação, `404 Not Found` para recurso inexistente e `409 Conflict` para conflitos de estado/unicidade.
  - **Statelessness e representações**: requisições autocontidas (sem estado de sessão no servidor), payloads JSON consistentes em camelCase e respostas de erro padronizadas.
- **Estado atual de persistência**: `PostStore` é registrado como `Singleton` em memória usando `ConcurrentDictionary` para segurança concorrente. Ao adicionar operações de escrita em memória, preserve thread-safety (`TryUpdate` / operações atômicas). Não presuma banco de dados ou EF Core sem que existam no projeto.
- **Formatação estrita**: `npm run lint` falha se houver divergência de estilo no C# (`dotnet format --verify-no-changes`). Sempre valide ou rode `npm run format:api` após editar arquivos `.cs`.

### Frontend (`apps/web`)

- **Stack**: React 19 em JavaScript/JSX (ES Modules). Não introduza arquivos `.ts`/`.tsx` sem configurar TypeScript explicitamente no build do Vite.
- **Arquitetura de componentes (Atomic Design)**: organize os componentes de interface em `apps/web/src/components/` seguindo a hierarquia **Atomic Design**:
  - `atoms/`: elementos indivisíveis e reutilizáveis de UI (ex.: botões, inputs, badges, tags, rótulos).
  - `molecules/`: composições pequenas de átomos com responsabilidade única (ex.: campo com label, badge de status).
  - `organisms/`: blocos completos e autônomos de interface (ex.: cabeçalho, formulário de publicação, card/lista de feed).
  - `templates/` e `pages/` quando houver composição de layouts ou múltiplas páginas.
- **Estilização (Tailwind CSS)**: adote **Tailwind CSS** (classes utilitárias) como padrão de estilização dos componentes, evitando criar arquivos CSS separados por componente (mantenha CSS global apenas para importação/tokens base do Tailwind).
- **Testes obrigatórios de componentes**: todo componente criado ou alterado deve possuir teste automatizado cobrindo seu **uso essencial** (renderização esperada, interações principais e estados relevantes como carregamento, erro ou desabilitado).
- **Linter**: `oxlint` configurado em `apps/web/.oxlintrc.json` com plugins `react` e `oxc`, exigindo `react/rules-of-hooks` (`error`) e `react/only-export-components` (`warn`).
- **Resiliência de UI**: mantenha tratamento explícito de estados de carregamento, erro e cancelamento de efeitos assíncronos (cleanup em `useEffect`) ao consultar a API.

### Testes (`tests/CodeConnect.Api.Tests`)

- **Framework**: `xUnit` (`net10.0`), com `ImplicitUsings` e `Nullable` habilitados.
- **Escopo**: novos comportamentos de regras de negócio ou stores na API devem vir acompanhados de testes unitários em `tests/CodeConnect.Api.Tests`.

## Convenções de Git (Conventional Commits)

Todos os commits no monorepo — tanto para alterações no frontend quanto no backend — devem seguir **Conventional Commits**:

- **Formato**: `<tipo>(<escopo opcional>): <descrição curta no imperativo>` (ex.: `feat(web): add post card molecule`, `fix(api): return 404 when post is missing`, `test(web): cover submit button essential behavior`).
- **Tipos principais**: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- **Escopos sugeridos**: `web`, `api`, `tests`, `deps`, `repo` (ou omitir quando transversal ao monorepo).
- **Breaking changes**: sinalize com `!` após o tipo/escopo (ex.: `feat(api)!: change posts response shape`) e descreva no rodapé `BREAKING CHANGE:`.

## Regras Operacionais para Agentes

1. **Verifique antes de encerrar**: após modificações de código, execute `npm run check` (ou ao menos `npm run lint`, `npm run build` e `npm run test` correspondentes ao escopo alterado) e confirme que todos passaram.
2. **Não edite nem comite artefatos gerados**: respeite o `.gitignore` (`node_modules/`, `dist/`, `.vite/`, `bin/`, `obj/`, `TestResults/`).
3. **Mantenha a orquestração consistente**: ao adicionar um novo projeto `.NET`, registre-o em `CodeConnect.slnx`; ao adicionar um novo app Node em `apps/`, exponha scripts compatíveis (`build`, `lint`, `test`, `clean`) para que os comandos `--workspaces --if-present` da raiz continuem funcionando.
4. **Idioma**: documentação do projeto e textos voltados ao usuário final na interface web seguem português (`pt-BR`); identificadores de código e contratos da API seguem o padrão já adotado no respectivo módulo.
