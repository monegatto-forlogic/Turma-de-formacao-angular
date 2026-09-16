# Angular CLI — comandos e sintaxe atual (Angular 20)

Mini-doc de referência rápida do Angular CLI, para quem não vai acompanhar as aulas completas sobre o tema. O curso original (Angular 10) usa o CLI baseado em Webpack com `NgModule`; desde então o CLI passou a gerar **standalone por padrão** e trocou o builder para **esbuild/Vite** (`ng build`/`ng serve` muito mais rápidos).

## Instalação e criação de projeto

```bash
# instalar o CLI globalmente (opcional — dá pra usar via npx sem instalar)
npm install -g @angular/cli

# criar um novo projeto
ng new nome-do-projeto

# opções mais usadas no ng new
ng new nome-do-projeto \
  --style=css \        # css | scss | sass | less
  --routing=false \    # gera (ou não) o arquivo de rotas
  --skip-tests \        # não gera .spec.ts para os arquivos iniciais
  --ssr=false           # desativa server-side rendering (vem habilitado por padrão)
```

Desde a v17+, todo projeto novo já vem **standalone** (sem `NgModule`), com `main.ts` chamando `bootstrapApplication(AppComponent, appConfig)` e um `app.config.ts` centralizando os `providers`.

## Gerando artefatos (`ng generate` / `ng g`)

```bash
ng generate component caminho/nome     # ng g c caminho/nome
ng generate service caminho/nome       # ng g s caminho/nome
ng generate pipe caminho/nome          # ng g p caminho/nome
ng generate directive caminho/nome     # ng g d caminho/nome
ng generate interface caminho/nome
ng generate guard caminho/nome         # gera um guard funcional (CanActivateFn etc.)
```

Flags úteis:

```bash
ng g c meu-componente --dry-run   # simula sem criar arquivos
ng g c meu-componente --inline-style --inline-template  # sem .css/.html separados
ng g c meu-componente --flat      # não cria uma subpasta para o componente
```

Todo `ng generate component` já sai **standalone** por padrão (sem precisar declarar em `NgModule` nem passar `--standalone`, que existia como flag em versões de transição e hoje é o comportamento padrão).

## Servindo e buildando

```bash
ng serve              # ng s — dev server com live reload (padrão: http://localhost:4200)
ng serve --port 4300
ng serve --open        # ng s -o — abre o navegador automaticamente

ng build               # build de produção em dist/
ng build --configuration=development
```

## Testes e lint

```bash
ng test        # roda os testes unitários (Karma/Jasmine ou Vitest/Web Test Runner, conforme o schematic escolhido)
ng lint         # não vem mais por padrão nos projetos novos — usar ESLint via `ng add @angular-eslint/schematics`
```

## Bibliotecas e atualização

```bash
ng add <pacote>          # instala e configura uma lib com schematic (ex.: ng add @angular/material)
ng update                # lista atualizações disponíveis para os pacotes do Angular
ng update @angular/core @angular/cli   # atualiza o Angular em si
```

## Estrutura de um projeto gerado hoje

```
meu-projeto/
├── src/
│   ├── app/
│   │   ├── app.component.ts        # standalone, com "imports: [...]" no lugar de NgModule
│   │   ├── app.config.ts           # providers globais (roteador, http client, zone, etc.)
│   │   └── app.routes.ts           # rotas, se --routing não for false
│   ├── main.ts                     # bootstrapApplication(AppComponent, appConfig)
│   └── index.html
├── angular.json                    # usa o "application" builder (esbuild) por padrão
└── package.json
```
