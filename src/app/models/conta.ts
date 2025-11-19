export interface Conta {
  id?: number;
  numero: string;
  tipo: string; // 'corrente' | 'poupanca'
  saldo: number;
  usuarioId: number;
}
