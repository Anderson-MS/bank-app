//import { Component } from '@angular/core';
//
//@Component({
//  selector: 'app-usuario-form',
//  imports: [],
//  templateUrl: './usuario-form.html',
//  styleUrl: './usuario-form.css',
//})
//export class UsuarioForm {
//
//}
//

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UsuarioService } from '../../services/usuario';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-usuario-form',
  templateUrl: './usuario-form.component.html',
  styleUrls: ['./usuario-form.component.css']
})
export class UsuarioFormComponent implements OnInit {
  form!: FormGroup;
  editingId?: number;
  constructor(
    private fb: FormBuilder,
    private us: UsuarioService,
    private route: ActivatedRoute,
    private router: Router
  ) {}
  ngOnInit(){
    this.form = this.fb.group({
      nome: ['', [Validators.required]],
      dataNascimento: ['', [Validators.required]],
      statusCivil: ['solteiro', [Validators.required]],
      cpf: ['', [Validators.required]],
      telefone: ['', [Validators.required]]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if(id){
      this.editingId = Number(id);
      this.us.get(this.editingId).subscribe(u => {
        this.form.patchValue({
          nome: u.nome,
          dataNascimento: u.dataNascimento?.split('T')[0] ?? u.dataNascimento,
          statusCivil: u.statusCivil,
          cpf: u.cpf,
          telefone: u.telefone
        });
      });
    }
  }

  save(){
    if(this.form.invalid){ this.form.markAllAsTouched(); return; }
    const payload = this.form.value;
    if(this.editingId){
      this.us.update(this.editingId, payload).subscribe(()=> this.router.navigate(['/usuarios']));
    } else {
      this.us.create(payload).subscribe(()=> this.router.navigate(['/usuarios']));
    }
  }
}
