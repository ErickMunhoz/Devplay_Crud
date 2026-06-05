"use strict";

const ZONAS = {
  GELADEIRA: "Zona da Geladeira",
  FOGAO: "Zona do Fogao",
  ARMARIO: "Zona dos Armarios",
  BANCADA: "Zona da Bancada",
  LIXO: "Zona do Lixo",
};

const ITENS = ["Ovo", "Frigideira", "Azeite", "Sal", "Prato", "Garfo"];
const INTERACOES = ["Geladeira", "Fogao", "Armario de Baixo", "Armario de Cima", "Lixo", "Gaveta", "Ovo", "Azeite"];
const DESTINOS = ["Ovo", "Frigideira", "Prato", "Fogao", "Bancada"];

const estadoInicial = {
  tela: "inicio",
  localAtual: "",
  mao1: "",
  mao2: "",
  mensagem: "Ola, bem-vindo ao jogo DevPlay - Fritar Ovo!",
  historico: [],

  jogoRodando: true,
  gameOverAtivo: false,
  motivoGameOver: "",

  armarioBaixoAberto: false,
  armarioCimaAberto: false,
  geladeiraAberta: false,
  fogaoLigado: false,
  gavetaAberta: false,

  ovoQuebrado: false,
  estadoOvo: "Inteiro",
  conteudoOvoDisponivel: false,
  azeiteAberto: false,

  ovoNaBancada: false,
  pratoNaBancada: false,
  garfoNaBancada: false,
  frigideiraNaBancada: false,
  azeiteNaBancada: false,
  salNaBancada: false,

  pegouOvo: false,
  pegouFrigideira: false,
  pegouAzeite: false,
  pegouSal: false,
  pegouPrato: false,
  pegouGarfo: false,

  frigideiraNoFogao: false,
  azeiteNaFrigideira: false,
  ovoNaFrigideira: false,
  ovoNoPrato: false,
  salNoOvo: false,
  ovoEntrouComFogaoLigado: false,

  tempoTotal: 0,
  tempoFogaoLigado: 0,
  tempoOvoNaFrigideira: 0,

  totalAcoes: 0,
  totalAcoesInvalidas: 0,
  pontuacaoFinal: 0,
  rankingFinal: "",
};

let jogo = structuredClone(estadoInicial);
let menuAtivo = "";

const el = {
  
  visual: document.querySelector("#visual"),
  status: document.querySelector("#status"),
  mensagem: document.querySelector("#mensagem"),
  acoes: document.querySelector("#acoes"),
  submenu: document.querySelector("#submenu"),
  /*historico: document.querySelector("#historico"),*/
  gameOverModal: document.querySelector("#game-over-modal"),
  gameOverTexto: document.querySelector("#game-over-texto"),
  gameOverReiniciar: document.querySelector("#game-over-reiniciar"),

  btnHistoricoJogo: document.querySelector("#btn-historico-jogo"),

  historicoModal: document.querySelector("#historico-modal"),
  historicoTexto: document.querySelector("#historico-texto"),
  btnImprimirHistorico: document.querySelector("#btn-imprimir-historico"),
  btnFecharHistorico: document.querySelector("#btn-fechar-historico"),

  btnCozinhaJogo: document.querySelector("#btn-cozinha-jogo"),
  cozinhaModal: document.querySelector("#cozinha-modal"),
  btnFecharCozinha: document.querySelector("#btn-fechar-cozinha"),
  
};

el.gameOverReiniciar.addEventListener("click", reiniciarJogo);
el.btnFecharHistorico.addEventListener("click", fecharHistoricoModal);
el.btnImprimirHistorico.addEventListener("click", imprimirHistoricoTxt);
el.btnHistoricoJogo.addEventListener("click", abrirHistoricoModal);
el.btnCozinhaJogo.addEventListener("click", abrirCozinhaModal);
el.btnFecharCozinha.addEventListener("click", fecharCozinhaModal);

const telas = {
  inicial: document.querySelector("#tela-inicial"),
  tutorial: document.querySelector("#tela-tutorial"),
  jogo: document.querySelector("#tela-jogo"),
  historico: document.querySelector("#tela-historico"),

  btnJogar: document.querySelector("#btn-jogar"),
  btnTutorial: document.querySelector("#btn-tutorial"),
  btnMostrarTutorial: document.querySelector("#btn-mostrar-tutorial"),
  btnVoltarInicio: document.querySelector("#btn-voltar-inicio"),

  tutorialModal: document.querySelector("#tutorial-modal"),
  tutorialTexto: document.querySelector("#tutorial-texto"),
  btnTutorialJogar: document.querySelector("#btn-tutorial-jogar"),
  btnTutorialVoltar: document.querySelector("#btn-tutorial-voltar"),
  
};

telas.btnJogar.addEventListener("click", () => {
  iniciarJogo();
  mostrarTela("tela-jogo");
});

telas.btnTutorial.addEventListener("click", () => {
  mostrarTela("tela-tutorial");
});

telas.btnVoltarInicio.addEventListener("click", () => {
  mostrarTela("tela-inicial");
});

telas.btnMostrarTutorial.addEventListener("click", () => {
  telas.tutorialTexto.textContent = textoTutorial();
  telas.tutorialModal.classList.remove("escondido");
});

telas.btnTutorialJogar.addEventListener("click", () => {
  telas.tutorialModal.classList.add("escondido");
  iniciarJogo();
  mostrarTela("tela-jogo");
});

telas.btnTutorialVoltar.addEventListener("click", () => {
  telas.tutorialModal.classList.add("escondido");
});


/*CONST*/ 

const btnTutorialJogo = document.querySelector("#btn-tutorial-jogo");

btnTutorialJogo.addEventListener("click", () => {
  mostrarTela("tela-tutorial");
});




function iniciarJogo() {
  jogo.tela = "jogo";
  jogo.mensagem = "Voce precisa dar instrucoes exatas para a Aline fritar um ovo.";
  renderizar();
}

function textoTutorial() {
  return [
    "",
    "Bem vindo, está no fim do mês e a Aline esqueceu de fazer compras,",
    "você precisa ajuda-la a fritar um ovo!.",
    "De INSTRUCOES EXATAS, evite desperdicar movimentos,",
    "Não é possível VOLTAR, após escolher uma acao precisa ir ate o fim",
    "Preste atencao nas palavras da Aline para nao se perder!",
    "- Use IR ATE para se mover pelo cenario.",
    "- Use INTERAGIR com para abrir, fechar, ligar, quebrar e descartar.",
    "- Use PEGAR para colocar itens nas maos.",
    "- Use COLOCAR para selecionar um item e escolher o destino: fogao, frigideira, prato ou bancada.",
    "- Voce tem apenas duas maos.",
    "- O tempo avanca por acao. Cuidado para nao queimar o ovo.",
    "- Use o FINALIZAR quando você achar que não tem mais instrucoes a dar a personagem.",
    "Boa sorte!",
  ].join("\n");
}



telas.btnMostrarTutorial.addEventListener("click", () => {
  telas.tutorialTexto.textContent = textoTutorial();
  telas.tutorialModal.classList.remove("escondido");
});

telas.btnTutorialJogar.addEventListener("click", () => {
  telas.tutorialModal.classList.add("escondido");
  iniciarJogo();
  mostrarTela("tela-jogo");
});

telas.btnTutorialVoltar.addEventListener("click", () => {
  telas.tutorialModal.classList.add("escondido");
});

/*function mostrarTutorial() {
  jogo.tela = "tutorial";
  jogo.mensagem = [
    "TUTORIAL",
    "",
    "Bem vindo, está no fim do mês e a Aline esqueceu de fazer compras,",
    "você precisa ajuda-la a fritar um ovo!.",
    "De INSTRUCOES EXATAS, evite desperdicar movimentos,",
    "Não é possível VOLTAR, após escolher uma acao precisa ir ate o fim",
    "Preste atencao nas palavras da Aline para nao se perder!",
    "- Use IR ATE para se mover pelo cenario.",
    "- Use INTERAGIR com para abrir, fechar, ligar, quebrar e descartar.",
    "- Use PEGAR para colocar itens nas maos.",
    "- Use COLOCAR para selecionar um item e escolher o destino: fogao, frigideira, prato ou bancada.",
    "- Voce tem apenas duas maos.",
    "- O tempo avanca por acao. Cuidado para nao queimar o ovo.",
    "- Use o FINALIZAR quando você achar que não tem mais instrucoes a dar a personagem.",
    "Boa sorte!",
  ].join("\n");
  renderizar();
}*/

function reiniciarJogo() {
  jogo = structuredClone(estadoInicial);
  jogo.tela = "jogo";
  jogo.mensagem = "Jogo reiniciado!";
  esconderGameOverModal();
  renderizar();
}

function encerrarJogo() {
  jogo.tela = "encerrado";
  jogo.jogoRodando = false;
  jogo.mensagem = "Jogo encerrado!";
  renderizar();
}

function irAte(local) {
  if (!podeAgir()) return;
  jogo.localAtual = local;
  registrarAcao("Ir ate", local);
}

function interagirCom(objeto) {
  if (!podeAgir()) return;
  if (!podeInteragirCom(objeto)) return;

  if (objeto === "Armario de Baixo") {
    jogo.armarioBaixoAberto = !jogo.armarioBaixoAberto;
    mensagemEstadoAberto("O armario de baixo", jogo.armarioBaixoAberto);
  }

  if (objeto === "Armario de Cima") {
    jogo.armarioCimaAberto = !jogo.armarioCimaAberto;
    mensagemEstadoAberto("O armario de cima", jogo.armarioCimaAberto);
  }

  if (objeto === "Geladeira") {
    jogo.geladeiraAberta = !jogo.geladeiraAberta;
    mensagemEstadoAberto("A geladeira", jogo.geladeiraAberta);
  }

  if (objeto === "Gaveta") {
    jogo.gavetaAberta = !jogo.gavetaAberta;
    mensagemEstadoAberto("A gaveta", jogo.gavetaAberta);
  }

  if (objeto === "Fogao") {
    jogo.fogaoLigado = !jogo.fogaoLigado;
    jogo.mensagem = jogo.fogaoLigado ? "O fogao agora esta ligado!" : "O fogao agora esta desligado!";
    fritarOvo();
  }

  if (objeto === "Ovo") {
    jogo.ovoQuebrado = true;
    jogo.conteudoOvoDisponivel = true;
    mudarEstadoOvo("Quebrado");
    substituirNaMao("Ovo", "Ovo quebrado");
    jogo.mensagem = "O ovo foi quebrado!";
  }

  if (objeto === "Azeite") {
    jogo.azeiteAberto = true;
    jogo.mensagem = "O azeite esta aberto!";
  }

  if (objeto === "Lixo") {
    descartarResiduos();
    registrarAcao("Interagir com", objeto);
    return;
  }

  registrarAcao("Interagir com", objeto);
}

function pegar(item) {
  if (!podeAgir()) return;

  if (item === "Ovo" && ["Frito", "Frito Perfeito"].includes(jogo.estadoOvo)) {
    if (!podePegarOvoFritoComGarfo()) return;
    pegarOvoFritoComGarfo();
    registrarAcao("Pegar", "Ovo frito com garfo");
    return;
  }

  if (!podePegar(item)) return;

  colocarNaMao(item);
  marcarItemComoPego(item);
  jogo.mensagem = `Voce pegou: ${item}`;
  registrarAcao("Pegar", item);
}

function colocar(item, destino) {
  if (!podeAgir()) return;
  if (!podeColocar(item, destino)) return;

  aplicarEfeitoDeColocar(item, destino);
  registrarAcao("Colocar", `${item} -> ${destino}`);
}

function finalizarJogo() {
  if (jogo.gameOverAtivo) {
    acaoInvalida("O jogo terminou. Use Reiniciar para tentar novamente.");
    return;
  }

  if (receitaCompleta()) {
    jogo.pontuacaoFinal = calcularPontuacao();
    jogo.rankingFinal = calcularRanking(jogo.pontuacaoFinal);
    jogo.mensagem = `O ovo foi frito com sucesso!\nPontuacao final: ${jogo.pontuacaoFinal}\nRanking: ${jogo.rankingFinal}`;
  } else {
    jogo.pontuacaoFinal = 0;
    jogo.rankingFinal = calcularRanking(0);
    jogo.mensagem += `\n\nA receita esta incompleta!\nPontuacao final: 0\nRanking: ${jogo.rankingFinal}`;
  }

  jogo.jogoRodando = false;
  renderizar();
}

function podeAgir() {
  if (!jogo.jogoRodando) {
    jogo.mensagem = "O jogo ja foi finalizado. Use Reiniciar.";
    renderizar();
    return false;
  }

  if (jogo.gameOverAtivo) {
    jogo.mensagem = `GAME OVER\n${jogo.motivoGameOver}\nUse Reiniciar para tentar novamente.`;
    renderizar();
    return false;
  }

  return true;
}

function podeInteragirCom(objeto) {
  if (objeto === "Ovo" && !jogo.geladeiraAberta && !estaNaMao("Ovo")) {
    return acaoInvalida("Voce esta vendo algum ovo aqui para interagir?");
  }

  if (["Fogao", "Ovo", "Azeite"].includes(objeto) && !temMaoLivre()) {
    return acaoInvalida("Voce precisa de uma mao livre para fazer isso.");
  }

  if (objeto === "Azeite" && estaNaMao("Azeite vazio")) {
    return acaoInvalida("Nao ha mais nada para fazer aqui.");
  }

  if (interacaoJaConcluida(objeto)) {
    return acaoInvalida("Essa acao ja foi feita!");
  }

  if (["Ovo", "Azeite"].includes(objeto) && estaNaMao(objeto)) {
    return true;
  }

  return estaNoLocalCorreto(objeto);
}

function podePegar(item) {
  if (!temMaoLivre()) {
    return acaoInvalida("Voce nao pode pegar esse item. As duas maos estao ocupadas!");
  }

  if (item === "Ovo" && jogo.ovoQuebrado) {
    return acaoInvalida("Voce nao pode pegar o ovo. O ovo ja foi quebrado!");
  }

  if (itemEstaNaBancada(item)) {
    if (jogo.localAtual === ZONAS.BANCADA) return true;
    return acaoInvalida("Esse item esta na bancada!");
  }

  if (itemJaFoiPego(item)) {
    return acaoInvalida("Voce ja pegou esse item!");
  }

  if (!estaNoLocalCorreto(item)) return false;

  if (item === "Frigideira" && !jogo.armarioBaixoAberto) {
    return acaoInvalida("O armario de baixo esta fechado!");
  }

  if (item === "Ovo" && !jogo.geladeiraAberta) {
    return acaoInvalida("A geladeira esta fechada!");
  }

  if (item === "Prato" && !jogo.armarioCimaAberto) {
    return acaoInvalida("O armario de cima esta fechado!");
  }

  if (item === "Garfo" && !jogo.gavetaAberta) {
    return acaoInvalida("A gaveta esta fechada!");
  }

  return true;
}

function podeColocar(item, destino) {
  if (item === "Ovo" && estaNaMao("Ovo quebrado")) {
    // O botao mostra "Ovo", mas a mao guarda "Ovo quebrado".
  } else if (item === "Garfo" && (estaNaMao("Garfo com Ovo Frito") || estaNaMao("Garfo com Ovo Frito Perfeito"))) {
    // Garfo carregando ovo.
  } else if (!estaNaMao(item)) {
    return acaoInvalida("Esse item nao esta na sua mao.");
  }

  if (destino === "Bancada" && jogo.localAtual !== ZONAS.BANCADA) {
    return acaoInvalida("Voce precisa ir ate a Zona da Bancada primeiro!");
  }

  if (item === "Frigideira" && !["Fogao", "Bancada"].includes(destino)) {
    return acaoInvalida("A frigideira deve ir para o fogao ou para a bancada.");
  }

  if (item === "Frigideira" && destino === "Fogao" && jogo.localAtual !== ZONAS.FOGAO) {
    return acaoInvalida("Voce precisa ir ate a Zona do Fogao para colocar a frigideira.");
  }

  if (item === "Azeite" && !["Frigideira", "Bancada"].includes(destino)) {
    return acaoInvalida("O azeite nao deve ser colocado ai!");
  }

  if (item === "Azeite" && destino === "Frigideira") {
    if (!jogo.azeiteAberto) return acaoInvalida("Abra o azeite antes.");
    if (!jogo.frigideiraNoFogao) return acaoInvalida("Nao tem frigideira pronta para receber o azeite.");
    if (jogo.localAtual !== ZONAS.FOGAO) return acaoInvalida("Va ate o fogao para colocar o azeite.");
  }

  if (item === "Ovo" && !["Frigideira", "Prato", "Bancada"].includes(destino)) {
    return acaoInvalida("Esse nao e um bom lugar para colocar um ovo.");
  }

  if (item === "Ovo" && destino === "Bancada" && estaNaMao("Ovo quebrado")) {
    gameOver("Voce colocou o ovo quebrado na bancada. Agora virou arte abstrata e nao jantar.");
    renderizar();
    return false;
  }

  if (item === "Ovo" && destino !== "Bancada" && !jogo.ovoQuebrado) {
    return acaoInvalida("Voce precisa quebrar o ovo antes.");
  }

  if (item === "Ovo" && destino === "Frigideira") {
    if (jogo.localAtual !== ZONAS.FOGAO) return acaoInvalida("Va ate o fogao para colocar o ovo na frigideira.");
    if (!jogo.frigideiraNoFogao) return acaoInvalida("Nao tem frigideira no fogao.");
    if (!jogo.azeiteNaFrigideira) return acaoInvalida("Coloque azeite na frigideira antes do ovo.");
  }

  if (item === "Ovo" && destino === "Prato") {
    if (!["Frito", "Frito Perfeito"].includes(jogo.estadoOvo)) return acaoInvalida("E pra comer cru? Nao, obrigada!");
    if (!jogo.pratoNaBancada) return acaoInvalida("Antes disso, coloque o prato na bancada.");
  }

  if (item === "Sal" && !["Ovo", "Bancada"].includes(destino)) {
    return acaoInvalida("O sal deve ser colocado no ovo ou na bancada.");
  }

  if (item === "Sal" && destino === "Ovo") {
    if (!jogo.ovoNaFrigideira && !jogo.ovoNoPrato) return acaoInvalida("Nao tem ovo para temperar.");
    if (![ZONAS.FOGAO, ZONAS.BANCADA].includes(jogo.localAtual)) return acaoInvalida("Voce precisa estar perto do ovo.");
    if (jogo.estadoOvo === "Queimado") return acaoInvalida("Nem o sal salva esse desastre culinario.");
  }

  if (item === "Garfo" && !["Bancada", "Prato"].includes(destino)) {
    return acaoInvalida("Esse nao e um bom lugar para colocar o garfo.");
  }

  if (item === "Garfo" && destino === "Prato") {
    if (!estaNaMao("Garfo com Ovo Frito") && !estaNaMao("Garfo com Ovo Frito Perfeito")) {
      return acaoInvalida("O garfo precisa estar carregando o ovo frito.");
    }
    if (!jogo.pratoNaBancada) return acaoInvalida("Antes disso, coloque o prato na bancada.");
  }

  if (item === "Prato" && destino !== "Bancada") {
    return acaoInvalida("O prato deve ser colocado na bancada.");
  }

  return true;
}

function aplicarEfeitoDeColocar(item, destino) {
  if (destino === "Bancada") {
    colocarItemNaBancada(item);
    return;
  }

  if (item === "Frigideira" && destino === "Fogao") {
    jogo.frigideiraNoFogao = true;
    removerDaMao("Frigideira");
    jogo.mensagem = "A frigideira foi colocada no fogao!";
  }

  if (item === "Azeite" && destino === "Frigideira") {
    jogo.azeiteNaFrigideira = true;
    substituirNaMao("Azeite", "Azeite vazio");
    jogo.mensagem = "O azeite foi colocado na frigideira!";
  }

  if (item === "Ovo" && destino === "Frigideira") {
    jogo.ovoNaFrigideira = true;
    jogo.conteudoOvoDisponivel = false;
    substituirNaMao("Ovo quebrado", "Casca de ovo");

    if (estadoDoAzeite() === "queimado") {
      jogo.estadoOvo = "Queimado";
      jogo.mensagem = "O ovo caiu em azeite queimado!";
      return;
    }

    mudarEstadoOvo("Cru");
    jogo.ovoEntrouComFogaoLigado = jogo.fogaoLigado;
    fritarOvo();
  }

  if (item === "Ovo" && destino === "Prato") {
    jogo.ovoNoPrato = true;
    jogo.mensagem = "O ovo foi colocado no prato!";
  }

  if (item === "Sal" && destino === "Ovo") {
    jogo.salNoOvo = true;
    substituirNaMao("Sal", "Sal vazio");
    atualizarEstadoDoOvo();
    jogo.mensagem = "O ovo foi temperado com sal!";
  }

  if (item === "Garfo" && destino === "Prato") {
    colocarOvoFritoNoPratoComGarfo();
  }
}

function receitaCompleta() {
  if (!jogo.frigideiraNoFogao) return falhaReceita("A frigideira nao foi colocada no fogao!");
  if (!jogo.azeiteNaFrigideira) return falhaReceita("O azeite nao foi colocado na frigideira!");
  if (jogo.fogaoLigado) return falhaReceita("O fogao esta ligado!");
  if (!["Frito", "Frito Perfeito"].includes(jogo.estadoOvo)) return falhaReceita("O ovo ainda nao esta frito!");
  if (!jogo.pratoNaBancada) return falhaReceita("O prato ainda nao foi colocado na bancada!");
  if (!jogo.ovoNoPrato) return falhaReceita("O ovo ainda nao foi colocado no prato!");
  return true;
}

function falhaReceita(mensagem) {
  jogo.mensagem = mensagem;
  return false;
}

function registrarAcao(acao, resultado) {
  jogo.totalAcoes++;
  registrarTempo(acao);
  jogo.historico.push(`${acao} -> ${resultado}`);
  renderizar();
}

function acaoInvalida(mensagem) {
  jogo.totalAcoesInvalidas++;
  jogo.mensagem = mensagem;
  renderizar();
  return false;
}

function registrarTempo(acao) {
  const tempo = tempoDaAcao(acao);
  jogo.tempoTotal += tempo;

  if (jogo.fogaoLigado) {
    jogo.tempoFogaoLigado += tempo;
  }

  if (jogo.ovoNaFrigideira && jogo.fogaoLigado) {
    jogo.tempoOvoNaFrigideira += tempo;
  }

  if (verificarGameOverPorQueima()) return;

  atualizarEstadoDoOvo();
}

function tempoDaAcao(acao) {
  if (acao === "Ir ate") return 30;
  if (acao === "Interagir com") return 15;
  if (acao === "Pegar") return 10;
  if (acao === "Colocar") return 15;
  return 0;
}

function estadoDoAzeite() {
  if (!jogo.azeiteNaFrigideira) return "sem azeite";
  if (jogo.tempoFogaoLigado > 445) return "queimado";
  if (!jogo.fogaoLigado) return "frio";
  if (jogo.tempoFogaoLigado <= 145) return "frio";
  if (jogo.tempoFogaoLigado <= 445) return "quente";
  return "queimado";
}

function atualizarEstadoDoOvo() {
  if (!jogo.ovoNaFrigideira) return;

  if (jogo.estadoOvo === "Queimado") return;

  if (estadoDoAzeite() === "queimado" || jogo.tempoOvoNaFrigideira > 300) {
  if (jogo.estadoOvo !== "Queimado") {
    jogo.estadoOvo = "Queimado";
    gameOver("O cheiro de queimado tomou conta da cozinha!\nO ovo queimou.");
  }
  return;
}

  if (jogo.tempoOvoNaFrigideira < 140) {
    jogo.estadoOvo = "Cru";
    return;
  }

  if (jogo.salNoOvo && jogo.ovoEntrouComFogaoLigado) {
    jogo.estadoOvo = "Frito Perfeito";
  } else {
    jogo.estadoOvo = "Frito";
  }
}

function fritarOvo() {
  atualizarEstadoDoOvo();
}

function verificarGameOverPorQueima() {
  if (!jogo.azeiteNaFrigideira || !jogo.fogaoLigado) return false;

  if (jogo.ovoNaFrigideira && jogo.tempoOvoNaFrigideira > 300) {
    jogo.estadoOvo = "Queimado";
    return gameOver("O cheiro de queimado tomou conta da cozinha!\nO ovo queimou.");
  }

  if (jogo.tempoFogaoLigado > 445) {
    if (jogo.ovoNaFrigideira) {
      jogo.estadoOvo = "Queimado";
      return gameOver("O cheiro de queimado tomou conta da cozinha!\nO ovo queimou junto com o azeite.");
    }

    return gameOver("O cheiro de queimado tomou conta da cozinha!\nO azeite queimou.");
  }

  return false;
}

function mudarEstadoOvo(novoEstado) {
  const transicoes = {
    Inteiro: ["Quebrado"],
    Quebrado: ["Cru"],
    Cru: ["Frito"],
    Frito: ["Frito Perfeito"],
  };

  if (transicoes[jogo.estadoOvo]?.includes(novoEstado)) {
    jogo.estadoOvo = novoEstado;
    return true;
  }

  return false;
}

function podePegarOvoFritoComGarfo() {
  if (jogo.localAtual !== ZONAS.FOGAO) return acaoInvalida("Meus bracos nao esticam ate la.");
  if (!estaNaMao("Garfo")) return acaoInvalida("Quem pega ovo frito em oleo fervente com a mao?");
  if (!["Frito", "Frito Perfeito"].includes(jogo.estadoOvo)) return acaoInvalida("Algo de errado nao esta certo!");
  return true;
}

function pegarOvoFritoComGarfo() {
  if (jogo.estadoOvo === "Frito Perfeito") {
    substituirNaMao("Garfo", "Garfo com Ovo Frito Perfeito");
  } else {
    substituirNaMao("Garfo", "Garfo com Ovo Frito");
  }

  jogo.ovoNaFrigideira = false;
  jogo.mensagem = "Voce pegou o ovo com o garfo!";
}

function colocarOvoFritoNoPratoComGarfo() {
  if (estaNaMao("Garfo com Ovo Frito Perfeito")) {
    substituirNaMao("Garfo com Ovo Frito Perfeito", "Garfo");
    jogo.ovoNoPrato = true;
    jogo.mensagem = "O ovo frito perfeito foi colocado no prato!";
    return;
  }

  if (estaNaMao("Garfo com Ovo Frito")) {
    substituirNaMao("Garfo com Ovo Frito", "Garfo");
    jogo.ovoNoPrato = true;
    jogo.mensagem = "O ovo foi colocado no prato!";
    return;
  }

  acaoInvalida("O garfo nao esta carregando o ovo frito.");
}

function descartarResiduos() {
  if (verificarGameOverDescarte(jogo.mao1) || verificarGameOverDescarte(jogo.mao2)) return;

  let descartou = false;

  if (ehResiduo(jogo.mao1)) {
    jogo.mensagem = `${jogo.mao1} foi descartado!`;
    jogo.mao1 = "";
    descartou = true;
  }

  if (ehResiduo(jogo.mao2)) {
    jogo.mensagem += `\n${jogo.mao2} foi descartado!`;
    jogo.mao2 = "";
    descartou = true;
  }

  if (!descartou) {
    acaoInvalida("Nao ha residuos para descartar.");
  }
}

function verificarGameOverDescarte(item) {
  if (item === "Ovo") return gameOver("Voce jogou o unico ovo disponivel no lixo.");
  if (item === "Ovo quebrado") return gameOver("Voce descartou o ovo antes de cozinha-lo!");
  if (item === "Frigideira") return gameOver("Voce jogou a frigideira no lixo!");
  if (item === "Azeite" && !jogo.azeiteNaFrigideira) return gameOver("Voce jogou o azeite fora antes de usar!");
  if (item === "Prato" && !jogo.ovoNoPrato) return gameOver("Voce jogou o prato fora antes de servir o ovo!");
  if (item === "Garfo" && !jogo.ovoNoPrato) return gameOver("Voce jogou o garfo fora antes de usar!");
  return false;
}

function gameOver(motivo) {
  jogo.gameOverAtivo = true;
  jogo.motivoGameOver = motivo;
  jogo.mensagem = `GAME OVER\n${motivo}\nUse Reiniciar para tentar novamente.`;
  return true;
}

function ehResiduo(item) {
  return ["Casca de ovo", "Azeite vazio", "Sal vazio"].includes(item);
}

function estaNoLocalCorreto(objeto) {
  const regras = {
    Geladeira: ZONAS.GELADEIRA,
    Ovo: ZONAS.GELADEIRA,
    Fogao: ZONAS.FOGAO,
    "Armario de Baixo": ZONAS.ARMARIO,
    "Armario de Cima": ZONAS.ARMARIO,
    Gaveta: ZONAS.ARMARIO,
    Lixo: ZONAS.LIXO,
    Frigideira: ZONAS.ARMARIO,
    Prato: ZONAS.ARMARIO,
    Garfo: ZONAS.ARMARIO,
    Azeite: ZONAS.ARMARIO,
    Sal: ZONAS.ARMARIO,
  };

  const localNecessario = regras[objeto];

  if (localNecessario && jogo.localAtual !== localNecessario) {
    return acaoInvalida(`Voce precisa ir ate ${localNecessario} primeiro!`);
  }

  return true;
}

function interacaoJaConcluida(objeto) {
  if (objeto === "Azeite" && jogo.azeiteAberto) return true;
  if (objeto === "Ovo" && jogo.ovoQuebrado) return true;
  return false;
}

function temMaoLivre() {
  return jogo.mao1 === "" || jogo.mao2 === "";
}

function estaNaMao(item) {
  return jogo.mao1 === item || jogo.mao2 === item;
}

function colocarNaMao(item) {
  if (jogo.mao1 === "") {
    jogo.mao1 = item;
  } else if (jogo.mao2 === "") {
    jogo.mao2 = item;
  }
}

function removerDaMao(item) {
  if (jogo.mao1 === item) jogo.mao1 = "";
  else if (jogo.mao2 === item) jogo.mao2 = "";
}

function substituirNaMao(antigo, novo) {
  if (jogo.mao1 === antigo) jogo.mao1 = novo;
  else if (jogo.mao2 === antigo) jogo.mao2 = novo;
}

function itemJaFoiPego(item) {
  const chave = `pegou${item}`;
  return Boolean(jogo[chave]);
}

function marcarItemComoPego(item) {
  const chave = `pegou${item}`;
  jogo[chave] = true;

  if (itemEstaNaBancada(item)) {
    removerItemDaBancada(item);
  }
}

function itemEstaNaBancada(item) {
  return Boolean(jogo[chaveBancada(item)]);
}

function removerItemDaBancada(item) {
  jogo[chaveBancada(item)] = false;
}

function colocarItemNaBancada(item) {
  jogo[chaveBancada(item)] = true;
  removerDaMao(item);
  jogo.mensagem = `${item} foi colocado na bancada!`;
}

function chaveBancada(item) {
  const mapa = {
    Ovo: "ovoNaBancada",
    Prato: "pratoNaBancada",
    Garfo: "garfoNaBancada",
    Frigideira: "frigideiraNaBancada",
    Azeite: "azeiteNaBancada",
    Sal: "salNaBancada",
  };

  return mapa[item];
}

function mensagemEstadoAberto(objeto, aberto) {
  jogo.mensagem = `${objeto} agora esta ${aberto ? "aberto" : "fechado"}!`;
}

function calcularPontuacao() {
  let pontos = 134;
  pontos -= jogo.totalAcoes;
  pontos -= jogo.totalAcoesInvalidas * 2;

  if (jogo.estadoOvo === "Frito Perfeito") pontos += 20;
  else if (jogo.estadoOvo === "Frito") pontos += 10;

  return Math.max(0, pontos);
}

function calcularRanking(pontos) {
  if (pontos > 120) return "Parabens, nem o DEV previu essa rota!";
  if (pontos === 120) return "Run Perfeita";
  if (pontos >= 113) return "Ovo Digno";
  if (pontos >= 90) return "Sobreviveu";
  if (pontos >= 50) return "Nao passou fome";
  if (pontos >= 1) return "Comeu chorando";
  return "Aline pediu delivery imaginario";
}

function statusAscii(texto, aberto) {
  const classe = aberto ? "aberto" : "fechado";
  return `<span class="${classe}">${texto}</span>`;
}

function destacarZona(texto, zona) {
  if (jogo.localAtual === zona) {
    return `<span class="zona-atual">${texto}</span>`;
  }

  return texto;
}




function asciiCozinha() {
  const geladeira = destacarZona(
  jogo.geladeiraAberta
    ? statusAscii("[ GELADEIRA ABERTA  ]", true)
    : statusAscii("[ GELADEIRA FECHADA ]", false),
  ZONAS.GELADEIRA
);


  const gaveta = destacarZona(
  jogo.gavetaAberta
    ? statusAscii("[ GAVETA ABERTA  ]", true)
    : statusAscii("[ GAVETA FECHADA ]", false),
  ZONAS.ARMARIO
);

const armbaixo = destacarZona(
  jogo.armarioBaixoAberto
    ? statusAscii("[ ARMARIO BAIXO ABERTO  ]", true)
    : statusAscii("[ ARMARIO BAIXO FECHADO ]", false),
  ZONAS.ARMARIO
);

const armcima = destacarZona(
  jogo.armarioCimaAberto
    ? statusAscii("[ ARMARIO CIMA ABERTO  ]", true)
    : statusAscii("[ ARMARIO CIMA FECHADO ]", false),
  ZONAS.ARMARIO
);


const fogao = destacarZona(

jogo.fogaoLigado
  ? statusAscii("[ FOGAO LIGADO  ]", true)
  : statusAscii("[ FOGAO DESLIG. ]", false),
  ZONAS.FOGAO
);
  const frigideira = jogo.frigideiraNoFogao ? `(${estadoFrigideira()})` : "(Vazio)";
  const bancada = itensNaBancada().join(", ") || "vazia";

  const bancadaTexto = destacarZona(
  `BANCADA: ${bancada.padEnd(45, " ")}`,
  ZONAS.BANCADA
);

const lixo = destacarZona(
  "      LIXO         ",
  ZONAS.LIXO
);



  return `
DEVPLAY - FRITAR OVO

+------------------------+       +----------------------+    
| ${geladeira}  |       | ${fogao}    |
|                        |       | ${frigideira.padEnd(20, " ")} |    
+------------------------+       +----------------------+    
                                                          
+----------------------------+   +-------------------+
|  ${armcima}  |   |${lixo}|
|                            |   +-------------------+
| ${armbaixo}  |   
|                            |
|    ${gaveta}      |
|                            |
+----------------------------+



+-------------------------------------------------------+      
| ${bancadaTexto}|      
+-------------------------------------------------------+      
`;
}

function estadoFrigideira() {
  if (jogo.ovoNaFrigideira) return `ovo ${jogo.estadoOvo}`;
  if (jogo.azeiteNaFrigideira) return `azeite ${estadoDoAzeite()}`;
  return "Frigideira Vazia";
}

function itensNaBancada() {
  return ITENS.filter(itemEstaNaBancada);
}

function corStatus(texto, classe) {
  return `<span class="${classe}">${texto}</span>`;
}

function classeDoOvo() {
  if (jogo.estadoOvo === "Frito Perfeito") return "perfeito";
  if (jogo.estadoOvo === "Frito") return "bom";
  if (jogo.estadoOvo === "Queimado") return "ruim";
  if (jogo.estadoOvo === "Cru") return "alerta";
  return "neutro";
}

function classeDaFrigideira() {
  const estado = jogo.frigideiraNoFogao ? estadoFrigideira() : "guardada";

  if (estado.includes("quente")) return "bom";
  if (estado.includes("frio")) return "alerta";
  if (estado.includes("Queimado") || estado.includes("queimado")) return "ruim";
  if (estado.includes("Frito Perfeito")) return "perfeito";
  if (estado.includes("Frito")) return "bom";

  return "neutro";
}

function renderizarGameOverModal() {
  if (!jogo.gameOverAtivo) {
    esconderGameOverModal();
    return;
  }

  el.gameOverTexto.textContent = `${jogo.motivoGameOver}\n\nClique em Reiniciar para tentar novamente.`;
  el.gameOverModal.classList.remove("escondido");
}

function mostrarTela(nomeTela) {
  document.querySelector("#tela-inicial").classList.add("escondido");
  document.querySelector("#tela-tutorial").classList.add("escondido");
  document.querySelector("#tela-jogo").classList.add("escondido");
  

  document.querySelector(`#${nomeTela}`).classList.remove("escondido");
}

function renderizar() {
  el.visual.innerHTML = asciiCozinha();
  el.status.innerHTML = [

    
    `LOCAL: ${jogo.localAtual || "Nenhum"}`,
    //"================================",
    `MAO 1: ${jogo.mao1 || "vazia"}`,
    `MAO 2: ${jogo.mao2 || "vazia"}`,
    "================================",

    corStatus(
    `OVO: ${jogo.estadoOvo}`,
    classeDoOvo()
    ),
    `TEMPO OVO: ${jogo.tempoOvoNaFrigideira}s`,
    //"================================",

    corStatus(
    `FOGAO: ${jogo.fogaoLigado ? "ligado" : "desligado"}`,
    jogo.fogaoLigado ? "ligado" : "desligado"
    ),
    `TEMPO FOGAO: ${jogo.tempoFogaoLigado}s`,
    "================================",

    corStatus(
      `FRIGIDEIRA: ${jogo.frigideiraNoFogao ? estadoFrigideira() : "guardada"}`,
      classeDaFrigideira()
    ),
    //"================================",

    //`TEMPO TOTAL: ${jogo.tempoTotal}s`,
    //`ACOES: ${jogo.totalAcoes}`,
    //`INVALIDAS: ${jogo.totalAcoesInvalidas}`,
  ].join("\n");

  el.mensagem.textContent = jogo.mensagem;
  renderizarAcoes();
  renderizarHistorico();
  renderizarGameOverModal();
}



function esconderGameOverModal() {
  el.gameOverModal.classList.add("escondido");
}

/*MENU DE AÇÕES*/ 
  /*el.acoes.innerHTML = "";
  el.submenu.innerHTML = "";

  if (jogo.tela === "inicio") {
    botao(el.acoes, "Comecar", iniciarJogo);
    botao(el.acoes, "Tutorial", mostrarTutorial);
    //botao(el.acoes, "Encerrar", encerrarJogo, "danger");
    return;
  }

  if (jogo.tela === "tutorial") {
    botao(el.acoes, "Comecar", iniciarJogo);
    botao(el.acoes, "Voltar", () => {
      jogo.tela = "inicio";
      jogo.mensagem = "Ola, bem-vindo ao jogo DevPlay - Fritar Ovo!";
      renderizar();
    });
    return;
  }

  if (jogo.tela === "encerrado") {
    botao(el.acoes, "Reiniciar", reiniciarJogo);
    return;
  }

  botao(el.acoes, "Ir ate", () => menuLista("Ir ate", Object.values(ZONAS), irAte));
  botao(el.acoes, "Interagir com", () => menuLista("Interagir com", INTERACOES, interagirCom));
  botao(el.acoes, "Pegar", () => menuLista("Pegar", ITENS, pegar));
  botao(el.acoes, "Colocar", menuColocar);
  botao(el.acoes, "Finalizar", finalizarJogo);
  botao(el.acoes, "Reiniciar", reiniciarJogo);*/

  function renderizarAcoes() {
  el.acoes.innerHTML = "";
  el.submenu.innerHTML = "";

  const grupoPrincipal = document.createElement("div");
  grupoPrincipal.className = "grupo-acoes";

  const grupoSistema = document.createElement("div");
  grupoSistema.className = "grupo-sistema";

  botao(
    grupoPrincipal,
    "Ir ate",
    () => menuLista("Ir ate", Object.values(ZONAS), irAte),
    menuAtivo === "Ir ate" ? "ativo" : ""
  );

  botao(
    grupoPrincipal,
    "Interagir com",
    () => menuLista("Interagir com", INTERACOES, interagirCom),
    menuAtivo === "Interagir com" ? "ativo" : ""
  );

  botao(
    grupoPrincipal,
    "Pegar",
    () => menuLista("Pegar", ITENS, pegar),
    menuAtivo === "Pegar" ? "ativo" : ""
  );

  botao(
    grupoPrincipal,
    "Colocar",
    menuColocar,
    menuAtivo === "Colocar" ? "ativo" : ""
  );

  botao(grupoSistema, "Finalizar", finalizarJogo, "finalizar");
  botao(grupoSistema, "Reiniciar", reiniciarJogo, "reiniciar");

  el.acoes.appendChild(grupoPrincipal);
  el.acoes.appendChild(grupoSistema);
}




function menuLista(titulo, opcoes, callback) {
  menuAtivo = titulo;

  renderizarAcoes();

  el.submenu.innerHTML = `<strong>${titulo}</strong><br />`;

  opcoes.forEach((opcao) => {
    botao(el.submenu, opcao, () => {
      callback(opcao);
      menuAtivo = "";
    });
  });
}

function menuColocar() {
  menuAtivo = "Colocar";

  renderizarAcoes();

  el.submenu.innerHTML = "<strong>Colocar: escolha o item</strong><br />";

  ITENS.forEach((item) => {
    botao(el.submenu, item, () => {
      el.submenu.innerHTML = `<strong>Colocar ${item} onde?</strong><br />`;

      DESTINOS.forEach((destino) => {
        botao(el.submenu, destino, () => {
          colocar(item, destino);
          menuAtivo = "";
        });
      });
    });
  });
}


/*COMEÇO HISTORICO*/

/*function renderizarHistorico() {
  if (jogo.historico.length === 0) {
    el.historico.textContent = "HISTORICO:\nNenhuma acao registrada.";
    return;
  }

  el.historico.textContent = "HISTORICO:\n" + jogo.historico.map((acao, index) => `${index + 1}. ${acao}`).join("\n");
}*/

function renderizarHistorico() {
  // O historico agora abre pelo botao do header.
}

function abrirHistoricoModal() {
  el.historicoTexto.textContent = textoHistorico();
  el.historicoModal.classList.remove("escondido");
}

function fecharHistoricoModal() {
  el.historicoModal.classList.add("escondido");
}

function abrirCozinhaModal() {
  el.cozinhaModal.classList.remove("escondido");
}

function fecharCozinhaModal() {
  el.cozinhaModal.classList.add("escondido");
}

function textoHistorico() {
  if (jogo.historico.length === 0) {
    return "Nenhuma acao registrada.";
  }

  return jogo.historico
    .map((acao, index) => `${index + 1}. ${acao}`)
    .join("\n");
}

function imprimirHistoricoTxt() {
  const conteudo = [
    "DEVPLAY - FRITAR OVO",
    "HISTORICO DE INSTRUCOES",
    "",
    textoHistorico(),
    "",
    `Pontuacao: ${jogo.pontuacaoFinal}`,
    `Ranking: ${jogo.rankingFinal || "Ainda nao finalizado"}`,
  ].join("\n");

  const arquivo = new Blob([conteudo], {
    type: "text/plain;charset=utf-8",
  });

  const link = document.createElement("a");
  link.href = URL.createObjectURL(arquivo);
  link.download = "historico-devplay.txt";
  link.click();

  URL.revokeObjectURL(link.href);
}

/*FIM HISTORICO*/ 

function botao(container, texto, onClick, classe = "") {
  const button = document.createElement("button");
  button.textContent = texto;
  button.type = "button";
  button.className = classe;
  button.addEventListener("click", onClick);
  container.appendChild(button);
}

renderizar();
