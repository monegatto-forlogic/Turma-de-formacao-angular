import { HttpEvent, HttpEventType, HttpResponse } from '@angular/common/http';
import { MonoTypeOperatorFunction, OperatorFunction, pipe } from 'rxjs';
import { filter, map, tap } from 'rxjs/operators';

/**
 * Deixa passar só o evento final (HttpEventType.Response) de uma requisição
 * feita com `observe: 'events'` e devolve o corpo da resposta.
 * (filterResponse no curso original.)
 */
export function filtrarResposta<T>(): OperatorFunction<HttpEvent<T>, T | null> {
  return pipe(
    filter((evento: HttpEvent<T>): evento is HttpResponse<T> => evento.type === HttpEventType.Response),
    map((resposta) => resposta.body),
  );
}

/**
 * Chama `callback` com o percentual (0–100) a cada evento de progresso de
 * upload (HttpEventType.UploadProgress). Não altera os eventos.
 * (uploadProgress no curso original.)
 */
export function progressoUpload<T>(
  callback: (percentual: number) => void,
): MonoTypeOperatorFunction<HttpEvent<T>> {
  return tap((evento: HttpEvent<T>) => {
    // total é opcional na tipagem: só existe quando o tamanho é conhecido.
    if (evento.type === HttpEventType.UploadProgress && evento.total) {
      callback(Math.round((evento.loaded * 100) / evento.total));
    }
  });
}
