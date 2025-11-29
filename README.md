# 📊 Plataforma de Indicadores Financeiros

Uma plataforma web moderna e profissional para análise financeira, convertida de uma planilha Excel com VBA.

## 🚀 Funcionalidades

A plataforma calcula e apresenta os seguintes indicadores financeiros:

### 1. **Ciclo Operacional e de Caixa**
- Prazo Médio de Estocagem (PME)
- Prazo Médio de Recebimento (PMR)
- Prazo Médio de Pagamento (PMP)
- Ciclo Operacional
- Ciclo de Conversão de Caixa

### 2. **Margem de Contribuição e Ponto de Equilíbrio**
- Receita Total
- Custos Variáveis e Fixos
- Margem de Contribuição (valor e percentual)
- Ponto de Equilíbrio Contábil

### 3. **Análise Marginal e Alavancagem**
- Análise Marginal
- Grau de Alavancagem Operacional (GAO)

### 4. **Balanço Patrimonial**
- Ativo Circulante (Caixa, Estoque, Contas a Receber)
- Ativo Não Circulante
- Passivo Circulante e Não Circulante
- Patrimônio Líquido

### 5. **Demonstração do Resultado (DRE)**
- Receita Total
- Custos Variáveis e Fixos
- Lucro Bruto, Operacional e Líquido
- Despesas Financeiras

### 6. **Índices de Liquidez**
- Liquidez Corrente
- Liquidez Seca
- Liquidez Geral

### 7. **Índices de Endividamento**
- Endividamento Geral
- Composição do Endividamento

### 8. **Índices de Rentabilidade**
- Margem Líquida
- ROE (Return on Equity)
- ROA (Return on Assets)

### 9. **Resumo de Indicadores**
- Tabela comparativa com valores, metas e status
- Indicadores visuais (✅ para dentro da meta, ⚠️ para fora da meta)

### 10. **Gráficos Interativos**
- Gráfico de Ciclos Operacionais
- Gráfico de Rentabilidade
- Gráfico de Liquidez e Endividamento

## 📁 Estrutura do Projeto

```
gestao_financeira/
├── index.html      # Estrutura HTML da plataforma
├── styles.css      # Estilos e design moderno
├── script.js       # Lógica de cálculos e interatividade
└── README.md       # Este arquivo
```

## 🎯 Como Usar

1. **Abra o arquivo `index.html`** no seu navegador
2. **Preencha os campos** com os valores financeiros da sua empresa
3. **Os cálculos são atualizados automaticamente** conforme você digita
4. **Visualize os gráficos** e o resumo de indicadores na parte inferior

## 💡 Características

- ✅ **Interface moderna e responsiva** - Funciona em desktop, tablet e mobile
- ✅ **Cálculos em tempo real** - Todos os indicadores são calculados automaticamente
- ✅ **Gráficos interativos** - Visualizações usando Chart.js
- ✅ **Sistema de metas** - Comparação automática com metas pré-definidas
- ✅ **Design profissional** - Interface bonita e intuitiva
- ✅ **Sem dependências externas** - Apenas Chart.js via CDN

## 🔧 Tecnologias Utilizadas

- **HTML5** - Estrutura da página
- **CSS3** - Estilização moderna com gradientes e animações
- **JavaScript (ES6+)** - Lógica de cálculos e interatividade
- **Chart.js** - Biblioteca para gráficos interativos

## 📊 Valores Padrão

A plataforma vem com valores padrão pré-preenchidos para demonstração. Você pode alterá-los conforme necessário.

## 🎨 Personalização

Você pode personalizar:
- **Metas dos indicadores** - Edite o objeto `metas` no arquivo `script.js`
- **Cores e estilos** - Modifique as variáveis CSS em `styles.css`
- **Valores padrão** - Altere os atributos `value` nos inputs do `index.html`

## 📝 Notas

- Todos os valores monetários são formatados em Real (R$)
- Percentuais são exibidos com 2 casas decimais
- Os cálculos seguem as fórmulas financeiras padrão da análise financeira

## 🌐 Compatibilidade

A plataforma funciona em todos os navegadores modernos:
- Chrome/Edge (recomendado)
- Firefox
- Safari
- Opera

---

**Desenvolvido para análise financeira profissional** 📈

