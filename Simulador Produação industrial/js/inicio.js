// Pegando os elementos da página
const totalSimulacoes = document.getElementById("total");
const totalProdutos = document.getElementById("total-produtos");
const ultimoResultado = document.getElementById("ultimo-resultado");

const ultimaVazia = document.getElementById("ultima-vazia");
const ultimaDetalhes = document.getElementById("ultima-detalhes");

const ultData = document.getElementById("ult-data");
const ultProduto = document.getElementById("ult-produto");
const ultPedido = document.getElementById("ult-pedido");
const ultMaquinas = document.getElementById("ult-maquinas");
const ultDias = document.getElementById("ult-dias");
const ultCusto = document.getElementById("ult-custo");
const ultResultado = document.getElementById("ult-resultado");

// Preenche os indicadores e o resumo da última simulação
function mostrarResumo() {
  const historico = carregarHistorico();
  const produtos = carregarProdutos();

  totalSimulacoes.textContent = historico.length;
  totalProdutos.textContent = produtos.length;

  // Se ainda não tem simulação, mostra o aviso e esconde os detalhes
  if (historico.length === 0) {
    ultimoResultado.textContent = "-";
    ultimaVazia.style.display = "block";
    ultimaDetalhes.style.display = "none";
    return;
  }

  // A simulação mais recente fica na primeira posição da lista
  const ultima = historico[0];

  ultimaVazia.style.display = "none";
  ultimaDetalhes.style.display = "block";

  ultData.textContent = ultima.data;
  ultProduto.textContent = ultima.produto;
  ultPedido.textContent = ultima.pedido.toLocaleString("pt-BR") + " peças";
  ultMaquinas.textContent = ultima.maquinas;
  ultDias.textContent = ultima.dias + " dias";

  // Simulações antigas não têm custo guardado, então mostramos um traço
  if (ultima.custoTotal !== undefined) {
    ultCusto.textContent = formatarMoeda(ultima.custoTotal);
  } else {
    ultCusto.textContent = "-";
  }

  // Resultado com etiqueta colorida
  if (ultima.viavel) {
    ultimoResultado.textContent = "Viável";
    ultResultado.textContent = "Viável";
    ultResultado.className = "etiqueta viavel";
  } else {
    ultimoResultado.textContent = "Inviável";
    ultResultado.textContent = "Inviável";
    ultResultado.className = "etiqueta inviavel";
  }
}

// Mostra tudo assim que a página abre
mostrarResumo();