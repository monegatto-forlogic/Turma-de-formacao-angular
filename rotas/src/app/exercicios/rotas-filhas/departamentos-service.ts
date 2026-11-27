import { Injectable } from '@angular/core';

export interface Departamento {
  id: number;
  nome: string;
  funcionarios: string[];
}

@Injectable({
  providedIn: 'root',
})
export class DepartamentosService {
  private readonly departamentos: Departamento[] = [
    { id: 1, nome: 'Financeiro', funcionarios: ['Ana Souza', 'Bruno Lima'] },
    { id: 2, nome: 'Tecnologia', funcionarios: ['Carla Dias', 'Diego Alves', 'Elisa Rocha'] },
    { id: 3, nome: 'Recursos Humanos', funcionarios: ['Fábio Nunes'] },
  ];

  getDepartamentos(): Departamento[] {
    return this.departamentos;
  }

  getDepartamento(id: number): Departamento | undefined {
    return this.departamentos.find((departamento) => departamento.id === id);
  }
}
