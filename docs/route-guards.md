# Guardas de rota — sintaxe atual (Angular 20)

Mini-doc de referência para quem não vai acompanhar a aula completa sobre guardas de rota. O curso original (Angular 10) usa guards como **classes** implementando interfaces (`CanActivate`, `CanActivateChild`, `CanDeactivate`, `CanLoad`) e registradas em `providers`. Desde a v14.2, o Angular oferece **guards funcionais**, que hoje são a forma recomendada — mais simples, sem precisar de classe nem de `NgModule`/`providedIn`.

## Antes (guard como classe — curso original)

```typescript
@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (this.auth.estaLogado()) return true;
    this.router.navigate(['/login']);
    return false;
  }
}

// rotas
{ path: 'admin', component: AdminComponent, canActivate: [AuthGuard] }
```

## Agora (guard funcional)

```typescript
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.estaLogado()) return true;
  router.navigate(['/login']);
  return false;
};

// rotas (app.routes.ts)
export const routes: Routes = [
  { path: 'admin', component: AdminComponent, canActivate: [authGuard] },
];
```

Gerando com o CLI: `ng generate guard auth` (o schematic já gera a versão funcional por padrão).

## Outros guards funcionais disponíveis

```typescript
CanActivateFn        // decide se a rota pode ser ativada
CanActivateChildFn    // idem, para rotas filhas
CanDeactivateFn<T>    // decide se pode sair da rota atual (ex.: form com alterações não salvas)
CanMatchFn            // decide se a rota "casa" com a URL — útil para lazy loading condicional
ResolveFn<T>          // não é bem um guard, mas mesma ideia: função + inject() para pré-carregar dados
```

Exemplo de `CanDeactivateFn` (confirmação ao sair de um formulário sujo):

```typescript
export const formPendenteGuard: CanDeactivateFn<{ podeSair: () => boolean }> = (component) => {
  return component.podeSair() || confirm('Descartar alterações não salvas?');
};
```

## Registrando no app

```typescript
// app.config.ts
export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes)],
};
```

Sem `RouterModule.forRoot`, sem `NgModule` — só `provideRouter(routes)` nos `providers` da aplicação.
