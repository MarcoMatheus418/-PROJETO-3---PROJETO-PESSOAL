const inputNome = document.getElementById("nome");
const inputEspecificacao = document.getElementById("especificacao");
const inputProcesso = document.getElementById("processo");
const inputMaterial = document.getElementById("material");
const inputMaterialKg = document.getElementById("material-kg");
const inputPrecoMaterial = document.getElementById("preco-material");
const inputCiclo = document.getElementById("ciclo");
const inputRefugo = document.getElementById("refugo");
const inputOperadores = document.getElementById("operadores");
const inputCustoMO = document.getElementById("custo-mo");
const inputCustoMaquina = document.getElementById("custo-maquina");

const mensagemErro = document.getElementById("mensagem-erro");
const corpoTabela = document.getElementById("corpo-tabela");

function criarCelula(texto) {
  const celula = document.createElement("td");
  celula.textContent = texto;
  return celula;
}

function mostrarTabela() {
  const lista = carregarProdutos();
  corpoTabela.innerHTML = "";

  if (lista.length === 0) {
    const linhaVazia = document.createElement("tr");
    const celulaVazia = criarCelula("Nenhuma peça cadastrada.");
    celulaVazia.colSpan = 8;
    linhaVazia.appendChild(celulaVazia);
    corpoTabela.appendChild(linhaVazia);
    return;
  }

  for (let i = 0; i < lista.length; i++) {
    const produto = lista[i];
    const custo = calcularCustoPeca(produto);
    const linha = document.createElement("tr");

    const celulaNome = criarCelula(produto.nome);
    celulaNome.title = produto.especificacao;
    linha.appendChild(celulaNome);

    linha.appendChild(criarCelula(produto.processo));
    linha.appendChild(criarCelula(produto.material));
    linha.appendChild(criarCelula(produto.ciclo.toLocaleString("pt-BR") + " s"));
    linha.appendChild(criarCelula(produto.taxa.toLocaleString("pt-BR")));
    linha.appendChild(criarCelula(obterRefugo(produto).toLocaleString("pt-BR") + "%"));
    linha.appendChild(criarCelula(formatarMoeda(custo.total)));

    const celulaBotao = document.createElement("td");
    const botao = document.createElement("button");
    botao.textContent = "Excluir";
    botao.className = "excluir";
    botao.addEventListener("click", function () {
      excluirProduto(i);
    });
    celulaBotao.appendChild(botao);
    linha.appendChild(celulaBotao);

    corpoTabela.appendChild(linha);
  }
}

function adicionarProduto() {
  mensagemErro.textContent = "";

  const nome = inputNome.value.trim();
  const especificacao = inputEspecificacao.value.trim();
  const processo = inputProcesso.value.trim();
  const material = inputMaterial.value.trim();
  const materialKg = Number(inputMaterialKg.value);
  const precoMaterial = Number(inputPrecoMaterial.value);
  const ciclo = Number(inputCiclo.value);
  const refugo = Number(inputRefugo.value);
  const operadores = Number(inputOperadores.value);
  const custoMO = Number(inputCustoMO.value);
  const custoMaquina = Number(inputCustoMaquina.value);

  if (nome === "" || especificacao === "" || processo === "" || material === "") {
    mensagemErro.textContent = "Preencha nome, especificação, processo e material.";
    return;
  }

  if (materialKg <= 0 || precoMaterial <= 0 || ciclo <= 0 || operadores <= 0 || custoMO <= 0 || custoMaquina <= 0) {
    mensagemErro.textContent = "Os campos numéricos devem ser preenchidos com valores maiores que zero (o refugo pode ser zero).";
    return;
  }

  if (refugo < 0 || refugo >= 100) {
    mensagemErro.textContent = "A taxa de refugo deve estar entre 0 e 99,9%.";
    return;
  }

  const lista = carregarProdutos();

  for (let i = 0; i < lista.length; i++) {
    if (lista[i].nome.toLowerCase() === nome.toLowerCase()) {
      mensagemErro.textContent = "Já existe uma peça com esse nome.";
      return;
    }
  }

  const novoProduto = {
    nome: nome,
    especificacao: especificacao,
    processo: processo,
    material: material,
    materialKg: materialKg,
    precoMaterial: precoMaterial,
    ciclo: ciclo,
    operadores: operadores,
    custoMO: custoMO,
    custoMaquina: custoMaquina,
    taxa: Math.round((3600 / ciclo) * 100) / 100,
    refugo: refugo
  };

  lista.push(novoProduto);
  salvarProdutos(lista);

  inputNome.value = "";
  inputEspecificacao.value = "";
  inputProcesso.value = "";
  inputMaterial.value = "";
  inputMaterialKg.value = "";
  inputPrecoMaterial.value = "";
  inputCiclo.value = "";
  inputRefugo.value = "";
  inputOperadores.value = "";
  inputCustoMO.value = "";
  inputCustoMaquina.value = "";

  mostrarTabela();
}

function excluirProduto(posicao) {
  const lista = carregarProdutos();

  if (confirm("Excluir a peça " + lista[posicao].nome + "?")) {
    lista.splice(posicao, 1);
    salvarProdutos(lista);
    mostrarTabela();
  }
}

function restaurarPadrao() {
  if (confirm("Voltar para o catálogo padrão de peças?")) {
    salvarProdutos(produtosPadrao);
    mostrarTabela();
  }
}

document.getElementById("btn-adicionar").addEventListener("click", adicionarProduto);
document.getElementById("btn-restaurar").addEventListener("click", restaurarPadrao);

mostrarTabela();