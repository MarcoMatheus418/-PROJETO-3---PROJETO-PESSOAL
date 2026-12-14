# PlanProd

Simulador de planejamento de produção industrial, feito em HTML, CSS e JavaScript puro.

Você escolhe uma peça do catálogo, informa o tamanho do pedido, as máquinas disponíveis e o prazo de entrega, e o PlanProd calcula **se a fábrica consegue cumprir o pedido**, **quanto ele vai custar** e **o que precisa mudar** caso o prazo não seja viável.


---

## Sumário

- [Objetivo](#objetivo)
- [Funcionalidades](#funcionalidades)
- [Telas](#telas)
- [Como o cálculo funciona](#como-o-cálculo-funciona)
- [Tecnologias](#tecnologias)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Como executar](#como-executar)
- [Como usar](#como-usar)
- [Armazenamento de dados](#armazenamento-de-dados)
- [Limitações](#limitações)
- [Melhorias futuras](#melhorias-futuras)

---

## Objetivo

Ajudar quem faz o planejamento de produção (PCP) a responder, de forma rápida e visual, perguntas como:

- Com as máquinas que tenho, consigo entregar o pedido no prazo?
- Quanto vai custar produzir esse pedido?
- Quantas peças vou perder com refugo e quanto isso representa em dinheiro?
- Se não der, o que eu preciso mudar: mais máquinas, mais horas por dia ou um prazo maior?
- Qual quantidade de máquinas é a mais econômica?

---

## Funcionalidades

### Simulador
- Escolha da peça em um catálogo, com ficha técnica (especificação, processo, material, ciclo, produção por máquina e refugo).
- Entrada do pedido, máquinas, horas por dia, eficiência das máquinas, prazo e operadores por máquina.
- Cálculo **em tempo real** enquanto os campos são preenchidos.
- Indicadores de capacidade diária, dias necessários e capacidade até a entrega.
- Barra de progresso mostrando a capacidade em relação à produção necessária.
- Gráfico de **produção acumulada por dia** em relação à meta (verde: meta atingida, vermelho: dias após o prazo).
- Seção **"Como resolver"** quando o pedido é inviável, com sugestões de máquinas, horas por dia ou novo prazo.
- **Custos do pedido**: material, mão de obra, máquinas, custo total e custo por peça boa.
- **Análise de desperdício**: peças perdidas por defeito, horas de máquina ociosas, custo da ociosidade e perda total estimada.
- **Comparação de cenários**: compara diferentes quantidades de máquinas e destaca a mais econômica.
- Ajuste opcional de ciclo, refugo e custos para usar os valores da sua fábrica.
- Botões **Carregar exemplo** e **Limpar**.
- Validação dos campos, com mensagens de erro claras.

### Produtos
- Catálogo com 5 peças de exemplo (eixo, engrenagem, bucha, parafuso e tampa plástica).
- Cadastro de novas peças com especificação, processo, material, consumo de material, ciclo, refugo, operadores e custos.
- Exclusão de peças e botão para restaurar o catálogo padrão.
- Cálculo automático de peças por hora e custo por peça.

### Histórico
- Registro das simulações feitas ao clicar em **Calcular** (guarda as 30 mais recentes).
- Indicadores de total de simulações, pedidos viáveis e inviáveis.
- Exclusão de registros individuais ou limpeza de todo o histórico.

### Início
- Apresentação do sistema, resumo da última simulação, passo a passo de uso e fórmulas utilizadas.

---

## Telas

| Tela | Arquivo | Descrição |
|------|---------|-----------|
| Início | `index.html` | Visão geral, última simulação e fórmulas |
| Simulador | `simulador.html` | Formulário do pedido e resultados |
| Produtos | `produtos.html` | Cadastro e lista de peças |
| Histórico | `historico.html` | Simulações realizadas |

### Tela Início
![Tela de início](docs/inicio.png)

### Tela Simulador
![Tela do simulador](docs/simulador.png)

### Tela Produtos
![Tela de produtos](docs/produtos.png)

### Tela Histórico
![Tela de histórico](docs/historico.png)


## Como o cálculo funciona

```
Peças por hora       = 3600 ÷ tempo de ciclo (segundos)
Peças a produzir     = pedido ÷ (1 − refugo), arredondado para cima
Capacidade diária    = máquinas × peças/hora × horas por dia × eficiência
Dias necessários     = peças a produzir ÷ capacidade diária (arredondado para cima)
Horas de máquina     = peças a produzir × ciclo ÷ 3600 ÷ eficiência
Custo total          = material + mão de obra + máquinas
```

O pedido é considerado **viável** quando a capacidade até a entrega (capacidade diária × dias disponíveis) é maior ou igual às peças a produzir.

Outras regras:

- **Mão de obra** = horas de máquina × operadores por máquina × custo da hora do operador.
- **Ociosidade** = horas reservadas (máquinas × horas por dia × dias) menos as horas de máquina realmente necessárias, valorizadas pelo custo da máquina mais o do operador. Só é calculada quando o pedido é viável.
- **Perda total estimada** = custo das peças perdidas por defeito + custo da ociosidade.
- **Comparação de cenários**: testa a quantidade mínima de máquinas que cumpre o prazo, mais duas a mais, além do cenário informado, e destaca o de menor custo total (produção + ociosidade).

---

## Tecnologias

- **HTML5**
- **CSS3** (layout com Flexbox, menu lateral fixo e responsividade)
- **JavaScript** (ES6, sem frameworks nem bibliotecas)
- **localStorage** para guardar o catálogo e o histórico no navegador

---

## Estrutura de pastas

```
-PROJETO-3---PROJETO-PESSOAL/
└── Simulador Produção industrial/
    ├── index.html
    ├── simulador.html
    ├── produtos.html
    ├── historico.html
    ├── css/
    │   └── estilo.css
    └── js/
        ├── dados.js        # catálogo padrão, localStorage e funções compartilhadas
        ├── inicio.js       # página Início
        ├── simulador.js    # cálculos e resultados do simulador
        ├── produtos.js     # cadastro e lista de peças
        └── historico.js    # lista do histórico
```

---

## Como executar

Não é preciso instalar nada nem usar servidor.

1. Baixe ou clone o repositório:
   ```bash
   git clone https://github.com/MarcoMatheus418/-PROJETO-3---PROJETO-PESSOAL.git
   ```
2. Entre na pasta `Simulador Produação industrial` e abra o arquivo `index.html` no navegador (duplo clique).

---

## Como usar

1. Confira ou cadastre as peças na página **Produtos**.
2. No **Simulador**, escolha a peça e veja a ficha técnica dela.
3. Informe pedido, máquinas, horas por dia, eficiência, prazo e operadores.
4. Veja o resultado atualizar enquanto digita e clique em **Calcular** para registrar a simulação.
5. Se o pedido não for viável, consulte as sugestões em **Como resolver**.
6. Consulte o **Histórico** para comparar as simulações feitas.

Dica: use o botão **Carregar exemplo** para ver o simulador funcionando rapidamente.

---

## Armazenamento de dados

Os dados ficam salvos no `localStorage` do navegador, nas chaves `produtosV2` (catálogo) e `historico` (simulações). Isso significa que:

- os dados ficam só no navegador e no computador onde foram criados;
- limpar os dados do navegador apaga o catálogo e o histórico;
- o catálogo padrão pode ser restaurado a qualquer momento na página Produtos.

---

## Limitações

- Os valores do catálogo são **ilustrativos**, baseados em dados públicos, e devem ser ajustados à realidade de cada fábrica.
- O modelo considera uma única peça por pedido e produção contínua, sem tempo de setup, paradas programadas ou fila entre máquinas.
- Não há back-end nem login: os dados não são compartilhados entre dispositivos.

---

## Melhorias futuras

- Editar peças já cadastradas.
- Exportar o histórico (CSV ou PDF).
- Considerar tempo de setup e troca de ferramenta.
- Simular pedidos com várias peças ao mesmo tempo.
- Gráficos comparando custo e prazo entre cenários.

---

## Autor

Marco  — projeto desenvolvido para o curso Bolsa Futuro Digital Desenvolvimento Front End.
