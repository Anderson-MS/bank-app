//import { Component } from '@angular/core';
//
//@Component({
//  selector: 'app-transacao-deposito',
//  imports: [],
//  templateUrl: './transacao-deposito.html',
//  styleUrl: './transacao-deposito.css',
//})
//export class TransacaoDeposito {
//
//}
import { Component } from '@angular/core';
import { TransacaoService } from '../../services/transacao';
import { ContaService } from '../../services/conta';
import { Router } from '@angular/router';

@Component({ selector: 'app-transacao-deposito', templateUrl: './transacao-deposito.component.html' })
export class TransacaoDepositoComponent {
  contas: any[] = [];
  model = { contaId: 0, valor: 0 };
  constructor(private ts: TransacaoService, private cs: ContaService, private router: Router) {
    this.cs.list().subscribe(c=> this.contas = c);
  }
  submit(){ this.ts.deposito(this.model.contaId, Number(this.model.valor)).subscribe(()=> this.router.navigate(['/contas'])); }
}
