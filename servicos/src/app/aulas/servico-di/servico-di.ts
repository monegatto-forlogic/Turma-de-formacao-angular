import { Component, inject } from '@angular/core';
import { CursosService } from './cursos-service';

@Component({
  selector: 'app-servico-di',
  imports: [],
  templateUrl: './servico-di.html',
  styleUrl: './servico-di.css',
})
export class ServicoDi {
  // Antes: constructor(private cursosService: CursosService) { }
  // Ou, pior, criando a instância "na mão" (comentado no curso original):
  //   this.cursosService = new CursosService();
  // Com new, o componente fica acoplado à implementação, cada componente cria a
  // sua própria cópia dos dados e as dependências do serviço (o LogService)
  // teriam que ser montadas manualmente. Com inject(), quem cria e entrega a
  // instância é o injetor do Angular.
  private cursosService = inject(CursosService);

  cursos = this.cursosService.getCursos();
}
