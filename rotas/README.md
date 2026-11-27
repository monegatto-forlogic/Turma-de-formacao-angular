# Rotas — Angular 20

Aulas e exercícios do módulo de Rotas do [Curso Angular](https://loiane.training/cursos/angular), portados do repositório original ([`curso-angular/rotas`](https://github.com/loiane/curso-angular), Angular 7 com `NgModule` e MaterializeCSS) para Angular 20.

Guardas de rota (`canActivate`, `canActivateChild`, `canDeactivate`, `canLoad`) e resolvers **não têm aula** neste módulo, como decidido no README da raiz: a sintaxe atual (guards funcionais, `ResolveFn`) está no mini-doc [`../docs/route-guards.md`](../docs/route-guards.md).

## Como rodar

```bash
npm install
npm start
```

Abre em `http://localhost:4200`, redirecionando para a primeira página.

## Estrutura

- `src/app/aulas/` — o exemplo de cada aula do curso original, modernizado. Cada aula tem um arquivo `<topico>.routes.ts` com as próprias rotas filhas.
- `src/app/exercicios/` — um exercício relacionado a cada aula, também com o seu `<topico>.routes.ts`.
- `src/app/paginas/` — uma página por tópico. Como este módulo ensina rotas, aula e exercício precisam de rotas filhas próprias e não cabem lado a lado: cada página mostra duas abas (**Aula** / **Exercício**) e um único `<router-outlet />`. As URLs ficam assim:
  - `/<topico>/aula/...` — componente da aula + rotas de `aulas/<topico>/<topico>.routes.ts`;
  - `/<topico>/exercicio/...` — componente do exercício + rotas de `exercicios/<topico>/<topico>.routes.ts`.
- `src/app/app.routes.ts` — junta tudo, exporta o menu lateral (`NAVEGACAO`) e termina com a rota curinga `**` do app (`paginas/pagina-nao-encontrada`).
- `src/app/app.config.ts` — `provideRouter(routes, withComponentInputBinding())`: o Router preenche `input()` dos componentes com parâmetros de rota e query params.

## Aulas

| Aula | Pasta | O que mudou para Angular 20 |
|---|---|---|
| Configurando rotas | `aulas/configurando-rotas` | `AppRoutingModule` + `RouterModule.forRoot(routes, { useHash: true })` → array `Routes` exportado e `provideRouter(routes)` (hash vira `withHashLocation()`). `RouterLink`/`RouterLinkActive`/`RouterOutlet` importados no componente standalone. Propriedade `title` da rota no lugar do serviço `Title`. `redirectTo` e `**` locais. |
| Parâmetros de rota | `aulas/parametros-rota` | `route.params.subscribe` + `Subscription` + `ngOnDestroy` → `id = input<string>()` via `withComponentInputBinding()`; alternativa `toSignal(route.paramMap...)` mostrada lado a lado. Redirecionamento para "não encontrado" num `effect()` com navegação relativa (`relativeTo`). |
| Query params e navegação programática | `aulas/query-params` | `route.queryParams.subscribe` → `pagina = input(1, { transform: numberAttribute })`. `router.navigate([], { relativeTo, queryParams, queryParamsHandling: 'merge' })` no lugar de `navigate(['/cursos'], { queryParams })`, preservando os demais parâmetros. |
| Rotas filhas | `aulas/rotas-filhas` | `AlunosRoutingModule` + `forChild()` → `children` num `*.routes.ts` (a sintaxe de `children` não mudou). Formulário com Reactive Forms tipado (`nonNullable`) no lugar de `[(ngModel)]`; aluno derivado do `:id` com `input()` + `computed()`. Resolver e guards do original ficam no mini-doc. |
| Lazy loading | `aulas/lazy-loading` | `loadChildren: 'app/x.module#XModule'` (string) → `loadChildren: () => import('./admin/admin.routes').then((m) => m.ADMIN_ROUTES)` (sem `NgModule`) e o novo `loadComponent`. Nota sobre `withPreloading(PreloadAllModules)` e sobre ver os chunks na aba Network do DevTools. |

Cada aula tem uma nota **"Adaptação Angular 20"** explicando o que mudou em relação ao curso original.

## Exercícios

Cada exercício replica o tópico da aula equivalente com um cenário diferente: rotas de uma loja (produtos, contato e 404 local), detalhe de produto por `produtos/:id`, filtro de produtos por `?categoria=`, funcionários por departamento como rota filha e uma tela de relatórios para converter em `loadComponent`. Todos são **incompletos de propósito** — compilam e navegam sem erros, mas com uma lacuna real (rotas faltando no array, um `input()` não declarado, um handler de navegação vazio, um `component:` que deveria ser lazy) que só funciona depois que você a completa, seguindo o enunciado exibido na própria tela. Enquanto uma rota do exercício não existe, a URL cai numa rota curinga (`**`) — a do app inteiro ou uma local — em vez de quebrar a navegação. A implementação de referência fica em `exercicios/<topico>/solucao/` (componentes e um `*.routes.ts` com o array completo; para testá-la, troque o array do exercício pelo da solução em `app.routes.ts`).
