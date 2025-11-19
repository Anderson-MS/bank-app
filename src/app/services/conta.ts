//import { Injectable } from '@angular/core';
//
//@Injectable({
//  providedIn: 'root',
//})
//export class Conta {
//  
//}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Conta } from '../models/conta';
import { environment } from '../../environment/environment';


@Injectable({ providedIn: 'root' })
export class ContaService {
  private api = `${environment.apiUrl}/contas`;
  constructor(private http: HttpClient) {}

  create(data: { usuarioId: number; tipo: string }) {
    return this.http.post<Conta>(this.api, data);
  }

  list(): Observable<Conta[]> { return this.http.get<Conta[]>(this.api); }
  listByUsuario(usuarioId: number) { return this.http.get<Conta[]>(`${this.api}?usuarioId=${usuarioId}`); }
  get(id: number) { return this.http.get<Conta>(`${this.api}/${id}`); }
}

