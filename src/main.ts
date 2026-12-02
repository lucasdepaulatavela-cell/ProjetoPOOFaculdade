import { Filme } from "./models/Filme";
import { SalaComum } from "./models/SalaComum";
import { Sala3D } from "./models/Sala3D";
import { Sessao } from "./models/Sessao";
import { FilmeService } from "./services/FilmeService";
import { SessaoService } from "./services/SessaoService";
import { CinemaView } from "./views/CinemaView";
import { CinemaController } from "./controllers/CinemaController";
import { ReservaService } from "./services/ReservaService";

const sala1 = new SalaComum(1, 20, 5, 8);
const sala2 = new Sala3D(2, 20, 5, 8);

const HTYD = new Filme("Como Treinar seu Dragão 3", 104, "Livre");
const intocaveis = new Filme("Intocáveis", 112, "14 Anos");
const tartaruganinja = new Filme("Tartarugas Ninha", 107, "Livre");
const teoriadetudo = new Filme("A Teoria de Tudo", 135, "14 Anos");

const filmeService = new FilmeService();
filmeService.adicionarFilme(HTYD);
filmeService.adicionarFilme(intocaveis);
filmeService.adicionarFilme(tartaruganinja);
filmeService.adicionarFilme(teoriadetudo);


const sessaoService = new SessaoService();
sessaoService.adicionar(new Sessao(HTYD, sala2, "20:00"));
sessaoService.adicionar(new Sessao(intocaveis, sala1, "14:00"));
sessaoService.adicionar(new Sessao(intocaveis, sala1, "16:30"));
sessaoService.adicionar(new Sessao(tartaruganinja, sala2, "16:30"));
sessaoService.adicionar(new Sessao(teoriadetudo, sala1, "20:00"));


const reservaService = new ReservaService();

const view = new CinemaView();

const controller = new CinemaController(
  view,
  filmeService,
  sessaoService,
  reservaService
);

controller.iniciar();


//node --import tsx src/main.ts
//npx tsx src/main.ts