import { Component, input } from '@angular/core';

@Component({
  selector: 'app-poc-base',
  templateUrl: './poc-base.html',
  styleUrl: './poc-base.css',
})
export class PocBase {
  nome = input.required<string>();
  valor = input<string | null>(null);
  cor = input('#555');
}
