import { CinemaView } from "../views/CinemaView";
import { FilmeService } from "../services/FilmeService";
import { SessaoService } from "../services/SessaoService";
import { ReservaService } from "../services/ReservaService";
import { AssentoIndisponivelError } from "../errors/AssentoIndisponivelError";

export class CinemaController {
  constructor(
    private readonly view: CinemaView,
    private readonly filmeService: FilmeService,
    private readonly sessaoService: SessaoService,
    private readonly reservaService: ReservaService
  ) {}

  async iniciar(): Promise<void> {
    let executando = true;

    while (executando) {
      this.view.exibirMenu();
      const opcao = await this.view.lerTexto("Escolha uma opção: ");

      switch (opcao) {
        case "1":
          this.view.exibirLista(this.filmeService.listarFilmes());
          break;
        case "2":
          this.view.exibirLista(this.sessaoService.listar());
          break;
        case "3":
          await this.reservarAssento();
          break;
        case "4":
          this.view.exibirLista(this.reservaService.listar());
          break;
        case "5":
          await this.buscarSessoes();
          break;
        case "0":
          executando = false;
          break;
        default:
          this.view.exibirMensagem("Opção inválida.");
      }
    }

    this.view.fechar();
  }

  private async reservarAssento(): Promise<void> {
    this.view.exibirLista(this.sessaoService.listar());

    const numero = await this.view.lerTexto("Número da sessão: ");
    const sessao = this.sessaoService.buscar(Number(numero));

    if (!sessao) {
      this.view.exibirMensagem("Sessão inválida.");
      return;
    }

    this.view.exibirAssentos(sessao.listarAssentos());
    const codigo = await this.view.lerTexto("Código do assento (ex: A1): ");
    const nome = await this.view.lerTexto("Seu nome: ");

    try {
      const reserva = this.reservaService.reservar(sessao, codigo, nome);
      this.view.exibirMensagem(`Reserva confirmada: ${reserva.descricao()}`);
    } catch (erro) {
      if (erro instanceof AssentoIndisponivelError) {
        this.view.exibirMensagem(`Não foi possível reservar. ${erro.message}`);
      } else if (erro instanceof Error) {
        this.view.exibirMensagem(`Erro: ${erro.message}`);
      }
    }
  }

  private async buscarSessoes(): Promise<void> {
  const entrada = await this.view.lerTexto("Número da sessão ou título do filme: ");

  if (entrada !== "" && !Number.isNaN(Number(entrada))) {
    const sessao = this.sessaoService.buscar(Number(entrada));

    if (!sessao) {
      this.view.exibirMensagem(`Não existe sessão na posição ${entrada}.`);
      return;
    }

    this.view.exibirLista([sessao]);
    return;
  }

  const resultado = this.sessaoService.buscar(entrada);

  if (resultado.length === 0) {
    this.view.exibirMensagem(`Nenhuma sessão encontrada para "${entrada}".`);
    return;
  }

  this.view.exibirLista(resultado);
}
}