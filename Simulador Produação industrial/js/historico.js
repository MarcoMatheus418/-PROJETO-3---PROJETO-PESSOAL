const corpoTabela = document.getElementById("corpo-tabela");
const totalSimulacoes = document.getElementById("total");
const totalViaveis = document.getElementById("total-viaveis");
const totalInviaveis = document.getElementById("total-inviaveis");

function criarCelula(texto) {
  const celula = document.createElement("td");
  celula.textContent = texto;
  return celula;
}

function mostrarHistorico() {
  const lista = carregarHistorico();
  corpoTabela.innerHTML = "";

  let viaveis = 0;
  let inviaveis = 0;

  for (let i = 0; i < lista.length; i++) {
    if (lista[i].viavel) {
      viaveis++;
    } else {
      inviaveis++;
    }
  }

  totalSimulacoes.textContent = lista.length;
  totalViaveis.textContent = viaveis;
  totalInviaveis.textContent = inviaveis;

  if (lista.length === 0) {
    const linhaVazia = document.createElement("tr");
    const celulaVazia = criarCelula("Nenhuma simulação feita ainda. Vá ao Simulador e clique em Calcular.");
    celulaVazia.colSpan = 8;
    linhaVazia.appendChild(celulaVazia);
    corpoTabela.appendChild(linhaVazia);
    return;
  }

  for (let i = 0; i < lista.length; i++) {
    const registro = lista[i];
    const linha = document.createElement("tr");

    linha.appendChild(criarCelula(registro.data));
    linha.appendChild(criarCelula(registro.produto));
    linha.appendChild(criarCelula(registro.pedido.toLocaleString("pt-BR")));
    linha.appendChild(criarCelula(registro.maquinas));
    linha.appendChild(criarCelula(registro.dias));

    let textoCusto = "-";
    if (registro.custoTotal !== undefined) {
      textoCusto = formatarMoeda(registro.custoTotal);
    }
    linha.appendChild(criarCelula(textoCusto));

    const celulaResultado = document.createElement("td");
    const etiqueta = document.createElement("span");

    if (registro.viavel) {
      etiqueta.textContent = "Viável";
      etiqueta.className = "etiqueta viavel";
    } else {
      etiqueta.textContent = "Inviável";
      etiqueta.className = "etiqueta inviavel";
    }

    celulaResultado.appendChild(etiqueta);
    linha.appendChild(celulaResultado);

    const celulaBotao = document.createElement("td");
    const botao = document.createElement("button");
    botao.textContent = "Excluir";
    botao.className = "excluir";
    botao.addEventListener("click", function () {
      excluirRegistro(i);
    });
    celulaBotao.appendChild(botao);
    linha.appendChild(celulaBotao);

    corpoTabela.appendChild(linha);
  }
}

function excluirRegistro(posicao) {
  const lista = carregarHistorico();
  lista.splice(posicao, 1);
  salvarHistorico(lista);
  mostrarHistorico();
}

function limparHistorico() {
  if (confirm("Apagar todo o histórico de simulações?")) {
    salvarHistorico([]);
    mostrarHistorico();
  }
}

document.getElementById("btn-limpar-historico").addEventListener("click", limparHistorico);

mostrarHistorico();