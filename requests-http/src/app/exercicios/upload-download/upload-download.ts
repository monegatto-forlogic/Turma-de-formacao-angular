import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs/operators';
import { filtrarResposta } from '../../shared/rxjs-operators';
import { Alertas } from '../../shared/services/alertas';
import { UploadArquivos } from '../../shared/services/upload-arquivos';
import { progressoUpload } from './operadores-upload';

@Component({
  selector: 'app-ex-upload-download',
  imports: [],
  templateUrl: './upload-download.html',
  styleUrl: './upload-download.css',
})
export class UploadDownload {
  private readonly uploadArquivos = inject(UploadArquivos);
  private readonly alertas = inject(Alertas);
  private readonly destroyRef = inject(DestroyRef);

  arquivo = signal<File | null>(null);
  progresso = signal(0);
  enviando = signal(false);

  aoSelecionarArquivo(evento: Event): void {
    const input = evento.target as HTMLInputElement;
    this.arquivo.set(input.files?.item(0) ?? null);
    this.progresso.set(0);
  }

  enviar(): void {
    const arquivo = this.arquivo();
    if (!arquivo) {
      return;
    }

    this.enviando.set(true);
    this.progresso.set(0);

    this.uploadArquivos
      .upload([arquivo])
      .pipe(
        // progressoUpload vem de ./operadores-upload — complete o TODO de lá.
        progressoUpload((percentual) => this.progresso.set(percentual)),
        filtrarResposta(),
        finalize(() => this.enviando.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (resposta) => this.alertas.sucesso(`Upload concluído: ${resposta?.recebidos ?? 0} bytes.`),
        error: () => this.alertas.erro('Erro no upload. O backend fake está rodando?'),
      });
  }

  baixarTxt(): void {
    // TODO: chame this.uploadArquivos.download('/api/download/relatorio.txt')
    // (com takeUntilDestroyed(this.destroyRef)) e, no next, salve o arquivo com
    // this.uploadArquivos.salvarArquivo(conteudo, 'relatorio.txt'). No error,
    // mostre this.alertas.erro(...).
    this.alertas.erro('Download ainda não implementado — complete o TODO em upload-download.ts.');
  }
}
