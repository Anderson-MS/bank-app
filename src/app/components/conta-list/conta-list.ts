//import { Component } from '@angular/core';
//
//@Component({
//  selector: 'app-conta-list',
//  imports: [],
//  templateUrl: './conta-list.html',
//  styleUrl: './conta-list.css',
//})
//export class ContaList {
//
//}
//
import { Component, OnInit } from '@angular/core';
import { ContaService } from '../../services/conta';
import { Router } from '@angular/router';

@Component({
  selector: 'app-conta-list',
  templateUrl: './conta-list.component.html'
})
export class ContaListComponent implements OnInit {
  contas: any[] = [];
  constructor(private cs: ContaService, private router: Router) {}
  ngOnInit(){ this.load(); }
  load(){ this.cs.list().subscribe(c=> this.contas = c); }
}
