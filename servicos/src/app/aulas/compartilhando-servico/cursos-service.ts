import { Injectable, computed, inject, signal } from '@angular/core';
import { LogService } from '../../shared/services/log-service';

@Injectable({
  providedIn: 'root',
})
export class CursosService {
  private logService = inject(LogService);

  private readonly cursosIniciais = ['Angular', 'Java', 'Phonegap'];

  // Estado privado e gravável: só o próprio serviço altera.
  private readonly listaCursos = signal<string[]>([...this.cursosIniciais]);

  // Estado público e somente leitura: os componentes leem, mas não dão set().
  readonly cursos = this.listaCursos.asReadonly();

  readonly totalCriados = computed(
    () => this.listaCursos().length - this.cursosIniciais.length,
  );

  // Substitui o EventEmitter "emitirCursoCriado" do curso original: em vez de
  // avisar "um curso foi criado", o serviço expõe o estado derivado.
  readonly ultimoCursoCriado = computed(() =>
    this.totalCriados() > 0 ? (this.listaCursos().at(-1) ?? null) : null,
  );

  addCurso(curso: string) {
    const nome = curso.trim();
    if (!nome) {
      return;
    }
    this.logService.consoleLog(`Criando um novo curso ${nome}`);
    this.listaCursos.update((cursos) => [...cursos, nome]);
  }
}
