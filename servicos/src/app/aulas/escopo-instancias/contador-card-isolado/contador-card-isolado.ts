import { Component, inject, input } from '@angular/core';
import { ContadorService } from '../contador-service';

// Com "providers", o injetor deste componente cria uma instância nova de
// ContadorService para cada card (e para os filhos dele). O inject() encontra
// essa instância antes de chegar ao root.
@Component({
  selector: 'app-contador-card-isolado',
  imports: [],
  templateUrl: './contador-card-isolado.html',
  styleUrl: './contador-card-isolado.css',
  providers: [ContadorService],
})
export class ContadorCardIsolado {
  titulo = input.required<string>();

  protected contador = inject(ContadorService);
}
