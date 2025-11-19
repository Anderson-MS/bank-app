export interface Usuario {
  id?: number;
  nome: string;
  dataNascimento: string; // YYYY-MM-DD
  statusCivil: 'casado'|'solteiro'|string;
  cpf: string;
  telefone: string;
  createdAt?: string;
}
