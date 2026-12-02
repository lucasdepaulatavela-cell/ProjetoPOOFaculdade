import { StatusAssento } from "./StatusAssento";
import { AssentoIndisponivelError } from "../errors/AssentoIndisponivelError";

export class Assento {
  public readonly fileira: string;
  public readonly numero: number;
  private status: StatusAssento = StatusAssento.LIVRE;

  constructor(fileira: string, numero: number) {
    this.fileira = fileira;
    this.numero = numero;
  }

  getStatus(): StatusAssento {
    return this.status;
  }

  estaLivre(): boolean {
    return this.status === StatusAssento.LIVRE;
  }

  reservar(): void {
  if (!this.estaLivre()) {
    throw new AssentoIndisponivelError(this.identificador());
  }
    this.status = StatusAssento.RESERVADO;
  }

  liberar(): void {
    this.status = StatusAssento.LIVRE;
  }

  identificador(): string {
    return `${this.fileira}${this.numero}`;
  }

  
}
