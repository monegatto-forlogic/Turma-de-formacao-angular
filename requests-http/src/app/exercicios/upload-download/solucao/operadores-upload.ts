import { HttpEvent, HttpEventType } from '@angular/common/http';
import { MonoTypeOperatorFunction } from 'rxjs';
import { tap } from 'rxjs/operators';

export function progressoUpload<T>(
  callback: (percentual: number) => void,
): MonoTypeOperatorFunction<HttpEvent<T>> {
  return tap((evento: HttpEvent<T>) => {
    if (evento.type === HttpEventType.UploadProgress && evento.total) {
      callback(Math.round((evento.loaded * 100) / evento.total));
    }
  });
}
