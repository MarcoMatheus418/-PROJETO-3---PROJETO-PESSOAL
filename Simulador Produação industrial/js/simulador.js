const selectProduto = document.getElementById("produto");
const inputPedido = document.getElementById("pedido");
const inputMaquinas = document.getElementById("maquinas");
const inputHoras = document.getElementById("horas");
const inputEficiencia = document.getElementById("eficiencia");
const inputDias = document.getElementById("dias");
const inputOperadores = document.getElementById("operadores");

const inputCiclo = document.getElementById("ciclo");
const inputRefugo = document.getElementById("refugo");
const inputPrecoMaterial = document.getElementById("preco-material");
const inputCustoMO = document.getElementById("custo-mo");
const inputCustoMaquina = document.getElementById("custo-maquina");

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

const areaGrafico = document.getElementById("area-grafico");
const graficoConclusao = document.getElementById("grafico-conclusao");
const grafico = document.getElementById("grafico");

const comoResolver = document.getElementById("como-resolver");
const solMaquinas = document.getElementById("sol-maquinas");
const solHoras = document.getElementById("sol-horas");
const solDias = document.getElementById("sol-dias");

const areaCustos = document.getElementById("area-custos");
const resMaterial = document.getElementById("res-material");
const resMO = document.getElementById("res-mo");
const resMaquina = document.getElementById("res-maquina");
const resCustoTotal = document.getElementById("res-custo-total");
const resCustoPeca = document.getElementById("res-custo-peca");
const resHorasMaquina = document.getElementById("res-horas-maquina");
const resTempo = document.getElementById("res-tempo");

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

const areaCenarios = document.getElementById("area-cenarios");
const cenarioConclusao = document.getElementById("cenario-conclusao");
const corpoCenarios = document.getElementById("corpo-cenarios");

const listaProdutos = carregarProdutos();

function arredondarParaCima(valor) {
  return Math.ceil(valor - 0.000001);
}

function criarCelula(texto) {
  const celula = document.createElement("td");
  celula.textContent = texto;
  return celula;
}

function preencherProdutos() {
  for (let i = 0; i < listaProdutos.length; i++) {
    const opcao = document.createElement("option");
    opcao.value = i;
    opcao.textContent = listaProdutos[i].nome + " (" + listaProdutos[i].processo + ")";
    selectProduto.appendChild(opcao);
  }
}

preencherProdutos();

function aplicarProduto(posicao) {
  const produto = listaProdutos[posicao];
  const refugo = obterRefugo(produto);

  fichaEspecificacao.textContent = produto.especificacao;
  fichaProcesso.textContent = produto.processo;
  fichaMaterial.textContent = produto.material;
  fichaMaterialKg.textContent = produto.materialKg.toLocaleString("pt-BR") + " kg";
  fichaCiclo.textContent = produto.ciclo.toLocaleString("pt-BR") + " s";
  fichaTaxa.textContent = produto.taxa.toLocaleString("pt-BR") + " peças/hora";
  fichaRefugo.textContent = refugo.toLocaleString("pt-BR") + "%";
  ficha.style.display = "block";

  inputOperadores.value = produto.operadores;
  inputCiclo.value = produto.ciclo;
  inputRefugo.value = refugo;
  inputPrecoMaterial.value = produto.precoMaterial;
  inputCustoMO.value = produto.custoMO;
  inputCustoMaquina.value = produto.custoMaquina;
}

function limparResultados() {
  situacao.textContent = "Preencha os dados para ver o resultado.";
  situacao.className = "";
  resCapacidade.textContent = "-";
  resPrazo.textContent = "-";
  resTotal.textContent = "-";
  barra.style.width = "0%";
  barra.className = "";
  barraTexto.textContent = "Capacidade em relação à produção necessária";
  areaGrafico.style.display = "none";
  comoResolver.style.display = "none";
  areaCustos.style.display = "none";
  areaDesperdicio.style.display = "none";
  areaCenarios.style.display = "none";
}

function recusar(texto, modoAutomatico, avisar) {
  limparResultados();

  // No modo manual sempre mostra o erro. No automático, só quando o valor
  // digitado é inválido (e não quando o campo ainda está vazio).
  if (!modoAutomatico || avisar) {
    mensagemErro.textContent = texto;
  }
}

function calcular(modoAutomatico) {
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

  if (selectProduto.value === "") {
    recusar("Selecione uma peça. Se a lista estiver vazia, cadastre na página Produtos.", modoAutomatico);
    return;
  }

  if (pedido <= 0 || maquinas <= 0 || horas <= 0 || eficiencia <= 0 || dias <= 0 || operadores <= 0) {
    recusar("Preencha todos os campos com valores maiores que zero.", modoAutomatico);
    return;
  }

  if (ciclo <= 0 || precoMaterial <= 0 || custoMO <= 0 || custoMaquina <= 0) {
    recusar("Os campos da área Ajustar custos devem ser maiores que zero (o refugo pode ser zero).", modoAutomatico);
    return;
  }

  if (refugo < 0 || refugo >= 100) {
    recusar("A taxa de refugo deve estar entre 0 e 99,9%.", modoAutomatico, true);
    return;
  }

  if (eficiencia > 100) {
    recusar("A eficiência não pode ser maior que 100%.", modoAutomatico, true);
    return;
  }

  if (horas > 24) {
    recusar("Um dia tem no máximo 24 horas de trabalho.", modoAutomatico, true);
    return;
  }

  if (!Number.isInteger(pedido) || !Number.isInteger(maquinas) || !Number.isInteger(dias)) {
    recusar("Pedido, máquinas e dias devem ser números inteiros.", modoAutomatico, true);
    return;
  }

  const produto = listaProdutos[selectProduto.value];

  const fator = eficiencia / 100;
  const pecasPorHora = 3600 / ciclo;

  const pecasProduzir = arredondarParaCima(pedido / (1 - refugo / 100));
  const pecasPerdidas = pecasProduzir - pedido;

  const capacidadeDiaria = maquinas * pecasPorHora * horas * fator;
  const diasNecessarios = arredondarParaCima(pecasProduzir / capacidadeDiaria);
  const capacidadeTotal = capacidadeDiaria * dias;
  const viavel = capacidadeTotal + 0.0001 >= pecasProduzir;
  const diferenca = Math.abs(capacidadeTotal - pecasProduzir);

  const horasMaquina = (pecasProduzir * ciclo / 3600) / fator;
  const custoMaterial = pecasProduzir * produto.materialKg * precoMaterial;
  const custoMaoDeObra = horasMaquina * operadores * custoMO;
  const custoMaquinas = horasMaquina * custoMaquina;
  const custoProducao = custoMaterial + custoMaoDeObra + custoMaquinas;
  const custoPorPecaBoa = custoProducao / pedido;
  const custoPorPecaProduzida = custoProducao / pecasProduzir;
  const tempoProducao = horasMaquina / maquinas;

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

  resCapacidade.textContent = Math.floor(capacidadeDiaria).toLocaleString("pt-BR") + " peças/dia";
  resPrazo.textContent = diasNecessarios + " dias";
  resTotal.textContent = Math.floor(capacidadeTotal).toLocaleString("pt-BR") + " peças";

  const percentual = Math.floor((capacidadeTotal / pecasProduzir) * 100 + 0.0001);
  barra.style.width = Math.min(percentual, 100) + "%";
  barraTexto.textContent = "Capacidade equivale a " + percentual + "% da produção necessária (pedido + defeitos esperados)";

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

  mostrarGrafico(capacidadeDiaria, pecasProduzir, dias, diasNecessarios);

  resMaterial.textContent = formatarMoeda(custoMaterial);
  resMO.textContent = formatarMoeda(custoMaoDeObra);
  resMaquina.textContent = formatarMoeda(custoMaquinas);
  resCustoTotal.textContent = formatarMoeda(custoProducao);
  resCustoPeca.textContent = formatarMoeda(custoPorPecaBoa);
  resHorasMaquina.textContent = horasMaquina.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " h";
  resTempo.textContent = tempoProducao.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " h";
  areaCustos.style.display = "block";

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

  mostrarCenarios(maquinas, pecasPorHora, horas, fator, dias, pecasProduzir, horasMaquina, custoProducao, custoHoraOciosa);

  if (!modoAutomatico) {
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
}

function mostrarGrafico(capacidadeDiaria, pecasProduzir, dias, diasNecessarios) {
  grafico.innerHTML = "";

  let diasMostrar = Math.max(Math.ceil(dias), diasNecessarios);
  let cortado = false;

  if (diasMostrar > 31) {
    diasMostrar = 31;
    cortado = true;
  }

  for (let d = 1; d <= diasMostrar; d++) {
    const acumulado = Math.min(capacidadeDiaria * d, pecasProduzir);
    const percentual = (acumulado / pecasProduzir) * 100;

    const coluna = document.createElement("div");
    coluna.className = "dia";

    if (d === dias) {
      coluna.className = "dia prazo";
    }

    coluna.title = "Dia " + d + ": " + Math.floor(acumulado).toLocaleString("pt-BR") + " de " + pecasProduzir.toLocaleString("pt-BR") + " peças";

    const valor = document.createElement("span");
    valor.className = "valor";
    valor.textContent = Math.floor(percentual + 0.0001) + "%";

    const area = document.createElement("div");
    area.className = "barra-area";

    const barraDia = document.createElement("div");
    barraDia.className = "barra-dia";
    barraDia.style.height = percentual + "%";

    if (acumulado >= pecasProduzir - 0.0001) {
      barraDia.className = "barra-dia concluido";
    }

    if (d > dias) {
      barraDia.className = "barra-dia atrasado";
    }

    area.appendChild(barraDia);

    const rotulo = document.createElement("span");
    rotulo.className = "rotulo";

    if (diasMostrar <= 10) {
      rotulo.textContent = "Dia " + d;
    } else {
      rotulo.textContent = d;
    }

    coluna.appendChild(valor);
    coluna.appendChild(area);
    coluna.appendChild(rotulo);
    grafico.appendChild(coluna);
  }

  let texto = "";

  if (diasNecessarios <= dias) {
    texto = "A produção necessária (" + pecasProduzir.toLocaleString("pt-BR") + " peças) fica pronta no dia " + diasNecessarios + ", de " + dias + " dias disponíveis.";

    if (diasNecessarios < dias) {
      texto = texto + " Sobram " + (dias - diasNecessarios) + " dia(s).";
    }
  } else {
    texto = "A produção necessária (" + pecasProduzir.toLocaleString("pt-BR") + " peças) só fica pronta no dia " + diasNecessarios + ", " + (diasNecessarios - dias) + " dia(s) depois do prazo de " + dias + " dias.";
  }

  if (cortado) {
    texto = texto + " (O gráfico mostra os 31 primeiros dias.)";
  }

  graficoConclusao.textContent = texto;
  areaGrafico.style.display = "block";
}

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

function mostrarCenarios(maquinas, pecasPorHora, horas, fator, dias, pecasProduzir, horasMaquina, custoProducao, custoHoraOciosa) {
  corpoCenarios.innerHTML = "";

  const producaoPorMaquina = pecasPorHora * horas * fator * dias;
  let minimo = arredondarParaCima(pecasProduzir / producaoPorMaquina);

  if (minimo < 1) {
    minimo = 1;
  }

  const quantidades = [minimo, minimo + 1, minimo + 2];

  if (!quantidades.includes(maquinas)) {
    quantidades.push(maquinas);
  }

  quantidades.sort(function (a, b) {
    return a - b;
  });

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

function carregarExemplo() {
  if (listaProdutos.length === 0) {
    mensagemErro.textContent = "Cadastre pelo menos uma peça na página Produtos para usar o exemplo.";
    return;
  }

  selectProduto.value = 0;
  aplicarProduto(0);

  inputPedido.value = 2000;
  inputMaquinas.value = 5;
  inputHoras.value = 8;
  inputEficiencia.value = 85;
  inputDias.value = 5;

  calcular(false);
}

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
  limparResultados();
}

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

  calcular(true);
});

const camposTempoReal = [
  inputPedido,
  inputMaquinas,
  inputHoras,
  inputEficiencia,
  inputDias,
  inputOperadores,
  inputCiclo,
  inputRefugo,
  inputPrecoMaterial,
  inputCustoMO,
  inputCustoMaquina
];

for (let i = 0; i < camposTempoReal.length; i++) {
  camposTempoReal[i].addEventListener("input", function () {
    calcular(true);
  });
}

document.getElementById("btn-calcular").addEventListener("click", function () {
  calcular(false);
});

document.getElementById("btn-exemplo").addEventListener("click", carregarExemplo);
document.getElementById("btn-limpar").addEventListener("click", limpar);