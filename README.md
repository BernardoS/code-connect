# CodeConnect Monorepo

Aplicação full-stack organizada em monorepo com **npm workspaces** + **solução .NET (`CodeConnect.slnx`)**:

- `apps/web` (`@code-connect/web`): Frontend em **React.js + Vite** (porta `5173`, com proxy `/api` para o backend)
- `apps/api` (`@code-connect/api`): Backend em **C# / ASP.NET Core (.NET 10)** (porta `5171`)
- `tests/CodeConnect.Api.Tests`: Testes unitários em **xUnit**
- `code-connect.code-workspace`: Workspace multi-root para editores compatíveis (VS Code / Cursor)

## Instalação

```bash
npm install
npm run restore
```

## Comandos do Monorepo (Workspace)

Execute a partir da raiz do projeto:

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Sobe frontend (Vite) e backend (.NET watch) juntos |
| `npm run dev:web` | Sobe apenas o frontend React + Vite |
| `npm run dev:api` | Sobe apenas o backend C# .NET |
| `npm run build` | Compila todos os workspaces (`@code-connect/api` e `@code-connect/web`) |
| `npm run test` | Executa os testes de todos os workspaces |
| `npm run lint` | Roda `oxlint` no frontend e `dotnet format --verify-no-changes` no backend |
| `npm run check` | Executa `lint`, `build` e `test` em sequência para todo o monorepo |
| `npm run clean` | Limpa artefatos de build (`dist/`, `bin/`, `obj/`) de todos os workspaces |
| `npm run restore` | Restaura pacotes NuGet via `CodeConnect.slnx` |
