// Variáveis globais para os gráficos
let chartCiclos, chartRentabilidade, chartLiquidez;

// Metas dos indicadores
const metas = {
    cicloOperacional: 60,
    cicloCaixa: 20,
    margemContribuicao: 0.4,
    pontoEquilibrio: 300000,
    gao: 2,
    liquidezCorrente: 1.5,
    liquidezSeca: 1,
    endividamentoGeral: 0.6,
    margemLiquida: 8,
    roe: 10
};

// Formatação de valores
function formatarMoeda(valor) {
    if (isNaN(valor) || !isFinite(valor)) return 'R$ 0,00';
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
}

function formatarPercentual(valor) {
    if (isNaN(valor) || !isFinite(valor)) return '0,00%';
    return (valor * 100).toFixed(2) + '%';
}

function formatarNumero(valor, decimais = 2) {
    if (isNaN(valor) || !isFinite(valor)) return '0,00';
    return valor.toFixed(decimais);
}

// Função principal de cálculo
function calcularTodos() {
    // Ciclo Operacional e de Caixa
    const pme = parseFloat(document.getElementById('pme').value) || 0;
    const pmr = parseFloat(document.getElementById('pmr').value) || 0;
    const pmp = parseFloat(document.getElementById('pmp').value) || 0;
    const cicloOperacional = pme + pmr;
    const cicloCaixa = cicloOperacional - pmp;

    document.getElementById('ciclo-operacional').textContent = `${formatarNumero(cicloOperacional, 0)} dias`;
    document.getElementById('ciclo-caixa').textContent = `${formatarNumero(cicloCaixa, 0)} dias`;

    // Margem de Contribuição
    const receitaTotal = parseFloat(document.getElementById('receita-total').value) || 0;
    const custosVariaveis = parseFloat(document.getElementById('custos-variaveis').value) || 0;
    const custosFixos = parseFloat(document.getElementById('custos-fixos').value) || 0;
    const margemContribuicao = receitaTotal - custosVariaveis;
    const margemContribuicaoPct = receitaTotal > 0 ? margemContribuicao / receitaTotal : 0;
    const pontoEquilibrio = margemContribuicaoPct > 0 ? custosFixos / margemContribuicaoPct : 0;

    document.getElementById('margem-contribuicao').textContent = formatarMoeda(margemContribuicao);
    document.getElementById('margem-contribuicao-pct').textContent = formatarPercentual(margemContribuicaoPct);
    document.getElementById('ponto-equilibrio').textContent = formatarMoeda(pontoEquilibrio);

    // Análise Marginal
    const lucroOperacionalAtual = parseFloat(document.getElementById('lucro-operacional-atual').value) || 0;
    const lucroOperacionalNovo = parseFloat(document.getElementById('lucro-operacional-novo').value) || 0;
    const receitaAtual = parseFloat(document.getElementById('receita-atual').value) || 0;
    const receitaNova = parseFloat(document.getElementById('receita-nova').value) || 0;
    const variacaoReceita = receitaNova - receitaAtual;
    const analiseMarginal = variacaoReceita > 0 ? (lucroOperacionalNovo - lucroOperacionalAtual) / variacaoReceita : 0;
    const variacaoLucroPct = lucroOperacionalAtual > 0 ? (lucroOperacionalNovo - lucroOperacionalAtual) / lucroOperacionalAtual : 0;
    const variacaoReceitaPct = receitaAtual > 0 ? variacaoReceita / receitaAtual : 0;
    const gao = variacaoReceitaPct > 0 ? variacaoLucroPct / variacaoReceitaPct : 0;

    document.getElementById('analise-marginal').textContent = formatarPercentual(analiseMarginal);
    document.getElementById('gao').textContent = formatarNumero(gao);

    // Balanço Patrimonial
    const caixa = parseFloat(document.getElementById('caixa').value) || 0;
    const estoque = parseFloat(document.getElementById('estoque').value) || 0;
    const contasReceber = parseFloat(document.getElementById('contas-receber').value) || 0;
    const ativoCirculante = caixa + estoque + contasReceber;
    const ativoNaoCirculante = parseFloat(document.getElementById('ativo-nao-circulante').value) || 0;
    const totalAtivo = ativoCirculante + ativoNaoCirculante;

    const passivoCirculante = parseFloat(document.getElementById('passivo-circulante').value) || 0;
    const passivoNaoCirculante = parseFloat(document.getElementById('passivo-nao-circulante').value) || 0;
    const patrimonioLiquido = parseFloat(document.getElementById('patrimonio-liquido').value) || 0;
    const totalPassivoPL = passivoCirculante + passivoNaoCirculante + patrimonioLiquido;

    document.getElementById('ativo-circulante').textContent = formatarMoeda(ativoCirculante);
    document.getElementById('total-ativo').textContent = formatarMoeda(totalAtivo);
    document.getElementById('total-passivo-pl').textContent = formatarMoeda(totalPassivoPL);

    // DRE
    const lucroBruto = receitaTotal - custosVariaveis;
    const lucroOperacional = lucroBruto - custosFixos;
    const despesasFinanceiras = parseFloat(document.getElementById('despesas-financeiras').value) || 0;
    const lucroLiquido = lucroOperacional - despesasFinanceiras;

    document.getElementById('dre-receita').textContent = formatarMoeda(receitaTotal);
    document.getElementById('dre-custos-variaveis').textContent = formatarMoeda(custosVariaveis);
    document.getElementById('dre-lucro-bruto').textContent = formatarMoeda(lucroBruto);
    document.getElementById('dre-custos-fixos').textContent = formatarMoeda(custosFixos);
    document.getElementById('dre-lucro-operacional').textContent = formatarMoeda(lucroOperacional);
    document.getElementById('dre-lucro-liquido').textContent = formatarMoeda(lucroLiquido);

    // Índices de Liquidez
    let liquidezCorrente = 0;
    let liquidezSeca = 0;
    let liquidezGeral = 0;
    
    if (passivoCirculante > 0) {
        liquidezCorrente = ativoCirculante / passivoCirculante;
        liquidezSeca = (ativoCirculante - estoque) / passivoCirculante;
    }
    
    const totalPassivos = passivoCirculante + passivoNaoCirculante;
    if (totalPassivos > 0) {
        liquidezGeral = (ativoCirculante + ativoNaoCirculante) / totalPassivos;
    }

    document.getElementById('liquidez-corrente').textContent = formatarNumero(liquidezCorrente);
    document.getElementById('liquidez-seca').textContent = formatarNumero(liquidezSeca);
    document.getElementById('liquidez-geral').textContent = formatarNumero(liquidezGeral);

    // Índices de Endividamento
    let endividamentoGeral = 0;
    let composicaoEndividamento = 0;
    
    if (totalAtivo > 0) {
        endividamentoGeral = totalPassivos / totalAtivo;
    }
    
    if (totalPassivos > 0) {
        composicaoEndividamento = passivoCirculante / totalPassivos;
    }

    document.getElementById('endividamento-geral').textContent = formatarPercentual(endividamentoGeral);
    document.getElementById('composicao-endividamento').textContent = formatarPercentual(composicaoEndividamento);

    // Índices de Rentabilidade
    let margemLiquida = 0;
    let roe = 0;
    let roa = 0;
    
    if (receitaTotal > 0) {
        margemLiquida = lucroLiquido / receitaTotal;
    }
    
    if (patrimonioLiquido > 0) {
        roe = lucroLiquido / patrimonioLiquido;
    }
    
    if (totalAtivo > 0) {
        roa = lucroLiquido / totalAtivo;
    }

    document.getElementById('margem-liquida').textContent = formatarPercentual(margemLiquida);
    document.getElementById('roe').textContent = formatarPercentual(roe);
    document.getElementById('roa').textContent = formatarPercentual(roa);

    // Atualizar gráficos - passar valores calculados
    atualizarGraficos({
        pme: pme,
        pmr: pmr,
        pmp: pmp,
        cicloOperacional: cicloOperacional,
        cicloCaixa: cicloCaixa,
        margemLiquida: margemLiquida,
        roe: roe,
        roa: roa,
        liquidezCorrente: liquidezCorrente,
        liquidezSeca: liquidezSeca,
        endividamentoGeral: endividamentoGeral
    });

    // Atualizar resumo
    atualizarResumo({
        cicloOperacional,
        cicloCaixa,
        margemContribuicaoPct,
        pontoEquilibrio,
        gao,
        liquidezCorrente,
        liquidezSeca,
        endividamentoGeral,
        margemLiquida: margemLiquida * 100,
        roe: roe * 100
    });
}

// Atualizar gráficos
function atualizarGraficos(valores) {
    const pme = valores.pme || 0;
    const pmr = valores.pmr || 0;
    const pmp = valores.pmp || 0;
    const cicloOperacional = valores.cicloOperacional || 0;
    const cicloCaixa = valores.cicloCaixa || 0;

    const margemLiquidaPct = (valores.margemLiquida || 0) * 100;
    const roePct = (valores.roe || 0) * 100;
    const roaPct = (valores.roa || 0) * 100;

    const liquidezCorrente = valores.liquidezCorrente || 0;
    const liquidezSeca = valores.liquidezSeca || 0;
    const endividamentoGeralPct = (valores.endividamentoGeral || 0) * 100;

    // Gráfico de Ciclos
    if (chartCiclos) {
        chartCiclos.destroy();
    }
    const ctxCiclos = document.getElementById('chartCiclos').getContext('2d');
    chartCiclos = new Chart(ctxCiclos, {
        type: 'bar',
        data: {
            labels: ['PME', 'PMR', 'PMP', 'Ciclo Operacional', 'Ciclo de Caixa'],
            datasets: [{
                label: 'Dias',
                data: [pme, pmr, pmp, cicloOperacional, cicloCaixa],
                backgroundColor: [
                    'rgba(54, 96, 146, 0.8)',
                    'rgba(74, 144, 226, 0.8)',
                    'rgba(255, 193, 7, 0.8)',
                    'rgba(40, 167, 69, 0.8)',
                    'rgba(220, 53, 69, 0.8)'
                ],
                borderColor: [
                    'rgba(54, 96, 146, 1)',
                    'rgba(74, 144, 226, 1)',
                    'rgba(255, 193, 7, 1)',
                    'rgba(40, 167, 69, 1)',
                    'rgba(220, 53, 69, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Ciclo Operacional e de Caixa',
                    font: {
                        size: 16,
                        weight: 'bold'
                    }
                },
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Dias'
                    }
                }
            }
        }
    });

    // Gráfico de Rentabilidade
    if (chartRentabilidade) {
        chartRentabilidade.destroy();
    }
    const ctxRentabilidade = document.getElementById('chartRentabilidade').getContext('2d');
    chartRentabilidade = new Chart(ctxRentabilidade, {
        type: 'doughnut',
        data: {
            labels: ['Margem Líquida', 'ROE', 'ROA'],
            datasets: [{
                data: [
                    margemLiquidaPct,
                    roePct,
                    roaPct
                ],
                backgroundColor: [
                    'rgba(54, 96, 146, 0.8)',
                    'rgba(74, 144, 226, 0.8)',
                    'rgba(40, 167, 69, 0.8)'
                ],
                borderColor: [
                    'rgba(54, 96, 146, 1)',
                    'rgba(74, 144, 226, 1)',
                    'rgba(40, 167, 69, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Indicadores de Rentabilidade (%)',
                    font: {
                        size: 16,
                        weight: 'bold'
                    }
                },
                legend: {
                    position: 'bottom'
                }
            }
        }
    });

    // Gráfico de Liquidez
    if (chartLiquidez) {
        chartLiquidez.destroy();
    }
    const ctxLiquidez = document.getElementById('chartLiquidez').getContext('2d');
    chartLiquidez = new Chart(ctxLiquidez, {
        type: 'bar',
        data: {
            labels: ['Liquidez Corrente', 'Liquidez Seca', 'Endividamento Geral'],
            datasets: [{
                label: 'Valor',
                data: [liquidezCorrente, liquidezSeca, endividamentoGeralPct],
                backgroundColor: [
                    'rgba(40, 167, 69, 0.8)',
                    'rgba(74, 144, 226, 0.8)',
                    'rgba(255, 193, 7, 0.8)'
                ],
                borderColor: [
                    'rgba(40, 167, 69, 1)',
                    'rgba(74, 144, 226, 1)',
                    'rgba(255, 193, 7, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Índices de Liquidez e Endividamento',
                    font: {
                        size: 16,
                        weight: 'bold'
                    }
                },
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Atualizar resumo de indicadores
function atualizarResumo(valores) {
    const resumo = [
        {
            nome: 'Ciclo Operacional (dias)',
            valor: valores.cicloOperacional.toFixed(0),
            meta: metas.cicloOperacional,
            comparacao: (a, b) => a <= b
        },
        {
            nome: 'Ciclo de Conversão de Caixa (dias)',
            valor: valores.cicloCaixa.toFixed(0),
            meta: metas.cicloCaixa,
            comparacao: (a, b) => a <= b
        },
        {
            nome: 'Margem de Contribuição (%)',
            valor: (valores.margemContribuicaoPct * 100).toFixed(2),
            meta: metas.margemContribuicao * 100,
            comparacao: (a, b) => a >= b
        },
        {
            nome: 'Ponto de Equilíbrio (R$)',
            valor: formatarMoeda(valores.pontoEquilibrio),
            meta: metas.pontoEquilibrio,
            comparacao: (a, b) => a <= b,
            isMoeda: true
        },
        {
            nome: 'Grau de Alavancagem Operacional',
            valor: valores.gao.toFixed(2),
            meta: metas.gao,
            comparacao: (a, b) => a <= b
        },
        {
            nome: 'Liquidez Corrente',
            valor: valores.liquidezCorrente.toFixed(2),
            meta: metas.liquidezCorrente,
            comparacao: (a, b) => a >= b
        },
        {
            nome: 'Liquidez Seca',
            valor: valores.liquidezSeca.toFixed(2),
            meta: metas.liquidezSeca,
            comparacao: (a, b) => a >= b
        },
        {
            nome: 'Endividamento Geral',
            valor: (valores.endividamentoGeral * 100).toFixed(2) + '%',
            meta: metas.endividamentoGeral * 100,
            comparacao: (a, b) => a <= b,
            isPercentual: true
        },
        {
            nome: 'Margem Líquida (%)',
            valor: valores.margemLiquida.toFixed(2),
            meta: metas.margemLiquida,
            comparacao: (a, b) => a >= b
        },
        {
            nome: 'ROE (%)',
            valor: valores.roe.toFixed(2),
            meta: metas.roe,
            comparacao: (a, b) => a >= b
        }
    ];

    const tbody = document.getElementById('summary-body');
    tbody.innerHTML = '';

    resumo.forEach(item => {
        const tr = document.createElement('tr');
        
        let valorComparacao = item.isMoeda 
            ? parseFloat(item.valor.replace(/[^\d,]/g, '').replace(',', '.'))
            : parseFloat(item.valor.replace('%', '').replace(',', '.'));
        
        const metaFormatada = item.isMoeda 
            ? formatarMoeda(item.meta)
            : item.isPercentual 
                ? item.meta.toFixed(2) + '%'
                : item.meta.toFixed(2);

        const status = item.comparacao(valorComparacao, item.meta) ? '✅' : '⚠️';
        const statusClass = item.comparacao(valorComparacao, item.meta) ? 'status-ok' : 'status-warning';

        tr.innerHTML = `
            <td>${item.nome}</td>
            <td>${item.valor}</td>
            <td>${metaFormatada}</td>
            <td class="${statusClass}">${status}</td>
        `;

        tbody.appendChild(tr);
    });
}

// Event listeners para todos os inputs
function adicionarEventListeners() {
    const inputs = document.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
        input.addEventListener('input', calcularTodos);
        input.addEventListener('change', calcularTodos);
    });
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    adicionarEventListeners();
    calcularTodos();
});

