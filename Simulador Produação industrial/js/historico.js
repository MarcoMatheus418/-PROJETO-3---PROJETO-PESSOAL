// Pegando os elementos da página
const corpoTabela = document.getElementById("corpo-tabela");
const totalSimulacoes = document.getElementById("total");
const totalViaveis = document.getElementById("total-viaveis");
const totalInviaveis = document.getElementById("total-inviaveis");

// Cria uma célula (td) com um texto dentro
function criarCelula(texto) {
  const celula = document.createElement("td");
  celula.textContent = texto;
  return celula;
}

// Desenha a tabela e atualiza os contadores
function mostrarHistorico() {
  const lista = carregarHistorico();
  corpoTabela.innerHTML = "";

  // Contando quantas foram viáveis e quantas não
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

  // Se não tem nada, mostra um aviso
  if (lista.length === 0) {
    const linhaVazia = document.createElement("tr");
    const celulaVazia = criarCelula("Nenhuma simulação feita ainda. Vá ao Simulador e clique em Calcular.");
    celulaVazia.colSpan = 8;
    linhaVazia.appendChild(celulaVazia);
    corpoTabela.appendChild(linhaVazia);
    return;
  }

  // Uma linha para cada simulação
  for (let i = 0; i < lista.length; i++) {
    const registro = lista[i];
    const linha = document.createElement("tr");

    linha.appendChild(criarCelula(registro.data));
    linha.appendChild(criarCelula(registro.produto));
    linha.appendChild(criarCelula(registro.pedido.toLocaleString("pt-BR")));
    linha.appendChild(criarCelula(registro.maquinas));
    linha.appendChild(criarCelula(registro.dias));

    // Simulações antigas não têm custo guardado, então mostramos um traço
    let textoCusto = "-";
    if (registro.custoTotal !== undefined) {
      textoCusto = formatarMoeda(registro.custoTotal);
    }
    linha.appendChild(criarCelula(textoCusto));

    // Célula do resultado, com uma etiqueta colorida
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

    // Célula com o botão de excluir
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

// Exclui uma simulação
function excluirRegistro(posicao) {
  const lista = carregarHistorico();
  lista.splice(posicao, 1);
  salvarHistorico(lista);
  mostrarHistorico();
}

// Apaga todo o histórico
function limparHistorico() {
  if (confirm("Apagar todo o histórico de simulações?")) {
    salvarHistorico([]);
    mostrarHistorico();
  }
}

document.getElementById("btn-limpar-historico").addEventListener("click", limparHistorico);

// Desenha a tabela assim que a página abre
mostrarHistorico();