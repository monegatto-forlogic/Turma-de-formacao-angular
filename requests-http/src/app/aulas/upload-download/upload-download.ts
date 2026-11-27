import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs/operators';
import { filtrarResposta, progressoUpload } from '../../shared/rxjs-operators';
import { Alertas } from '../../shared/services/alertas';
import { UploadArquivos } from '../../shared/services/upload-arquivos';

@Component({
  selector: 'app-upload-download',
  imports: [],
  templateUrl: './upload-download.html',
  styleUrl: './upload-download.css',
})
export class UploadDownload {
  private readonly uploadArquivos = inject(UploadArquivos);
  private readonly alertas = inject(Alertas);
  private readonly destroyRef = inject(DestroyRef);

  arquivos = signal<File[]>([]);
  progresso = signal(0);
  enviando = signal(false);

  // No original: document.getElementById('customFileLabel').innerHTML = ...
  nomesArquivos = computed(() =>
    this.arquivos()
      .map((arquivo) => arquivo.name)
      .join(', '),
  );

  aoSelecionarArquivos(evento: Event): void {
    const input = evento.target as HTMLInputElement;
    this.arquivos.set(Array.from(input.files ?? []));
    this.progresso.set(0);
  }

  enviar(): void {
    if (this.arquivos().length === 0) {
      return;
    }

    this.enviando.set(true);
    this.progresso.set(0);

    this.uploadArquivos
      .upload(this.arquivos())
      .pipe(
        progressoUpload((percentual) => {
          console.log('Progresso do upload', percentual);
          this.progresso.set(percentual);
        }),
        filtrarResposta(),
        finalize(() => this.enviando.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (resposta) =>
          this.alertas.sucesso(`Upload concluído: ${resposta?.recebidos ?? 0} bytes recebidos pelo servidor.`),
        error: () => this.alertas.erro('Erro no upload. O backend fake está rodando?'),
      });
  }

  baixarCsv(): void {
    this.uploadArquivos
      .download('/api/download/relatorio.csv')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (conteudo) => this.uploadArquivos.salvarArquivo(conteudo, 'relatorio.csv'),
        error: () => this.alertas.erro('Erro ao baixar o relatório. O backend fake está rodando?'),
      });
  }
}
