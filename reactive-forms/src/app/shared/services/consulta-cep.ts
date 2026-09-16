import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { of } from 'rxjs';

export interface EnderecoViaCep {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class ConsultaCep {
  private http = inject(HttpClient);

  consultaCep(cep: string) {
    const digitos = cep.replace(/\D/g, '');
    const validaCep = /^[0-9]{8}$/;

    if (!validaCep.test(digitos)) {
      return of(null);
    }

    return this.http.get<EnderecoViaCep>(`https://viacep.com.br/ws/${digitos}/json`);
  }
}
