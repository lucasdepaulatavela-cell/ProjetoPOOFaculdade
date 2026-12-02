import { Descritivel } from "./Descritivel";
import { Sessao } from "./Sessao";
import { Assento } from "./Assento";

export class Reserva implements Descritivel {
  constructor(
    public readonly sessao: Sessao,
    public readonly assento: Assento,
    public readonly nomeCliente: string
  ) {}

  descricao(): string {
    return `${this.nomeCliente} | Assento ${this.assento.identificador()} | ${this.sessao.descricao()}`;
  }
}