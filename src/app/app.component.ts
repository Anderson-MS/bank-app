import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

// IMPORTAR TODOS OS COMPONENTES USADOS NAS ROTAS



import { UsuarioFormComponent } from './components/usuario-form/usuario-form';
import { ContaListComponent } from './components/conta-list/conta-list';
import { ContaFormComponent } from './components/conta-form/conta-form';
import { TransacaoDepositoComponent } from './components/transacao-deposito/transacao-deposito';
import { TransacaoSaqueComponent } from './components/transacao-saque/transacao-saque';
import { TransacaoTransferenciaComponent } from './components/transacao-transferencia/transacao-transferencia';

import { LoginComponent } from './components/login/login';
import { DashboardComponent } from './components/dashboard/dashboard';
import { UsuarioListComponent } from './components/usuario-list/usuario-list';
import { ExtratoComponent } from './components/extrato/extrato';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,

    // AQUI VAI TODOS OS COMPONENTES QUE SUA APLICAÇÃO PRECISA
    LoginComponent,
    DashboardComponent,
    UsuarioListComponent,
    UsuarioFormComponent,
    ContaListComponent,
    ContaFormComponent,
    TransacaoDepositoComponent,
    TransacaoSaqueComponent,
    TransacaoTransferenciaComponent,
    ExtratoComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {}
