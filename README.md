# FinDash: Sistema de Gestão Financeira e Fluxo de Caixa

## Visão Geral
O FinDash é uma aplicação web interativa desenvolvida para a gestão e o controle de fluxo de caixa pessoal e de pequenas operações corporativas. O projeto foi arquitetado com base em Programação Orientada a Objetos (POO), visando escalabilidade, separação de responsabilidades e uma experiência de usuário (UX) fundamentada em padrões de Software as a Service (SaaS).

## Contexto e Problema de Negócio
A falta de visibilidade sobre o fluxo de caixa é um dos principais fatores de risco para pequenas empresas e profissionais independentes. O FinDash propõe uma solução direta ao automatizar a categorização de despesas e receitas, fornecendo uma visualização de dados analítica em tempo real e permitindo a exportação de relatórios para auditorias contábeis.

## Documentação Técnica e Arquitetura (RFC)

### 1. Requisitos do Sistema
**Requisitos Funcionais (RF):**
- [RF-01] O sistema deve permitir o registro de transações financeiras com descrição, valor e categoria.
- [RF-02] O sistema deve converter automaticamente entradas classificadas como despesas para valores negativos no processamento lógico.
- [RF-03] O sistema deve gerar e atualizar um gráfico de distribuição de despesas em tempo real.
- [RF-04] O sistema deve permitir a exportação integral dos dados tabulares para o formato .csv.

**Requisitos Não Funcionais (RNF):**
- [RNF-01] O sistema deve persistir os dados no lado do cliente (Client-side) via LocalStorage, garantindo funcionamento offline e latência zero.
- [RNF-02] A interface deve ser responsiva e adaptar-se automaticamente ao esquema de cores do sistema operacional do usuário (Dark/Light Mode).

### 2. Registro de Decisão de Arquitetura (ADR)
- **Padrão MVC Simplificado em JavaScript Nativo:** Para evitar o overhead de frameworks complexos em um escopo contido, optou-se pela utilização de JavaScript Vanilla (ES6+). A camada de dados e persistência foi isolada na classe estática `Storage` (Model), enquanto a lógica de negócios e a manipulação de interface foram encapsuladas na classe `FinanceApp` (Controller/View).
- **Prevenção de Falhas de Entrada (Data Integrity):** Implementou-se uma regra de negócio que força a inversão de sinal financeiro com base na categoria selecionada, mitigando erros humanos no registro de saídas de caixa.

## Tecnologias Utilizadas
- **Estrutura e Estilização:** HTML5 Semântico e CSS3 (utilizando CSS Custom Properties para manutenção de Design System).
- **Lógica e Dinâmica:** JavaScript (ES6+) orientado a objetos.
- **Visualização de Dados:** Chart.js para renderização de gráficos em canvas.
- **Iconografia:** Phosphor Icons.

## Execução do Projeto
Para executar o projeto localmente, realize o clone do repositório e inicie o arquivo principal em um navegador web:

```bash
git clone [https://github.com/vantevb/1-finance-dashboard.git](https://github.com/vantevb/1-finance-dashboard.git)