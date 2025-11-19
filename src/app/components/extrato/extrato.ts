//import { Component } from '@angular/core';
//
//@Component({
//  selector: 'app-extrato',
//  imports: [],
//  templateUrl: './extrato.html',
//  styleUrl: './extrato.css',
//})
//export class Extrato {
//
//}
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TransacaoService } from '../../services/transacao';

@Component({ selector: 'app-extrato', templateUrl: './extrato.component.html' })
export class ExtratoComponent implements OnInit {
  extrato: any[] = [];
  contaId!: number;
  constructor(private route: ActivatedRoute, private ts: TransacaoService) {}
  ngOnInit(){
    this.contaId = Number(this.route.snapshot.paramMap.get('id'));
    this.ts.extrato(this.contaId).subscribe((e:any)=> this.extrato = e);
  }
}

