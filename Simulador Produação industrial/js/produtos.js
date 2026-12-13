// Pegando os elementos da página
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

// Cria uma célula (td) com um texto dentro
function criarCelula(texto) {
  const celula = document.createElement("td");
  celula.textContent = texto;
  return celula;
}

// Desenha a tabela na tela
function mostrarTabela() {
  const lista = carregarProdutos();
  corpoTabela.innerHTML = "";

  // Se a lista estiver vazia, mostra um aviso
  if (lista.length === 0) {
    const linhaVazia = document.createElement("tr");
    const celulaVazia = criarCelula("Nenhuma peça cadastrada.");
    celulaVazia.colSpan = 8;
    linhaVazia.appendChild(celulaVazia);
    corpoTabela.appendChild(linhaVazia);
    return;
  }

  // Uma linha para cada peça
  for (let i = 0; i < lista.length; i++) {
    const produto = lista[i];
    const custo = calcularCustoPeca(produto);
    const linha = document.createElement("tr");

    // O nome mostra a especificação quando o mouse passa por cima
    const celulaNome = criarCelula(produto.nome);
    celulaNome.title = produto.especificacao;
    linha.appendChild(celulaNome);

    linha.appendChild(criarCelula(produto.processo));
    linha.appendChild(criarCelula(produto.material));
    linha.appendChild(criarCelula(produto.ciclo.toLocaleString("pt-BR") + " s"));
    linha.appendChild(criarCelula(produto.taxa.toLocaleString("pt-BR")));
    linha.appendChild(criarCelula(obterRefugo(produto).toLocaleString("pt-BR") + "%"));
    linha.appendChild(criarCelula(formatarMoeda(custo.total)));

    // Célula com o botão de excluir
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

// Adiciona uma peça nova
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

  // Validação dos textos
  if (nome === "" || especificacao === "" || processo === "" || material === "") {
    mensagemErro.textContent = "Preencha nome, especificação, processo e material.";
    return;
  }

  // Validação dos números (campo vazio vira 0, então cai aqui também)
  if (materialKg <= 0 || precoMaterial <= 0 || ciclo <= 0 || operadores <= 0 || custoMO <= 0 || custoMaquina <= 0) {
    mensagemErro.textContent = "Os campos numéricos devem ser preenchidos com valores maiores que zero (o refugo pode ser zero).";
    return;
  }

  // O refugo pode ser 0, mas nunca 100% ou mais
  if (refugo < 0 || refugo >= 100) {
    mensagemErro.textContent = "A taxa de refugo deve estar entre 0 e 99,9%.";
    return;
  }

  const lista = carregarProdutos();

  // Não deixa cadastrar duas peças com o mesmo nome
  for (let i = 0; i < lista.length; i++) {
    if (lista[i].nome.toLowerCase() === nome.toLowerCase()) {
      mensagemErro.textContent = "Já existe uma peça com esse nome.";
      return;
    }
  }

  // Monta a peça nova. As peças por hora são calculadas a partir do ciclo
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

  // Limpa os campos e atualiza a tabela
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

// Exclui a peça que está na posição indicada
function excluirProduto(posicao) {
  const lista = carregarProdutos();

  if (confirm("Excluir a peça " + lista[posicao].nome + "?")) {
    lista.splice(posicao, 1);
    salvarProdutos(lista);
    mostrarTabela();
  }
}

// Volta para a lista inicial
function restaurarPadrao() {
  if (confirm("Voltar para o catálogo padrão de peças?")) {
    salvarProdutos(produtosPadrao);
    mostrarTabela();
  }
}

// Ligando os botões às funções
document.getElementById("btn-adicionar").addEventListener("click", adicionarProduto);
document.getElementById("btn-restaurar").addEventListener("click", restaurarPadrao);

// Desenha a tabela assim que a página abre
mostrarTabela();