import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { delay, map } from 'rxjs';

interface RegistroEmail {
  email: string;
}

@Injectable({
  providedIn: 'root',
})
export class VerificaEmail {
  private http = inject(HttpClient);

  verificarEmail(email: string) {
    return this.http.get<{ emails: RegistroEmail[] }>('dados/emails-cadastrados.json').pipe(
      delay(1000),
      map((dados) => dados.emails.some((registro) => registro.email === email)),
    );
  }
}
