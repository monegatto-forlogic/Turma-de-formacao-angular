# Requisições HTTP — Angular 20

Aulas e exercícios do módulo de Requisições HTTP do [Curso Angular](https://loiane.training/cursos/angular), portados do repositório original ([`curso-angular/requests-http`](https://github.com/loiane/curso-angular), Angular 10) para Angular 20.

## Como rodar

São **dois terminais**: um para o backend fake e outro para o Angular.

```bash
npm install

# terminal 1 — backend fake (json-server) em http://localhost:3000
npm run api

# terminal 2 — Angular em http://localhost:4200
npm start
```

Abre em `http://localhost:4200`, redirecionando para a primeira página. A página "Desinscrição de Observables" e a aula de "Busca reativa" (que usa a API pública do cdnjs) funcionam sem o backend; as demais mostram uma mensagem de erro amigável se ele não estiver rodando.

## Backend fake

O curso original usava dois servidores: o json-server via linha de comando (porta 8000) e um Express com `connect-multiparty` para upload/download. Aqui eles viraram um único script, `server/server.js`, que usa o [json-server 0.17](https://github.com/typicode/json-server/tree/v0.17.4) como módulo:

- **API REST** gerada a partir de `server/db.json`: `GET/POST /cursos`, `GET/PUT/DELETE /cursos/:id`, o mesmo para `/alunos`, e filtros como `GET /cursos?nome_like=angular`.
- **`POST /upload`** — recebe o `multipart/form-data`, só conta os bytes (nada é gravado em disco) e responde `{ "recebidos": <bytes> }`. Lê o corpo devagar de propósito para a barra de progresso avançar de forma visível em localhost.
- **`GET /download/relatorio.csv`** e **`GET /download/relatorio.txt`** — relatórios gerados na hora a partir dos dados do banco, com `Content-Disposition: attachment`.

**Dados**: `server/db.seed.json` é o banco inicial versionado no git. Ao subir, se `server/db.json` não existir, o script copia o seed para ele. Os POST/PUT/DELETE das aulas e exercícios alteram só o `db.json`, que está no `.gitignore`. Para voltar aos dados iniciais: `npm run api:reset` (recria o `db.json` a partir do seed e sobe o servidor).

**Proxy**: o Angular nunca chama `localhost:3000` diretamente. Os serviços usam URLs relativas `/api/...`, e o dev server encaminha para o backend fake conforme `proxy.conf.json` (configurado em `angular.json` → `serve.options.proxyConfig`), removendo o prefixo `/api`. Isso substitui o `environment.API` do curso original e evita CORS.

## Estrutura

- `server/` — backend fake (`server.js`, `db.seed.json`).
- `src/app/shared/` — infraestrutura reaproveitada: `CursosApi`, `UploadArquivos`, `CrudService<T>` (classe base genérica), os operadores RxJS `filtrarResposta`/`progressoUpload`, o serviço `Alertas` + componente `<app-alerta />` e os modelos `Curso`/`Aluno`.
- `src/app/aulas/` — o exemplo de cada aula do curso original, modernizado.
- `src/app/exercicios/` — um exercício relacionado a cada aula.
- `src/app/paginas/` — uma página por tópico, combinando a aula e o exercício correspondente. É o que o Angular Router (`app.routes.ts`) exibe em cada rota, navegável pelo menu lateral.

## Aulas

| Aula | Pasta | Destaque da adaptação para Angular 20 |
|---|---|---|
| GET e tratamento de erros | `aulas/http-get` | `HttpClientModule` → `provideHttpClient()`; `environment.API` → proxy `/api`; `*ngIf="(cursos$ \| async) as cursos; else loading"` → `@if (...; as cursos) {} @else if (erro()) {} @else {}`; modal de erro do ngx-bootstrap → serviço `Alertas`. |
| POST, PUT e DELETE | `aulas/http-crud` | Lista + formulário tipado na mesma página (no original: rotas `novo`/`editar/:id` + `Resolve` em classe); `salvar()` decide entre POST e PUT pelo `id`; `confirm()` nativo no lugar do modal de confirmação; `subscribe({ next, error })` + `takeUntilDestroyed`. |
| Serviço CRUD genérico | `aulas/crud-generico` | `CrudService<T extends { id?: number }>` abstrato com `inject(HttpClient)`: a subclasse só chama `super('/api/cursos')`. |
| Desinscrição de Observables | `aulas/unsubscribe` | As 5 técnicas do POC original (sem unsubscribe, `unsubscribe()`, `async`, `takeUntil`, `take(1)`) + as novas `takeUntilDestroyed()` e `toSignal()`. |
| Upload com progresso e download | `aulas/upload-download` | Operadores customizados tipados (`filtrarResposta`, `progressoUpload`); progresso em `signal`; `responseType: 'blob'` sem o hack `as 'json'`; ramo `msSaveOrOpenBlob` (IE) removido. |
| Busca reativa | `aulas/busca-reativa` | Mesmo pipeline (`debounceTime`, `distinctUntilChanged`, `switchMap`) sobre um `FormControl` tipado; resultado via `toSignal()` e total via `computed()`, sem `any`. |

Cada aula tem uma nota **"Adaptação Angular 20"** explicando o que mudou em relação ao curso original. Os modais do ngx-bootstrap (`AlertModalService`, `ConfirmModalComponent`) foram substituídos por um serviço `Alertas` (um `signal` com o alerta atual; alertas de sucesso somem sozinhos) exibido pelo componente `<app-alerta />`, e pelo `confirm()` nativo para confirmar exclusões. O Bootstrap CSS também saiu: o estilo mínimo (tabela, botões, barra de progresso) está em `src/styles.css`.

> **Por que não `withFetch()`?** `provideHttpClient(withFetch())` usa a Fetch API no lugar do `XMLHttpRequest`, mas a Fetch API não emite eventos de progresso de **upload**, dos quais a aula de upload depende. Por isso o `app.config.ts` usa `provideHttpClient()` sem opções.

## Exercícios

Cada exercício replica o tópico da aula equivalente com um cenário diferente, quase sempre com a coleção `alunos` do backend fake: listar alunos com tratamento de erro, remover alunos (DELETE), criar um `AlunosCrud` a partir do `CrudService`, consertar um relógio com `interval` que continua rodando depois de destruído, fazer a barra de progresso do upload sair do 0% e baixar um relatório TXT, e evitar requisições desnecessárias em uma busca de cursos (com um contador de requisições na tela). Todos são **incompletos de propósito** — compilam e renderizam sem erros (inclusive com o backend parado), mas com uma lacuna real que só funciona depois que você a completa, seguindo o enunciado exibido na própria tela. A implementação de referência fica em `exercicios/<topico>/solucao/`.
