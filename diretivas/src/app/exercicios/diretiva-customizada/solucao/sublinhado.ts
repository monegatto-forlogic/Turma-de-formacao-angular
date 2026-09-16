import { Directive } from '@angular/core';

@Directive({
  selector: '[appSublinhadoSolucao]',
  host: {
    '(mouseenter)': 'ativar()',
    '(mouseleave)': 'desativar()',
    '[style.textDecoration]': "ativo ? 'underline' : 'none'",
    '[style.cursor]': "'pointer'",
  },
})
export class SublinhadoSolucao {
  ativo = false;

  ativar() {
    this.ativo = true;
  }

  desativar() {
    this.ativo = false;
  }
}
