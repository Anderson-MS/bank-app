//import { Component } from '@angular/core';
//
//@Component({
//  selector: 'app-usuario-list',
//  imports: [],
//  templateUrl: './usuario-list.html',
//  styleUrl: './usuario-list.css',
//})
//export class UsuarioList {
//
//}

import { Component, OnInit } from '@angular/core';
import { UsuarioService } from '../../services/usuario';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-usuario-list',
  standalone: true,
  imports: [CommonModule],  // 👈 OBRIGATÓRIO
  templateUrl: './usuario-list.html',
  styleUrls: ['./usuario-list.css']
})
export class UsuarioListComponent implements OnInit {
  usuarios: any[] = [];
  loading = false;
  constructor(private us: UsuarioService, private router: Router) {}
  ngOnInit(){ this.load(); }
  load(){ this.loading=true; this.us.list().subscribe({
    next: data => { this.usuarios = data; this.loading=false; },
    error: e => { alert('Erro: '+e.message); this.loading=false; }
  }); }
  remove(id?: number){
    if(!id || !confirm('Deletar?')) return;
    this.us.delete(id).subscribe(()=> this.load(), e=> alert('Erro: '+e.message));
  }
  edit(id?: number){ if(id) this.router.navigate(['/usuarios/editar', id]); }
}

