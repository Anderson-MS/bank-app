export interface Transacao {
  id?: number;
  tipo: 'deposito'|'saque'|'transferencia'|string;
  valor: number;
  data?: string;
  contaId: number;
  contaDestinoId?: number | null;
}
