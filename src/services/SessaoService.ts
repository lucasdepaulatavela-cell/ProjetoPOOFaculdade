import { Sessao } from "../models/Sessao";

export class SessaoService {
  private sessoes: Sessao[] = [];

  adicionar(sessao: Sessao): void {
    this.sessoes.push(sessao);
  }

  listar(): Sessao[] {
    return [...this.sessoes];
  }

  buscar(posicao: number): Sessao | undefined;
  buscar(titulo: string): Sessao[];
  buscar(criterio: number | string): Sessao | Sessao[] | undefined {
  if (typeof criterio === "number") {
    return this.sessoes[criterio - 1];
  }

  return this.sessoes.filter(s =>
    s.filme.titulo.toLowerCase().includes(criterio.toLowerCase())
  );
}
}