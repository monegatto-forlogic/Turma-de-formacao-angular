import { Directive } from '@angular/core';

// TODO: implemente uma diretiva de atributo que sublinha o texto ao passar o mouse.
//
// Dicas:
// - selector: '[appSublinhado]'
// - guarde um estado "ativo" (boolean), iniciando em false
// - no objeto "host" do @Directive, registre:
//   - '(mouseenter)' chamando um método que define ativo = true
//   - '(mouseleave)' chamando um método que define ativo = false
//   - '[style.textDecoration]' com uma expressão que retorna 'underline' quando ativo, 'none' caso contrário
//
// Solução de referência em solucao/sublinhado.ts.
@Directive({
  selector: '[appSublinhado]',
})
export class Sublinhado {}
