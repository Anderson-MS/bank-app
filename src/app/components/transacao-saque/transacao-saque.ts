//import { Component } from '@angular/core';
//
//@Component({
//  selector: 'app-transacao-saque',
//  imports: [],
//  templateUrl: './transacao-saque.html',
//  styleUrl: './transacao-saque.css',
//})
//export class TransacaoSaque {
//
//}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-transacao-saque',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './transacao-saque.component.html',
  styleUrls: ['./transacao-saque.component.scss']
})
export class TransacaoSaqueComponent { }

