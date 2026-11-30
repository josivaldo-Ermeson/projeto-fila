// A fila de pedidos tem um tamanho fixo para mostrar uma fila estática.
const MAXIMO = 5;
let fila = new Array(MAXIMO);
let quantidade = 0;

const formulario = document.getElementById("queue-form");
const entrada = document.getElementById("item-input");
const visualizacao = document.getElementById("queue-view");
const contador = document.getElementById("queue-count");
const mensagem = document.getElementById("message");

function mostrarMensagem(texto) {
  mensagem.textContent = texto;
}

function atualizarFila() {
  visualizacao.innerHTML = "";

  if (quantidade === 0) {
    const textoVazio = document.createElement("p");
    textoVazio.className = "empty-queue";
    textoVazio.textContent = "Ainda não há pedidos aguardando preparo.";
    visualizacao.appendChild(textoVazio);
  } else {
    for (let i = 0; i < quantidade; i++) {
      const elemento = document.createElement("div");
      elemento.className = "queue-item";
      elemento.textContent = fila[i];
      visualizacao.appendChild(elemento);
    }
  }

  contador.textContent = quantidade + "/" + MAXIMO + " pedidos";
}

// Coloca um pedido no final da fila.
function enfileirar(pedido) {
  if (quantidade === MAXIMO) {
    mostrarMensagem("A fila está cheia. Aguarde o preparo de um pedido.");
    return;
  }

  fila[quantidade] = pedido;
  quantidade++;
  atualizarFila();
  mostrarMensagem("Pedido adicionado: " + pedido + ".");
}

// Remove o primeiro pedido da fila para ser preparado.
function desenfileirar() {
  if (quantidade === 0) {
    mostrarMensagem("Não há pedidos para preparar.");
    return;
  }

  const pedido = fila[0];

  // Move os pedidos uma posição para a esquerda.
  for (let i = 0; i < quantidade - 1; i++) {
    fila[i] = fila[i + 1];
  }

  quantidade--;
  fila[quantidade] = undefined;
  atualizarFila();
  mostrarMensagem("Preparando pedido: " + pedido + ".");
}

// Mostra o próximo pedido sem removê-lo.
function peek() {
  if (quantidade === 0) {
    mostrarMensagem("Não há pedidos aguardando preparo.");
    return;
  }

  mostrarMensagem("Peek: o próximo pedido é " + fila[0] + ".");
}

function mostrarFront() {
  if (quantidade === 0) {
    mostrarMensagem("Front: não há próximo pedido, a fila está vazia.");
    return;
  }

  mostrarMensagem("Front: o próximo pedido é " + fila[0] + ".");
}

function mostrarRear() {
  if (quantidade === 0) {
    mostrarMensagem("Rear: a fila está vazia.");
    return;
  }

  mostrarMensagem("Rear: o último pedido é " + fila[quantidade - 1] + ".");
}

function mostrarTamanho() {
  mostrarMensagem("Size: há " + quantidade + " pedido(s) aguardando preparo.");
}

function verificarVazia() {
  if (quantidade === 0) {
    mostrarMensagem("IsEmpty: sim, não há pedidos esperando.");
  } else {
    mostrarMensagem("IsEmpty: não, há pedidos na fila.");
  }
}

function imprimirFila() {
  if (quantidade === 0) {
    mostrarMensagem("Print: não há pedidos na fila.");
  } else {
    let textoFila = "";

    for (let i = 0; i < quantidade; i++) {
      if (i > 0) {
        textoFila = textoFila + " → ";
      }
      textoFila = textoFila + fila[i];
    }

    mostrarMensagem("Print (ordem de preparo): " + textoFila);
  }
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const pedido = entrada.value.trim();

  if (pedido === "") {
    mostrarMensagem("Digite a descrição do pedido antes de enfileirar.");
    entrada.focus();
    return;
  }

  if (quantidade === MAXIMO) {
    enfileirar(pedido);
    return;
  }

  enfileirar(pedido);
  entrada.value = "";
  entrada.focus();
});

document.getElementById("dequeue-button").addEventListener("click", desenfileirar);
document.getElementById("peek-button").addEventListener("click", peek);
document.getElementById("front-button").addEventListener("click", mostrarFront);
document.getElementById("rear-button").addEventListener("click", mostrarRear);
document.getElementById("size-button").addEventListener("click", mostrarTamanho);
document.getElementById("empty-button").addEventListener("click", verificarVazia);
document.getElementById("print-button").addEventListener("click", imprimirFila);

atualizarFila();
