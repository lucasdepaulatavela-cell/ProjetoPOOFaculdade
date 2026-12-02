export class AssentoIndisponivelError extends Error {
  constructor(identificador: string) {
    super(`O assento ${identificador} já está reservado.`);
    this.name = "AssentoIndisponivelError";
  }
}