# Turma de Formação Angular

Material da turma de formação em Angular, baseado no [Curso Angular gratuito da Loiane](https://loiane.training/cursos/angular) e no repositório original [loiane/curso-angular](https://github.com/loiane/curso-angular) (Angular 10).

O objetivo aqui não é substituir o curso, e sim **adaptar as aulas e exercícios para a versão atual do Angular (20)**, já que o repositório original usa `NgModule`, diretivas estruturais com `*ngIf`/`*ngFor`/`*ngSwitch`, injeção de dependência por construtor e formulários não tipados — tudo isso mudou (ou ganhou alternativas melhores) desde então.

## Conteúdos e adaptações

Seguimos a trilha do curso original com os seguintes ajustes:

- **Angular CLI**: não teremos aulas dedicadas ao tema — em vez disso, um mini-doc com os principais comandos e sintaxe atual: [docs/angular-cli.md](docs/angular-cli.md).
- **Template-driven Forms**: fora de escopo. Trabalhamos apenas Reactive Forms.
- **Guardas de rota**: não teremos a aula completa — um mini-doc com a sintaxe atual (guards funcionais): [docs/route-guards.md](docs/route-guards.md).
- Demais conteúdos seguem as aulas do curso original até o conteúdo de HTTP.

## Módulos

Cada módulo abaixo é um workspace Angular 20 independente (standalone, sem `NgModule`), com sua própria instalação de dependências. Dentro de cada um:

- `src/app/aulas/<tópico>` — o exemplo do curso original, modernizado para Angular 20.
- `src/app/exercicios/<tópico>` — um exercício relacionado ao mesmo tópico.

| Módulo | Pasta | Baseado em |
|---|---|---|
| Diretivas | [`diretivas/`](diretivas) | `curso-angular/diretivas` |
| Pipes (filtros) | [`pipes/`](pipes) | `curso-angular/pipes` |
| Reactive Forms | [`reactive-forms/`](reactive-forms) | `curso-angular/forms` (parte reativa) |
| Serviços e injeção de dependência | [`servicos/`](servicos) | `curso-angular/servicos` |
| Rotas | [`rotas/`](rotas) | `curso-angular/rotas` (sem guardas — ver mini-doc) |
| Requisições HTTP | [`requests-http/`](requests-http) | `curso-angular/requests-http` |

Para rodar qualquer módulo:

```bash
cd <pasta-do-modulo>
npm install
npm start
```

O módulo `requests-http` também precisa do backend fake rodando em outro terminal (`npm run api`) — detalhes no [README do módulo](requests-http/README.md).

## Mini-docs

- [Angular CLI: comandos e sintaxe atual](docs/angular-cli.md)
- [Guardas de rota: sintaxe atual (functional guards)](docs/route-guards.md)
