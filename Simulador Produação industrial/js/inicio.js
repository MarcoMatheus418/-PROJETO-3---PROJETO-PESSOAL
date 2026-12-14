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

function mostrarResumo() {
  const historico = carregarHistorico();
  const produtos = carregarProdutos();

  totalSimulacoes.textContent = historico.length;
  totalProdutos.textContent = produtos.length;

  if (historico.length === 0) {
    ultimoResultado.textContent = "-";
    ultimaVazia.style.display = "block";
    ultimaDetalhes.style.display = "none";
    return;
  }

  const ultima = historico[0];

  ultimaVazia.style.display = "none";
  ultimaDetalhes.style.display = "block";

  ultData.textContent = ultima.data;
  ultProduto.textContent = ultima.produto;
  ultPedido.textContent = ultima.pedido.toLocaleString("pt-BR") + " peças";
  ultMaquinas.textContent = ultima.maquinas;
  ultDias.textContent = ultima.dias + " dias";

  if (ultima.custoTotal !== undefined) {
    ultCusto.textContent = formatarMoeda(ultima.custoTotal);
  } else {
    ultCusto.textContent = "-";
  }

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

mostrarResumo();