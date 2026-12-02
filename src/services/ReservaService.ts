import { Reserva } from "../models/Reserva";
import { Sessao } from "../models/Sessao";

export class ReservaService {
  private reservas: Reserva[] = [];

  reservar(sessao: Sessao, codigoAssento: string, nomeCliente: string): Reserva {
    const assento = sessao.buscarAssento(codigoAssento.toUpperCase());

    if (!assento) {
      throw new Error(`O assento ${codigoAssento} não existe nesta sessão.`);
    }

    assento.reservar();

    const reserva = new Reserva(sessao, assento, nomeCliente);
    this.reservas.push(reserva);
    return reserva;
  }

  listar(): Reserva[] {
    return [...this.reservas];
  }
}