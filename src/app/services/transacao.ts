//import { Injectable } from '@angular/core';
//
//@Injectable({
//  providedIn: 'root',
//})
//export class Transacao {
//  
//}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environment/environment';


@Injectable({ providedIn: 'root' })
export class TransacaoService {
  constructor(private http: HttpClient) {}
  deposito(contaId: number, valor: number) {
    return this.http.post(`${environment.apiUrl}/transacoes/deposito`, { contaId, valor });
  }
  saque(contaId: number, valor: number) { 
    return this.http.post(`${environment.apiUrl}/transacoes/saque`, { contaId, valor });
  }
  transferencia(contaOrigemId: number, contaDestinoId: number, valor: number) {
    return this.http.post(`${environment.apiUrl}/transacoes/transferencia`, { contaOrigemId, contaDestinoId, valor });
  }
  extrato(contaId: number) {
    return this.http.get(`${environment.apiUrl}/contas/${contaId}/extrato`);
  }
}

