import { DOCUMENT } from '@angular/common';
import { HttpClient, HttpEvent } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

/** Resposta do POST /upload do backend fake. */
export interface RespostaUpload {
  recebidos: number;
}

@Injectable({
  providedIn: 'root',
})
export class UploadArquivos {
  private readonly http = inject(HttpClient);
  private readonly document = inject(DOCUMENT);

  /**
   * Envia os arquivos como multipart/form-data. Com `observe: 'events'` e
   * `reportProgress: true`, o Observable emite TODOS os eventos da requisição
   * (Sent, UploadProgress..., Response) em vez de só o corpo da resposta.
   */
  upload(arquivos: File[], url = '/api/upload'): Observable<HttpEvent<RespostaUpload>> {
    const formData = new FormData();
    arquivos.forEach((arquivo) => formData.append('arquivo', arquivo, arquivo.name));

    return this.http.post<RespostaUpload>(url, formData, {
      observe: 'events',
      reportProgress: true,
    });
  }

  /** Baixa o conteúdo binário do arquivo (sem o hack `'blob' as 'json'` do original). */
  download(url: string): Observable<Blob> {
    return this.http.get(url, { responseType: 'blob' });
  }

  /** Cria uma URL temporária para o Blob e "clica" em um link invisível para salvar o arquivo. */
  salvarArquivo(conteudo: Blob, nomeArquivo: string): void {
    const url = URL.createObjectURL(conteudo);

    const link = this.document.createElement('a');
    link.href = url;
    link.download = nomeArquivo;
    this.document.body.appendChild(link);
    link.click();

    // Pequeno atraso antes de liberar a URL (o Firefox precisa dele).
    setTimeout(() => {
      URL.revokeObjectURL(url);
      link.remove();
    }, 100);
  }
}
