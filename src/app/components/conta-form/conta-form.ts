//import { Component } from '@angular/core';
//
//@Component({
//  selector: 'app-conta-form',
//  imports: [],
//  templateUrl: './conta-form.html',
//  styleUrl: './conta-form.css',
//})
//export class ContaForm {
//
//}
import { Component, OnInit } from '@angular/core';
import { ContaService } from '../../services/conta';
import { UsuarioService } from '../../services/usuario';
import { Router } from '@angular/router';

@Component({ selector: 'app-conta-form', templateUrl: './conta-form.component.html' })
export class ContaFormComponent implements OnInit {
  usuarios: any[] = [];
  model = { usuarioId: 0, tipo: 'corrente' };
  constructor(private cs: ContaService, private us: UsuarioService, private router: Router) {}
  ngOnInit(){ this.us.list().subscribe(u=> this.usuarios = u); }
  save(){
    this.cs.create(this.model).subscribe(()=> this.router.navigate(['/contas']));
  }
}

