// Dados e funções que mais de uma página usa

// ---------- PRODUTOS ----------

// Nome com que a lista fica guardada no navegador
const chave = "produtosV2";

// Peças que já vêm cadastradas (valores de referência, editáveis)
// ciclo = segundos por peça | taxa = peças por hora (3600 / ciclo)
// refugo = porcentagem de peças que saem com defeito
const produtosPadrao = [
  {
    nome: "Eixo de transmissão Ø25 × 200 mm",
    especificacao: "Eixo cilíndrico para transmissão de potência, Ø25 mm e 200 mm de comprimento",
    processo: "Torno CNC",
    material: "Aço SAE 1045",
    materialKg: 0.8,
    precoMaterial: 12,
    ciclo: 180,
    operadores: 1,
    custoMO: 36,
    custoMaquina: 60,
    taxa: 20,
    refugo: 2
  },
  {
    nome: "Engrenagem cilíndrica Z30 M2",
    especificacao: "Engrenagem de dentes retos, 30 dentes, módulo 2 (Ø externo 64 mm), largura 20 mm, furo Ø20 mm",
    processo: "Torneamento + fresagem de dentes",
    material: "Aço SAE 1045",
    materialKg: 0.6,
    precoMaterial: 12,
    ciclo: 240,
    operadores: 1,
    custoMO: 36,
    custoMaquina: 80,
    taxa: 15,
    refugo: 3
  },
  {
    nome: "Bucha Ø40 × 30 mm",
    especificacao: "Bucha cilíndrica Ø40 mm, 30 mm de comprimento, furo Ø20 mm",
    processo: "Torno CNC",
    material: "Aço SAE 1020",
    materialKg: 0.35,
    precoMaterial: 10.3,
    ciclo: 75,
    operadores: 1,
    custoMO: 36,
    custoMaquina: 60,
    taxa: 48,
    refugo: 1.5
  },
  {
    nome: "Parafuso sextavado M10 × 50",
    especificacao: "Parafuso sextavado M10, 50 mm de comprimento, usinado a partir de barra sextavada",
    processo: "Torno CNC",
    material: "Aço SAE 1020",
    materialKg: 0.11,
    precoMaterial: 10.3,
    ciclo: 25,
    operadores: 1,
    custoMO: 36,
    custoMaquina: 60,
    taxa: 144,
    refugo: 1
  },
  {
    nome: "Tampa plástica Ø50 mm",
    especificacao: "Tampa de parede fina, Ø50 mm. Molde de 4 cavidades, ciclo de 30 s (7,5 s por peça)",
    processo: "Injeção",
    material: "Polipropileno (PP)",
    materialKg: 0.012,
    precoMaterial: 9,
    ciclo: 7.5,
    operadores: 0.5,
    custoMO: 30,
    custoMaquina: 70,
    taxa: 480,
    refugo: 2
  }
];

// Lê a lista guardada no navegador
function carregarProdutos() {
  const salvo = localStorage.getItem(chave);

  // Se ainda não tem nada salvo, guarda a lista padrão
  if (salvo === null) {
    salvarProdutos(produtosPadrao);
    return produtosPadrao;
  }

  // O LocalStorage só guarda texto, então convertemos de volta para lista
  return JSON.parse(salvo);
}

// Guarda a lista no navegador (convertendo para texto)
function salvarProdutos(lista) {
  localStorage.setItem(chave, JSON.stringify(lista));
}

// Devolve a taxa de refugo da peça (peças antigas, sem esse campo, contam como 0%)
function obterRefugo(produto) {
  if (produto.refugo === undefined) {
    return 0;
  }

  return produto.refugo;
}

// Calcula o custo de fabricar UMA peça
function calcularCustoPeca(produto) {
  const horasPorPeca = produto.ciclo / 3600;

  const material = produto.materialKg * produto.precoMaterial;
  const maoDeObra = horasPorPeca * produto.operadores * produto.custoMO;
  const maquina = horasPorPeca * produto.custoMaquina;

  return {
    material: material,
    maoDeObra: maoDeObra,
    maquina: maquina,
    total: material + maoDeObra + maquina
  };
}

// Transforma um número em dinheiro (ex: 14.4 vira R$ 14,40)
function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// ---------- HISTÓRICO ----------

const chaveHistorico = "historico";

// Lê o histórico guardado (se não existir, devolve uma lista vazia)
function carregarHistorico() {
  const salvo = localStorage.getItem(chaveHistorico);

  if (salvo === null) {
    return [];
  }

  return JSON.parse(salvo);
}

// Guarda o histórico no navegador
function salvarHistorico(lista) {
  localStorage.setItem(chaveHistorico, JSON.stringify(lista));
}

// Coloca uma simulação nova no começo da lista
function adicionarAoHistorico(registro) {
  const lista = carregarHistorico();
  lista.unshift(registro);

  // Guarda só as 30 mais recentes
  while (lista.length > 30) {
    lista.pop();
  }

  salvarHistorico(lista);
}