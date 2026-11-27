import { HttpEvent } from '@angular/common/http';
import { MonoTypeOperatorFunction } from 'rxjs';
import { tap } from 'rxjs/operators';

/**
 * Deveria chamar `callback` com o percentual (0–100) a cada evento de
 * progresso de upload. Por enquanto não faz nada — por isso a barra fica em 0%.
 */
export function progressoUpload<T>(
  callback: (percentual: number) => void,
): MonoTypeOperatorFunction<HttpEvent<T>> {
  return tap((evento: HttpEvent<T>) => {
    // TODO: se evento.type === HttpEventType.UploadProgress e evento.total
    // existir, chame callback(Math.round((evento.loaded * 100) / evento.total)).
    // (Importe HttpEventType de '@angular/common/http'.)
  });
}
