// --- UTILITÁRIOS ---
const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(value);
};

// --- CAMADA DE DADOS (Persistência) ---
class Storage {
    static getTransactions() {
        const transactions = localStorage.getItem('transactions');
        return transactions ? JSON.parse(transactions) : [];
    }

    static saveTransactions(transactions) {
        localStorage.setItem('transactions', JSON.stringify(transactions));
    }
}

// --- CONTROLADOR PRINCIPAL (Regras de Negócio e Interface) ---
class FinanceApp {
    constructor() {
        this.transactions = Storage.getTransactions();
        this.chartInstance = null;
        
        // Conectando com os IDs do nosso novo HTML
        this.balanceEl = document.getElementById('balance');
        this.incomeEl = document.getElementById('money-plus');
        this.expenseEl = document.getElementById('money-minus');
        this.listEl = document.getElementById('list');
        this.formEl = document.getElementById('form');
        this.ctx = document.getElementById('expensesChart').getContext('2d');
        
        this.init();
    }

    init() {
        // Escutando os cliques e envios
        this.formEl.addEventListener('submit', this.addTransaction.bind(this));
        document.getElementById('export-btn').addEventListener('click', this.exportCSV.bind(this));
        
        // Estilo global do Gráfico
        Chart.defaults.color = '#6b7280';
        Chart.defaults.font.family = "system-ui, -apple-system, sans-serif";
        
        this.updateUI();
    }

    addTransaction(e) {
        e.preventDefault();
        
        const text = document.getElementById('text').value;
        const amountInput = document.getElementById('amount').value;
        const category = document.getElementById('category').value;

        // Validação rigorosa
        if (!text.trim() || !amountInput.trim() || isNaN(amountInput) || Number(amountInput) === 0) {
            alert('Por favor, preencha a descrição e um valor válido.');
            return;
        }

        // Regra de Negócio: Se não for receita, o sistema força a ser despesa (negativo)
        let finalAmount = Math.abs(parseFloat(amountInput)); 
        if (category !== 'Receita') {
            finalAmount = -finalAmount; 
        }

        const transaction = {
            id: crypto.randomUUID(), // Gera um ID único e seguro
            text,
            amount: finalAmount,
            category
        };

        this.transactions.push(transaction);
        Storage.saveTransactions(this.transactions);
        
        // Limpa o formulário
        this.formEl.reset();
        document.getElementById('category').value = 'Receita'; 
        
        this.updateUI();
    }

    removeTransaction(id) {
        this.transactions = this.transactions.filter(t => t.id !== id);
        Storage.saveTransactions(this.transactions);
        this.updateUI();
    }

    updateUI() {
        this.renderList();
        this.updateSummary();
        this.renderChart();
    }

    renderList() {
        this.listEl.innerHTML = '';
        
        // Mostra as transações mais recentes primeiro
        [...this.transactions].reverse().forEach(transaction => {
            const isExpense = transaction.amount < 0;
            const li = document.createElement('li');
            
            li.className = isExpense ? 'minus' : 'plus';
            
            li.innerHTML = `
                <div class="transaction-info">
                    <span class="transaction-desc">${transaction.text}</span>
                    <span class="transaction-category">${transaction.category || 'Outros'}</span>
                </div>
                <span class="transaction-amount">${formatCurrency(transaction.amount)}</span>
                <button class="delete-btn">
                    <i class="ph ph-trash"></i>
                </button>
            `;

            // Adiciona o evento de apagar diretamente ao botão
            li.querySelector('.delete-btn').addEventListener('click', () => {
                this.removeTransaction(transaction.id);
            });

            this.listEl.appendChild(li);
        });
    }

    updateSummary() {
        const amounts = this.transactions.map(t => t.amount);
        
        const total = amounts.reduce((acc, item) => acc + item, 0);
        const income = amounts.filter(item => item > 0).reduce((acc, item) => acc + item, 0);
        const expense = amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0);

        this.balanceEl.innerText = formatCurrency(total);
        this.incomeEl.innerText = formatCurrency(income);
        this.expenseEl.innerText = formatCurrency(Math.abs(expense));
    }

    renderChart() {
        if (this.chartInstance) {
            this.chartInstance.destroy();
            this.chartInstance = null;
        }

        const expenses = this.transactions.filter(t => t.amount < 0);
        
        if (expenses.length === 0) return;

        const expensesByCategory = expenses.reduce((acc, t) => {
            const cat = t.category && t.category !== 'Receita' ? t.category : 'Outros';
            acc[cat] = (acc[cat] || 0) + Math.abs(t.amount);
            return acc;
        }, {});

        this.chartInstance = new Chart(this.ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(expensesByCategory),
                datasets: [{
                    data: Object.values(expensesByCategory),
                    backgroundColor: ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#64748b'],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: { legend: { position: 'right' } }
            }
        });
    }

    exportCSV() {
        if (this.transactions.length === 0) return alert("Nenhum dado para exportar.");

        const headers = ["ID", "Descricao", "Valor", "Categoria"];
        const rows = this.transactions.map(t => [
            t.id, 
            `"${t.text}"`, 
            t.amount, 
            t.category || "Outros"
        ]);

        const csvContent = [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "FinDash_Relatorio.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// Inicia a aplicação
const app = new FinanceApp();