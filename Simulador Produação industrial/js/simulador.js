// Pegando os elementos da página
const selectProduto = document.getElementById("produto");
const inputPedido = document.getElementById("pedido");
const inputMaquinas = document.getElementById("maquinas");
const inputHoras = document.getElementById("horas");
const inputEficiencia = document.getElementById("eficiencia");
const inputDias = document.getElementById("dias");
const inputOperadores = document.getElementById("operadores");

// Campos da área "Ajustar custos"
const inputCiclo = document.getElementById("ciclo");
const inputRefugo = document.getElementById("refugo");
const inputPrecoMaterial = document.getElementById("preco-material");
const inputCustoMO = document.getElementById("custo-mo");
const inputCustoMaquina = document.getElementById("custo-maquina");

// Ficha técnica da peça
const ficha = document.getElementById("ficha");
const fichaEspecificacao = document.getElementById("ficha-especificacao");
const fichaProcesso = document.getElementById("ficha-processo");
const fichaMaterial = document.getElementById("ficha-material");
const fichaMaterialKg = document.getElementById("ficha-material-kg");
const fichaCiclo = document.getElementById("ficha-ciclo");
const fichaTaxa = document.getElementById("ficha-taxa");
const fichaRefugo = document.getElementById("ficha-refugo");

const mensagemErro = document.getElementById("mensagem-erro");
const situacao = document.getElementById("situacao");
const resCapacidade = document.getElementById("res-capacidade");
const resPrazo = document.getElementById("res-prazo");
const resTotal = document.getElementById("res-total");

const barra = document.getElementById("barra");
const barraTexto = document.getElementById("barra-texto");

const comoResolver = document.getElementById("como-resolver");
const solMaquinas = document.getElementById("sol-maquinas");
const solHoras = document.getElementById("sol-horas");
const solDias = document.getElementById("sol-dias");

// Custos do pedido
const areaCustos = document.getElementById("area-custos");
const resMaterial = document.getElementById("res-material");
const resMO = document.getElementById("res-mo");
const resMaquina = document.getElementById("res-maquina");
const resCustoTotal = document.getElementById("res-custo-total");
const resCustoPeca = document.getElementById("res-custo-peca");
const resHorasMaquina = document.getElementById("res-horas-maquina");
const resTempo = document.getElementById("res-tempo");

// Análise de desperdício
const areaDesperdicio = document.getElementById("area-desperdicio");
const desBoas = document.getElementById("des-boas");
const desProduzir = document.getElementById("des-produzir");
const desPerdidas = document.getElementById("des-perdidas");
const desCustoPerda = document.getElementById("des-custo-perda");
const desHorasOciosas = document.getElementById("des-horas-ociosas");
const desCustoOcioso = document.getElementById("des-custo-ocioso");
const desTotal = document.getElementById("des-total");
const desExcedente = document.getElementById("des-excedente");
const desCustoExcedente = document.getElementById("des-custo-excedente");

// Comparação de cenários
const areaCenarios = document.getElementById("area-cenarios");
const cenarioConclusao = document.getElementById("cenario-conclusao");
const corpoCenarios = document.getElementById("corpo-cenarios");

// Lista de peças cadastrada na página Produtos
const listaProdutos = carregarProdutos();

// Arredonda para cima, ignorando erros minúsculos de cálculo do computador
function arredondarParaCima(valor) {
  return Math.ceil(valor - 0.000001);
}

// Cria uma célula (td) com um texto dentro
function criarCelula(texto) {
  const celula = document.createElement("td");
  celula.textContent = texto;
  return celula;
}

// Cria uma opção no select para cada peça da lista
function preencherProdutos() {
  for (let i = 0; i < listaProdutos.length; i++) {
    const opcao = document.createElement("option");
    opcao.value = i;
    opcao.textContent = listaProdutos[i].nome + " (" + listaProdutos[i].processo + ")";
    selectProduto.appendChild(opcao);
  }
}

preencherProdutos();

// Mostra a ficha da peça e preenche os campos que o usuário pode ajustar
function aplicarProduto(posicao) {
  const produto = listaProdutos[posicao];
  const refugo = obterRefugo(produto);

  // Ficha técnica
  fichaEspecificacao.textContent = produto.especificacao;
  fichaProcesso.textContent = produto.processo;
  fichaMaterial.textContent = produto.material;
  fichaMaterialKg.textContent = produto.materialKg.toLocaleString("pt-BR") + " kg";
  fichaCiclo.textContent = produto.ciclo.toLocaleString("pt-BR") + " s";
  fichaTaxa.textContent = produto.taxa.toLocaleString("pt-BR") + " peças/hora";
  fichaRefugo.textContent = refugo.toLocaleString("pt-BR") + "%";
  ficha.style.display = "block";

  // Valores que já vêm preenchidos (o usuário pode mudar)
  inputOperadores.value = produto.operadores;
  inputCiclo.value = produto.ciclo;
  inputRefugo.value = refugo;
  inputPrecoMaterial.value = produto.precoMaterial;
  inputCustoMO.value = produto.custoMO;
  inputCustoMaquina.value = produto.custoMaquina;
}

// Quando escolher uma peça, mostra a ficha
selectProduto.addEventListener("change", function () {
  const escolhido = selectProduto.value;

  if (escolhido === "") {
    ficha.style.display = "none";
    inputOperadores.value = "";
    inputCiclo.value = "";
    inputRefugo.value = "";
    inputPrecoMaterial.value = "";
    inputCustoMO.value = "";
    inputCustoMaquina.value = "";
  } else {
    aplicarProduto(escolhido);
  }
});

// Função principal: faz os cálculos e mostra o resultado
function calcular() {
  mensagemErro.textContent = "";

  const pedido = Number(inputPedido.value);
  const maquinas = Number(inputMaquinas.value);
  const horas = Number(inputHoras.value);
  const eficiencia = Number(inputEficiencia.value);
  const dias = Number(inputDias.value);
  const operadores = Number(inputOperadores.value);
  const ciclo = Number(inputCiclo.value);
  const refugo = Number(inputRefugo.value);
  const precoMaterial = Number(inputPrecoMaterial.value);
  const custoMO = Number(inputCustoMO.value);
  const custoMaquina = Number(inputCustoMaquina.value);

  // Validação: a peça precisa estar escolhida
  if (selectProduto.value === "") {
    mensagemErro.textContent = "Selecione uma peça. Se a lista estiver vazia, cadastre na página Produtos.";
    return;
  }

  // Validação: campo vazio vira 0, então cai aqui também
  if (pedido <= 0 || maquinas <= 0 || horas <= 0 || eficiencia <= 0 || dias <= 0 || operadores <= 0) {
    mensagemErro.textContent = "Preencha todos os campos com valores maiores que zero.";
    return;
  }

  if (ciclo <= 0 || precoMaterial <= 0 || custoMO <= 0 || custoMaquina <= 0) {
    mensagemErro.textContent = "Os campos da área Ajustar custos devem ser maiores que zero (o refugo pode ser zero).";
    return;
  }

  if (refugo < 0 || refugo >= 100) {
    mensagemErro.textContent = "A taxa de refugo deve estar entre 0 e 99,9%.";
    return;
  }

  if (eficiencia > 100) {
    mensagemErro.textContent = "A eficiência não pode ser maior que 100%.";
    return;
  }

  if (horas > 24) {
    mensagemErro.textContent = "Um dia tem no máximo 24 horas de trabalho.";
    return;
  }

  const produto = listaProdutos[selectProduto.value];

  // Cálculos de produção
  const fator = eficiencia / 100;
  const pecasPorHora = 3600 / ciclo;

  // Para entregar o pedido com peças boas, é preciso fabricar um pouco mais (por causa dos defeitos)
  const pecasProduzir = arredondarParaCima(pedido / (1 - refugo / 100));
  const pecasPerdidas = pecasProduzir - pedido;

  const capacidadeDiaria = maquinas * pecasPorHora * horas * fator;
  const diasNecessarios = arredondarParaCima(pecasProduzir / capacidadeDiaria);
  const capacidadeTotal = capacidadeDiaria * dias;
  const viavel = capacidadeTotal + 0.0001 >= pecasProduzir;
  const diferenca = Math.abs(capacidadeTotal - pecasProduzir);

  // Cálculos de custo (tudo em cima das peças que precisam ser fabricadas)
  const horasMaquina = (pecasProduzir * ciclo / 3600) / fator;
  const custoMaterial = pecasProduzir * produto.materialKg * precoMaterial;
  const custoMaoDeObra = horasMaquina * operadores * custoMO;
  const custoMaquinas = horasMaquina * custoMaquina;
  const custoProducao = custoMaterial + custoMaoDeObra + custoMaquinas;
  const custoPorPecaBoa = custoProducao / pedido;
  const custoPorPecaProduzida = custoProducao / pecasProduzir;
  const tempoProducao = horasMaquina / maquinas;

  // Cálculos de desperdício
  const custoPerdaDefeito = pecasPerdidas * custoPorPecaProduzida;
  const custoHoraOciosa = custoMaquina + operadores * custoMO;

  let horasOciosas = 0;
  let pecasExcedentes = 0;

  if (viavel) {
    horasOciosas = Math.max(0, maquinas * horas * dias - horasMaquina);
    pecasExcedentes = Math.max(0, Math.floor(capacidadeTotal - pecasProduzir));
  }

  const custoOciosidade = horasOciosas * custoHoraOciosa;
  const custoExcedente = pecasExcedentes * custoPorPecaProduzida;
  const perdaTotal = custoPerdaDefeito + custoOciosidade;

  // Mostrando os números nos indicadores
  resCapacidade.textContent = Math.floor(capacidadeDiaria).toLocaleString("pt-BR") + " peças/dia";
  resPrazo.textContent = diasNecessarios + " dias";
  resTotal.textContent = Math.floor(capacidadeTotal).toLocaleString("pt-BR") + " peças";

  // Barra de progresso (a barra nunca passa de 100%)
  const percentual = Math.round((capacidadeTotal / pecasProduzir) * 100);
  barra.style.width = Math.min(percentual, 100) + "%";
  barraTexto.textContent = "Capacidade equivale a " + percentual + "% da produção necessária (pedido + defeitos esperados)";

  // Viável ou inviável
  if (viavel) {
    situacao.textContent = "Viável! Sobram " + Math.floor(diferenca).toLocaleString("pt-BR") + " peças de capacidade.";
    situacao.className = "viavel";
    barra.className = "ok";
    comoResolver.style.display = "none";
  } else {
    situacao.textContent = "Inviável: faltam " + Math.ceil(diferenca).toLocaleString("pt-BR") + " peças para cumprir o prazo (já contando os defeitos esperados).";
    situacao.className = "inviavel";
    barra.className = "falha";
    mostrarSolucoes(pecasProduzir, pecasPorHora, maquinas, horas, fator, dias, diasNecessarios);
  }

  // Mostrando os custos
  resMaterial.textContent = formatarMoeda(custoMaterial);
  resMO.textContent = formatarMoeda(custoMaoDeObra);
  resMaquina.textContent = formatarMoeda(custoMaquinas);
  resCustoTotal.textContent = formatarMoeda(custoProducao);
  resCustoPeca.textContent = formatarMoeda(custoPorPecaBoa);
  resHorasMaquina.textContent = horasMaquina.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " h";
  resTempo.textContent = tempoProducao.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " h";
  areaCustos.style.display = "block";

  // Mostrando a análise de desperdício
  desBoas.textContent = pedido.toLocaleString("pt-BR") + " peças";
  desProduzir.textContent = pecasProduzir.toLocaleString("pt-BR") + " peças";
  desPerdidas.textContent = pecasPerdidas.toLocaleString("pt-BR") + " peças (" + refugo.toLocaleString("pt-BR") + "%)";
  desCustoPerda.textContent = formatarMoeda(custoPerdaDefeito);
  desHorasOciosas.textContent = horasOciosas.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " h";
  desCustoOcioso.textContent = formatarMoeda(custoOciosidade);
  desTotal.textContent = formatarMoeda(perdaTotal);
  desExcedente.textContent = pecasExcedentes.toLocaleString("pt-BR") + " peças";
  desCustoExcedente.textContent = formatarMoeda(custoExcedente);
  areaDesperdicio.style.display = "block";

  // Comparando cenários com números diferentes de máquinas
  mostrarCenarios(maquinas, pecasPorHora, horas, fator, dias, pecasProduzir, horasMaquina, custoProducao, custoHoraOciosa);

  // Guarda a simulação no histórico (fora do if/else, vale para os dois casos)
  const registro = {
    data: new Date().toLocaleString("pt-BR"),
    produto: produto.nome,
    pedido: pedido,
    maquinas: maquinas,
    dias: dias,
    viavel: viavel,
    custoTotal: custoProducao
  };
  adicionarAoHistorico(registro);
}

// Mostra as três saídas quando o pedido é inviável
function mostrarSolucoes(pecasProduzir, pecasPorHora, maquinas, horas, fator, dias, diasNecessarios) {
  const maquinasNecessarias = arredondarParaCima(pecasProduzir / (pecasPorHora * horas * fator * dias));
  const horasNecessarias = pecasProduzir / (maquinas * pecasPorHora * fator * dias);

  solMaquinas.textContent = "Aumentar para " + maquinasNecessarias + " máquinas (hoje: " + maquinas + ").";

  if (horasNecessarias > 24) {
    solHoras.textContent = "Só aumentar as horas não resolve, porque passaria de 24 horas por dia.";
  } else {
    const horasArredondadas = Math.ceil(horasNecessarias * 10) / 10;
    solHoras.textContent = "Trabalhar " + horasArredondadas + " horas por dia (hoje: " + horas + ").";
  }

  solDias.textContent = "Ou negociar o prazo para " + diasNecessarios + " dias (hoje: " + dias + ").";

  comoResolver.style.display = "block";
}

// Compara o seu número de máquinas com outros e mostra qual sai mais barato
function mostrarCenarios(maquinas, pecasPorHora, horas, fator, dias, pecasProduzir, horasMaquina, custoProducao, custoHoraOciosa) {
  corpoCenarios.innerHTML = "";

  // Menor número de máquinas que ainda cumpre o prazo
  const producaoPorMaquina = pecasPorHora * horas * fator * dias;
  let minimo = arredondarParaCima(pecasProduzir / producaoPorMaquina);

  if (minimo < 1) {
    minimo = 1;
  }

  // Quantidades que vamos comparar: o mínimo, mais duas e a que o usuário informou
  const quantidades = [minimo, minimo + 1, minimo + 2];

  if (!quantidades.includes(maquinas)) {
    quantidades.push(maquinas);
  }

  quantidades.sort(function (a, b) {
    return a - b;
  });

  // Calcula cada cenário
  const cenarios = [];

  for (let i = 0; i < quantidades.length; i++) {
    const qtd = quantidades[i];
    const cumpre = qtd * producaoPorMaquina + 0.0001 >= pecasProduzir;
    const diasNec = arredondarParaCima(pecasProduzir / (qtd * pecasPorHora * horas * fator));

    let custoOcioso = 0;
    if (cumpre) {
      custoOcioso = Math.max(0, qtd * horas * dias - horasMaquina) * custoHoraOciosa;
    }

    cenarios.push({
      maquinas: qtd,
      dias: diasNec,
      cumpre: cumpre,
      ocioso: custoOcioso,
      total: custoProducao + custoOcioso
    });
  }

  // Procura o cenário mais barato (entre os que cumprem o prazo) e o cenário do usuário
  let melhor = null;
  let atual = null;

  for (let i = 0; i < cenarios.length; i++) {
    if (cenarios[i].cumpre && (melhor === null || cenarios[i].total < melhor.total)) {
      melhor = cenarios[i];
    }

    if (cenarios[i].maquinas === maquinas) {
      atual = cenarios[i];
    }
  }

  // Frase de conclusão
  if (melhor === null) {
    cenarioConclusao.textContent = "Nenhum dos cenários comparados cumpre o prazo.";
  } else if (melhor.maquinas === maquinas) {
    cenarioConclusao.textContent = "Seu cenário (" + maquinas + " máquinas) já é o mais econômico entre os comparados.";
  } else if (atual.cumpre) {
    const economia = atual.total - melhor.total;
    cenarioConclusao.textContent = "Melhor cenário: " + melhor.maquinas + " máquinas. Economiza " + formatarMoeda(economia) + " em relação ao seu cenário (" + maquinas + " máquinas).";
  } else {
    cenarioConclusao.textContent = "Seu cenário não cumpre o prazo. O mais econômico que cumpre é com " + melhor.maquinas + " máquinas (custo total de " + formatarMoeda(melhor.total) + ").";
  }

  // Desenha a tabela
  for (let i = 0; i < cenarios.length; i++) {
    const c = cenarios[i];
    const linha = document.createElement("tr");

    if (c === melhor) {
      linha.className = "melhor";
    }

    let textoMaquinas = c.maquinas;
    if (c === atual) {
      textoMaquinas = c.maquinas + " (seu cenário)";
    }

    let textoCumpre = "Não";
    let textoOcioso = "-";
    let textoTotal = "-";

    if (c.cumpre) {
      textoCumpre = "Sim";
      textoOcioso = formatarMoeda(c.ocioso);
      textoTotal = formatarMoeda(c.total);
    }

    // Comparação com o cenário do usuário
    let textoDiferenca = "-";

    if (c === atual) {
      textoDiferenca = "Seu cenário";
    } else if (c.cumpre && atual.cumpre) {
      const diferenca = atual.total - c.total;

      if (diferenca > 0.005) {
        textoDiferenca = "Economiza " + formatarMoeda(diferenca);
      } else if (diferenca < -0.005) {
        textoDiferenca = "Custa " + formatarMoeda(-diferenca) + " a mais";
      } else {
        textoDiferenca = "Igual";
      }
    }

    linha.appendChild(criarCelula(textoMaquinas));
    linha.appendChild(criarCelula(c.dias));
    linha.appendChild(criarCelula(textoCumpre));
    linha.appendChild(criarCelula(textoOcioso));
    linha.appendChild(criarCelula(textoTotal));
    linha.appendChild(criarCelula(textoDiferenca));

    corpoCenarios.appendChild(linha);
  }

  areaCenarios.style.display = "block";
}

// Botão que preenche um exemplo e já calcula
function carregarExemplo() {
  if (listaProdutos.length === 0) {
    mensagemErro.textContent = "Cadastre pelo menos uma peça na página Produtos para usar o exemplo.";
    return;
  }

  // Usa a primeira peça da lista
  selectProduto.value = 0;
  aplicarProduto(0);

  inputPedido.value = 2000;
  inputMaquinas.value = 5;
  inputHoras.value = 8;
  inputEficiencia.value = 85;
  inputDias.value = 5;

  calcular();
}

// Botão que limpa tudo
function limpar() {
  selectProduto.value = "";
  inputPedido.value = "";
  inputMaquinas.value = "";
  inputHoras.value = "";
  inputEficiencia.value = "";
  inputDias.value = "";
  inputOperadores.value = "";
  inputCiclo.value = "";
  inputRefugo.value = "";
  inputPrecoMaterial.value = "";
  inputCustoMO.value = "";
  inputCustoMaquina.value = "";

  ficha.style.display = "none";
  mensagemErro.textContent = "";
  situacao.textContent = "Preencha os dados e clique em Calcular.";
  situacao.className = "";
  resCapacidade.textContent = "-";
  resPrazo.textContent = "-";
  resTotal.textContent = "-";
  barra.style.width = "0%";
  barra.className = "";
  barraTexto.textContent = "Capacidade em relação à produção necessária";
  comoResolver.style.display = "none";
  areaCustos.style.display = "none";
  areaDesperdicio.style.display = "none";
  areaCenarios.style.display = "none";
}

// Ligando os botões às funções
document.getElementById("btn-calcular").addEventListener("click", calcular);
document.getElementById("btn-exemplo").addEventListener("click", carregarExemplo);
document.getElementById("btn-limpar").addEventListener("click", limpar);