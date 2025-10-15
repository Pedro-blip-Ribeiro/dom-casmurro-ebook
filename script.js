// Pega um elemento do documento html pelo id, e o armazena na variável
const botaoPlayPause = document.getElementById("play-pause");
const botaoProximoCapitulo = document.getElementById("proximo");
const botaoCapituloAnterior = document.getElementById("anterior");
const textoCapitulo = document.getElementById("capitulo");
const audio = document.getElementById("audio-capitulo");
const qtdCapitulos = 10;

let taTocando = false;
let capituloAtual = 1;
// console.log(botaoPlayPause);
// audio.play();

function tocarAudio() {
  console.log("Clicou!");
  audio.play();
  taTocando = true;
  console.log("Deu play!");

  botaoPlayPause.classList.add("tocando");
}

function pausarAudio() {
  console.log("Clicou!");
  audio.pause();
  taTocando = false;
  console.log("Deu pause!");

  botaoPlayPause.classList.remove("tocando");
}

function tocarOuPausar() {
  if (taTocando === true) {
    pausarAudio();
  } else {
    tocarAudio();
  }
}

function proximoCapitulo() {
  pausarAudio();
  if (capituloAtual < qtdCapitulos) {
    capituloAtual = capituloAtual + 1;
  } else {
    capituloAtual = 1;
  }

  audio.src = "./audios/" + capituloAtual + ".mp3";
  textoCapitulo.innerText = "Capítulo " + capituloAtual;
}

function capituloAnterior() {
  pausarAudio();
  if (capituloAtual === 1) {
    capituloAtual = qtdCapitulos;
  } else {
    capituloAtual = capituloAtual - 1;
  }

  audio.src = "./audios/" + capituloAtual + ".mp3";
  textoCapitulo.innerText = "Capítulo " + capituloAtual;
}

botaoPlayPause.addEventListener("click", tocarOuPausar);
botaoProximoCapitulo.addEventListener("click", proximoCapitulo);
botaoCapituloAnterior.addEventListener("click", capituloAnterior);
