import { Routes } from '@angular/router';

import { UsuarioListComponent } from './components/usuario-list/usuario-list';
import { UsuarioFormComponent } from './components/usuario-form/usuario-form';
import { ContaListComponent } from './components/conta-list/conta-list';
import { ContaFormComponent } from './components/conta-form/conta-form';
import { TransacaoDepositoComponent } from './components/transacao-deposito/transacao-deposito';
import { TransacaoSaqueComponent } from './components/transacao-saque/transacao-saque';
import { TransacaoTransferenciaComponent } from './components/transacao-transferencia/transacao-transferencia';
import { ExtratoComponent } from './components/extrato/extrato';
import { DashboardComponent } from './components/dashboard/dashboard';
import { LoginComponent } from './components/login/login';


export const appRoutes: Routes = [ 

  { path: '', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'usuarios', component: UsuarioListComponent },
  { path: 'usuarios/novo', component: UsuarioFormComponent },
  { path: 'usuarios/editar/:id', component: UsuarioFormComponent },
  { path: 'contas', component: ContaListComponent },
  { path: 'contas/novo', component: ContaFormComponent },
  { path: 'transacoes/deposito', component: TransacaoDepositoComponent },
  { path: 'transacoes/saque', component: TransacaoSaqueComponent },
  { path: 'transacoes/transferencia', component: TransacaoTransferenciaComponent },
  { path: 'contas/:id/extrato', component: ExtratoComponent },
  { path: '**', redirectTo: '' }
];
