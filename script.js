import { aleatorio, nome } from './aleatorio.js';
import { perguntas } from './perguntas.js';

const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultados = document.querySelector(".caixa-resultado"); // corrigido aqui (singular)
const textoResultado = document.querySelector(".texto-resultado");
const botaoJogarNovamente = document.querySelector(".novamente-btn");
const botaoIniciar = document.querySelector(".iniciar-btn");
const telaInicial = document.querySelector(".tela-inicial");

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

// Adiciona evento uma vez só
botaoIniciar.addEventListener('click', iniciaJogo);
botaoJogarNovamente.addEventListener('click', jogaNovamente);

function iniciaJogo() {
  atual = 0;
  historiaFinal = "";
  telaInicial.style.display = 'none';

  // Esconde resultado, mostra perguntas e alternativas
  caixaPerguntas.classList.add("mostrar");
  caixaAlternativas.classList.add("mostrar");
  caixaResultados.classList.remove("mostrar");

  mostraPergunta();
}

function mostraPergunta() {
  if (atual >= perguntas.length) {
    mostraResultado();
    return;
  }
  perguntaAtual = perguntas[atual];
  caixaPerguntas.textContent = perguntaAtual.enunciado;
  caixaAlternativas.textContent = "";
  mostraAlternativas();
}

function mostraAlternativas() {
  for (const alternativa of perguntaAtual.alternativas) {
    const botaoAlternativa = document.createElement("button");
    botaoAlternativa.textContent = alternativa.texto;
    botaoAlternativa.addEventListener("click", () => respostaSelecionada(alternativa));
    caixaAlternativas.appendChild(botaoAlternativa);
  }
}

function respostaSelecionada(opcaoSelecionada) {
  // Se afirmacao for string, use direto; se for array, use aleatorio
  let afirmacaoTexto = "";
  if (Array.isArray(opcaoSelecionada.afirmacao)) {
    afirmacaoTexto = aleatorio(opcaoSelecionada.afirmacao);
  } else {
    afirmacaoTexto = opcaoSelecionada.afirmacao;
  }

  historiaFinal += afirmacaoTexto + " ";
  if (opcaoSelecionada.proxima !== undefined) {
    atual = opcaoSelecionada.proxima;
    mostraPergunta();
  } else {
    mostraResultado();
  }
}

function mostraResultado() {
  caixaPerguntas.textContent = `Vitória, ${nome}!`;
  textoResultado.textContent = historiaFinal;
  caixaAlternativas.textContent = "";

  // Mostra resultado, esconde perguntas e alternativas
  caixaResultados.classList.add("mostrar");
  caixaPerguntas.classList.remove("mostrar");
  caixaAlternativas.classList.remove("mostrar");
}

function jogaNovamente() {
  atual = 0;
  historiaFinal = "";
  caixaResultados.classList.remove("mostrar");
  telaInicial.style.display = 'block'; // Volta para tela inicial
  caixaPerguntas.classList.remove("mostrar");
  caixaAlternativas.classList.remove("mostrar");
}

function substituiNome() {
  for (const pergunta of perguntas) {
    pergunta.enunciado = pergunta.enunciado.replace(/você/g, nome);
  }
}
substituiNome();
