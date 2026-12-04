// Lista com as 8 travas do cofre em ordem crescente de dificuldade
const DESAFIOS = [
  {
    nivel: "Trava 1: Aquecimento no Cofre",
    conta: "7 + 5 = ?",
    respostaCerta: 12,
    opcoes: [11, 12, 13, 14],
    explicacao: "Juntando 7 moedas com mais 5 moedas, temos exatamente 12."
  },
  {
    nivel: "Trava 2: Retirada no Caixa",
    conta: "15 - 6 = ?",
    respostaCerta: 9,
    opcoes: [8, 9, 10, 11],
    explicacao: "Se você tem 15 e tira 6, sobram 9 (pois 9 + 6 = 15)."
  },
  {
    nivel: "Trava 3: Somando Dezenas",
    conta: "24 + 18 = ?",
    respostaCerta: 42,
    opcoes: [32, 40, 42, 44],
    explicacao: "Somamos 20 + 10 = 30 e 4 + 8 = 12. Juntando tudo: 30 + 12 = 42."
  },
  {
    nivel: "Trava 4: Diferença no Saldo",
    conta: "50 - 23 = ?",
    respostaCerta: 27,
    opcoes: [23, 27, 33, 37],
    explicacao: "Tirando 20 de 50 ficam 30; tirando mais 3, chegamos em 27."
  },
  {
    nivel: "Trava 5: Descobrindo o Valor",
    conta: "19 + ? = 35",
    respostaCerta: 16,
    opcoes: [14, 15, 16, 17],
    explicacao: "Para saber quanto falta de 19 até 35, fazemos 35 - 19 = 16."
  },
  {
    nivel: "Trava 6: Abaixo de Zero",
    conta: "4 - 9 = ?",
    respostaCerta: -5,
    opcoes: [-13, -5, 5, 13],
    explicacao: "Você tinha 4, mas gastou 9. Zerou os 4 e ainda ficou devendo 5 (-5)."
  },
  {
    nivel: "Trava 7: Saindo do Negativo",
    conta: "-6 + 10 = ?",
    respostaCerta: 4,
    opcoes: [-16, -4, 4, 16],
    explicacao: "Você devia 6 e depositou 10. Pagou os 6 e ainda sobraram 4 positivos."
  },
  {
    nivel: "Trava 8: O Segredo Final",
    conta: "-8 - 4 = ?",
    respostaCerta: -12,
    opcoes: [-12, -4, 4, 12],
    explicacao: "Você já devia 8 e tirou mais 4. As duas dívidas se juntam: -12."
  }
];

// Variáveis que guardam o estado atual da partida
let travaAtual = 0;
let vidasRestantes = 3;
let pontos = 0;
let travasAbertas = 0;
let tempoInicio = 0;
let jogoEncerrado = false;

// Pegando os elementos da tela (HTML) para poder mudar textos e botões
const telaInicio = document.getElementById("tela-inicio");
const telaJogo = document.getElementById("tela-jogo");
const telaFim = document.getElementById("tela-fim");

const textoTrava = document.getElementById("texto-trava");
const textoVidas = document.getElementById("texto-vidas");
const textoPontos = document.getElementById("texto-pontos");
const barraTravas = document.getElementById("barra-travas");

const textoContexto = document.getElementById("texto-contexto");
const textoConta = document.getElementById("texto-conta");
const gradeOpcoes = document.getElementById("grade-opcoes");

const caixaFeedback = document.getElementById("caixa-feedback");
const textoFeedback = document.getElementById("texto-feedback");
const botaoProximo = document.getElementById("botao-proximo");

const tituloFinal = document.getElementById("titulo-final");
const textoEmblemaFinal = document.getElementById("texto-emblema-final");
const mensagemFinal = document.getElementById("mensagem-final");
const pontosFinais = document.getElementById("pontos-finais");
const travasFinais = document.getElementById("travas-finais");

const botaoTema = document.getElementById("botao-tema");
const botaoComecar = document.getElementById("botao-comecar");
const botaoReiniciar = document.getElementById("botao-reiniciar");

// Cria os 8 pinos visuais que mostram o avanço no cofre
function desenharBarraTravas() {
  barraTravas.innerHTML = "";
  for (let i = 0; i < DESAFIOS.length; i++) {
    const pino = document.createElement("div");
    pino.className = "pino-trava";
    if (i < travasAbertas) {
      pino.classList.add("aberta");
    } else if (i === travaAtual && !jogoEncerrado) {
      pino.classList.add("atual");
    }
    barraTravas.appendChild(pino);
  }
}

// Atualiza os números lá no topo (trava, tentativas e pontos)
function atualizarPainelStatus() {
  const numeroExibido = Math.min(travaAtual + 1, DESAFIOS.length);
  textoTrava.textContent = `${numeroExibido} de ${DESAFIOS.length}`;
  textoVidas.textContent = vidasRestantes;
  textoPontos.textContent = pontos;
  desenharBarraTravas();
}

// Inicia ou reinicia uma partida do zero
function iniciarJogo() {
  travaAtual = 0;
  vidasRestantes = 3;
  pontos = 0;
  travasAbertas = 0;
  jogoEncerrado = false;
  tempoInicio = Date.now();

  telaInicio.classList.add("escondido");
  telaFim.classList.add("escondido");
  telaJogo.classList.remove("escondido");

  carregarTrava();
  notificarAlturaPortal();
}

// Mostra a conta e os 4 botões da trava atual
function carregarTrava() {
  const desafio = DESAFIOS[travaAtual];
  atualizarPainelStatus();

  textoContexto.textContent = desafio.nivel;
  textoConta.textContent = desafio.conta;
  caixaFeedback.classList.add("escondido");
  gradeOpcoes.innerHTML = "";

  // Mistura um pouco a ordem dos botões para não ficar sempre no mesmo lugar
  const opcoesMisturadas = [...desafio.opcoes].sort(() => Math.random() - 0.5);

  opcoesMisturadas.forEach((numero) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "botao-opcao";
    botao.textContent = numero;
    botao.addEventListener("click", () => verificarResposta(numero, botao));
    gradeOpcoes.appendChild(botao);
  });

  notificarAlturaPortal();
}

// Confere se o número clicado abre a trava ou dispara o erro
function verificarResposta(numeroEscolhido, botaoClicado) {
  const desafio = DESAFIOS[travaAtual];
  const todosBotoes = gradeOpcoes.querySelectorAll("button");

  // Trava os botões para evitar cliques duplos
  todosBotoes.forEach((btn) => {
    btn.disabled = true;
    if (Number(btn.textContent) === desafio.respostaCerta) {
      btn.classList.add("correto");
    }
  });

  caixaFeedback.classList.remove("escondido", "acerto", "erro");

  if (numeroEscolhido === desafio.respostaCerta) {
    // Jogador acertou a conta
    pontos += 100;
    travasAbertas += 1;
    caixaFeedback.classList.add("acerto");
    textoFeedback.textContent = `Trava aberta! ${desafio.explicacao}`;

    if (travasAbertas === DESAFIOS.length) {
      botaoProximo.textContent = "Abrir Porta do Cofre";
    } else {
      botaoProximo.textContent = "Próxima Trava";
    }
  } else {
    // Jogador errou a conta
    botaoClicado.classList.add("errado");
    vidasRestantes -= 1;
    caixaFeedback.classList.add("erro");
    textoFeedback.textContent = `Alarme tocou! A resposta certa era ${desafio.respostaCerta}. ${desafio.explicacao}`;

    if (vidasRestantes <= 0) {
      botaoProximo.textContent = "Ver Resultado";
    } else {
      botaoProximo.textContent = "Tentar Próxima Trava";
    }
  }

  atualizarPainelStatus();
  notificarAlturaPortal();
}

// Decide se avança para a próxima trava ou encerra o jogo
function avancarEtapa() {
  if (vidasRestantes <= 0) {
    finalizarJogo(false);
    return;
  }

  travaAtual += 1;

  if (travaAtual >= DESAFIOS.length) {
    finalizarJogo(true);
  } else {
    carregarTrava();
  }
}

// Mostra a tela final e envia a pontuação para o portal
function finalizarJogo(venceu) {
  jogoEncerrado = true;
  desenharBarraTravas();

  telaJogo.classList.add("escondido");
  telaFim.classList.remove("escondido");

  if (venceu) {
    tituloFinal.textContent = "Parabéns! Cofre Aberto!";
    textoEmblemaFinal.textContent = "ABERTO!";
    mensagemFinal.textContent =
      "Você dominou todas as contas de adição e subtração e descobriu os tesouros do Banco Antigo!";
  } else {
    tituloFinal.textContent = "O Alarme Disparou!";
    textoEmblemaFinal.textContent = "BLOQUEADO";
    mensagemFinal.textContent =
      "Suas 3 tentativas acabaram, mas cada erro ajuda a treinar. Tente novamente para abrir o cofre!";
  }

  pontosFinais.textContent = pontos;
  travasFinais.textContent = `${travasAbertas} de ${DESAFIOS.length}`;

  const tempoEmMs = Date.now() - tempoInicio;
  const maximoPontos = DESAFIOS.length * 100;

  // Avisa o portal da escola que a partida terminou
  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: pontos,
      maxScore: maximoPontos,
      timeMs: tempoEmMs,
      detail: { jogo: "o-segredo-do-banco-antigo" }
    },
    "*"
  );

  notificarAlturaPortal();
}

// Alterna entre tema claro e tema escuro
function aplicarTema(tema) {
  if (tema === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    botaoTema.textContent = "Tema Claro";
  } else {
    document.documentElement.removeAttribute("data-theme");
    botaoTema.textContent = "Tema Escuro";
  }
}

botaoTema.addEventListener("click", () => {
  const estaEscuro = document.documentElement.getAttribute("data-theme") === "dark";
  aplicarTema(estaEscuro ? "light" : "dark");
});

botaoComecar.addEventListener("click", iniciarJogo);
botaoProximo.addEventListener("click", avancarEtapa);
botaoReiniciar.addEventListener("click", iniciarJogo);

// --- Integração obrigatória com o portal escolar ---

// Informa ao portal a altura atual do jogo para evitar barras de rolagem cortadas
function notificarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage(
    {
      type: "vrgame:resize",
      height: altura
    },
    "*"
  );
}

// Escuta comandos de tema ou tela cheia vindos do portal
window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme" && dados.theme) {
    aplicarTema(dados.theme);
  }

  if (dados.type === "vrgame:fullscreen") {
    notificarAlturaPortal();
  }
});

// Atualiza a altura sempre que o tamanho da janela mudar
window.addEventListener("resize", notificarAlturaPortal);

// Inicializa a barra visual e avisa o portal que o jogo carregou
desenharBarraTravas();
window.parent.postMessage({ type: "vrgame:ready" }, "*");
notificarAlturaPortal();