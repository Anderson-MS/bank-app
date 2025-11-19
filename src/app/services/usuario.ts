//import { Injectable } from '@angular/core';
//
//@Injectable({
//  providedIn: 'root',
//})
//export class Usuario {
//  
//}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../models/usuario';
import { environment } from '../../environment/environment';


@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private api = `${environment.apiUrl}/usuarios`;
  constructor(private http: HttpClient) {}

  list(): Observable<Usuario[]> { return this.http.get<Usuario[]>(this.api); }
  get(id: number) { return this.http.get<Usuario>(`${this.api}/${id}`); }
  create(u: any) { return this.http.post<Usuario>(this.api, u); }
  update(id: number, u: any) { return this.http.put<Usuario>(`${this.api}/${id}`, u); }
  delete(id: number) { return this.http.delete(`${this.api}/${id}`); }
}


