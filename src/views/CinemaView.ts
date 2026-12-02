import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { Descritivel } from "../models/Descritivel";
import { Assento } from "../models/Assento";

export class CinemaView {
  private rl = readline.createInterface({ input, output });

  exibirMenu(): void {
    console.log("\n=== CINEMA ===");
    console.log("1 - Listar filmes");
    console.log("2 - Listar sessões");
    console.log("3 - Reservar assento");
    console.log("4 - Listar reservas");
    console.log("5 - Buscar sessões por filme");
    console.log("0 - Sair");
  }

  async lerTexto(pergunta: string): Promise<string> {
    return (await this.rl.question(pergunta)).trim();
  }

  exibirLista(itens: Descritivel[]): void {
    if (itens.length === 0) {
      console.log("Nada cadastrado.");
      return;
    }
    for (let i = 0; i < itens.length; i++) {
      console.log(`${i + 1}. ${itens[i].descricao()}`);
    }
  }

  exibirAssentos(assentos: Assento[]): void {
    let fileiraAtual = "";
    let linha = "";

    for (const assento of assentos) {
      if (assento.fileira !== fileiraAtual) {
        if (linha !== "") {
          console.log(linha);
        }
        fileiraAtual = assento.fileira;
        linha = "";
      }
      linha += assento.estaLivre() ? `[${assento.identificador()}] ` : "[XX] ";
    }

    console.log(linha);
  }

  exibirMensagem(mensagem: string): void {
    console.log(mensagem);
  }

  fechar(): void {
    this.rl.close();
  }
}