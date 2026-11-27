import { Component, computed, inject, input } from '@angular/core';
import { DepartamentosService } from '../departamentos-service';

@Component({
  selector: 'app-ex-funcionarios-departamento',
  templateUrl: './funcionarios-departamento.html',
  styleUrl: './funcionarios-departamento.css',
})
export class FuncionariosDepartamento {
  private readonly departamentosService = inject(DepartamentosService);

  // ":id" da rota filha (withComponentInputBinding()).
  readonly id = input<string>();

  protected readonly departamento = computed(() =>
    this.departamentosService.getDepartamento(Number(this.id())),
  );
}
