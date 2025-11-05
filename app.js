// Sistema de Cadastro de Móveis - JavaScript

const API_URL = 'api/moveis.php';
let currentDeleteId = null;
let moveisData = [];
let categoriaChart = null;

// Funções de Navegação
function showList() {
    hideAllSections();
    document.getElementById('listSection').style.display = 'block';
    loadMoveis();
    updateActiveNav('list');
}

function showForm(id = null) {
    hideAllSections();
    document.getElementById('formSection').style.display = 'block';
    
    if (id) {
        document.getElementById('formTitle').innerHTML = '<i class="bi bi-pencil-square"></i> Editar Móvel';
        loadMovelForEdit(id);
    } else {
        document.getElementById('formTitle').innerHTML = '<i class="bi bi-plus-circle"></i> Cadastrar Novo Móvel';
        resetForm();
    }
    updateActiveNav('form');
}

function showReport() {
    hideAllSections();
    document.getElementById('reportSection').style.display = 'block';
    loadReportData();
    updateActiveNav('report');
}

function hideAllSections() {
    document.querySelectorAll('.section').forEach(section => {
        section.style.display = 'none';
    });
}

function updateActiveNav(active) {
    document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    const links = {
        'list': document.querySelector('.navbar-nav .nav-link[onclick="showList()"]'),
        'form': document.querySelector('.navbar-nav .nav-link[onclick="showForm()"]'),
        'report': document.querySelector('.navbar-nav .nav-link[onclick="showReport()"]')
    };
    
    if (links[active]) {
        links[active].classList.add('active');
    }
}

// Funções CRUD
async function loadMoveis() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        
        if (response.ok && data.records) {
            moveisData = data.records;
            renderMoveisTable(data.records);
        } else {
            showAlert('Nenhum móvel encontrado.', 'warning');
            renderMoveisTable([]);
        }
    } catch (error) {
        console.error('Erro ao carregar móveis:', error);
        showAlert('Erro ao carregar lista de móveis.', 'danger');
    }
}

function renderMoveisTable(moveis) {
    const tbody = document.getElementById('moveisTableBody');
    tbody.innerHTML = '';
    
    if (moveis.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center">Nenhum móvel cadastrado.</td></tr>';
        return;
    }
    
    moveis.forEach(movel => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${movel.id}</td>
            <td>${movel.nome}</td>
            <td><span class="badge bg-primary">${movel.categoria}</span></td>
            <td>R$ ${parseFloat(movel.preco).toFixed(2).replace('.', ',')}</td>
            <td>
                <span class="badge ${movel.estoque < 5 ? 'bg-danger' : movel.estoque < 10 ? 'bg-warning' : 'bg-success'}">
                    ${movel.estoque}
                </span>
            </td>
            <td>${movel.fornecedor || '-'}</td>
            <td>${formatDate(movel.data_cadastro)}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="showForm(${movel.id})" title="Editar">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="confirmDeleteModal(${movel.id}, '${movel.nome}')" title="Excluir">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

async function loadMovelForEdit(id) {
    try {
        const response = await fetch(`${API_URL}?id=${id}`);
        const data = await response.json();
        
        if (response.ok) {
            document.getElementById('movelId').value = data.id;
            document.getElementById('nome').value = data.nome;
            document.getElementById('descricao').value = data.descricao || '';
            document.getElementById('preco').value = data.preco;
            document.getElementById('categoria').value = data.categoria;
            document.getElementById('estoque').value = data.estoque;
            document.getElementById('fornecedor').value = data.fornecedor || '';
        } else {
            showAlert('Móvel não encontrado.', 'warning');
        }
    } catch (error) {
        console.error('Erro ao carregar móvel:', error);
        showAlert('Erro ao carregar dados do móvel.', 'danger');
    }
}

async function saveMovel(event) {
    event.preventDefault();
    
    const id = document.getElementById('movelId').value;
    const method = id ? 'PUT' : 'POST';
    
    const movelData = {
        nome: document.getElementById('nome').value,
        descricao: document.getElementById('descricao').value,
        preco: parseFloat(document.getElementById('preco').value),
        categoria: document.getElementById('categoria').value,
        estoque: parseInt(document.getElementById('estoque').value),
        fornecedor: document.getElementById('fornecedor').value
    };
    
    if (id) {
        movelData.id = parseInt(id);
    }
    
    try {
        const response = await fetch(API_URL, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(movelData)
        });
        
        const result = await response.json();
        
        if (response.ok) {
            showAlert(result.message, 'success');
            showList();
        } else {
            showAlert(result.message || 'Erro ao salvar móvel.', 'danger');
        }
    } catch (error) {
        console.error('Erro ao salvar móvel:', error);
        showAlert('Erro ao conectar com o servidor.', 'danger');
    }
}

function confirmDeleteModal(id, nome) {
    currentDeleteId = id;
    document.getElementById('deleteMovelName').textContent = nome;
    new bootstrap.Modal(document.getElementById('deleteModal')).show();
}

async function confirmDelete() {
    if (!currentDeleteId) return;
    
    try {
        const response = await fetch(API_URL, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ id: currentDeleteId })
        });
        
        const result = await response.json();
        
        if (response.ok) {
            showAlert(result.message, 'success');
            loadMoveis();
        } else {
            showAlert(result.message || 'Erro ao excluir móvel.', 'danger');
        }
    } catch (error) {
        console.error('Erro ao excluir móvel:', error);
        showAlert('Erro ao conectar com o servidor.', 'danger');
    }
    
    bootstrap.Modal.getInstance(document.getElementById('deleteModal')).hide();
    currentDeleteId = null;
}

// Funções de Relatório
async function loadReportData() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        
        if (response.ok && data.records) {
            generateReport(data.records);
        } else {
            generateReport([]);
        }
    } catch (error) {
        console.error('Erro ao carregar dados do relatório:', error);
        generateReport([]);
    }
}

function generateReport(moveis) {
    // Estatísticas gerais
    const totalMoveis = moveis.length;
    const valorTotal = moveis.reduce((sum, movel) => sum + (parseFloat(movel.preco) * parseInt(movel.estoque)), 0);
    const baixoEstoque = moveis.filter(movel => parseInt(movel.estoque) < 5).length;
    
    document.getElementById('totalMoveis').textContent = totalMoveis;
    document.getElementById('valorTotal').textContent = formatCurrency(valorTotal);
    document.getElementById('baixoEstoque').textContent = baixoEstoque;
    
    // Gráfico de categorias
    const categoriasData = {};
    moveis.forEach(movel => {
        if (categoriasData[movel.categoria]) {
            categoriasData[movel.categoria]++;
        } else {
            categoriasData[movel.categoria] = 1;
        }
    });
    
    renderCategoriaChart(categoriasData);
}

function renderCategoriaChart(data) {
    const canvas = document.getElementById('categoriaChart');
    
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Destruir gráfico anterior se existir
    if (categoriaChart) {
        categoriaChart.destroy();
    }
    
    const labels = Object.keys(data);
    const values = Object.values(data);
    
    categoriaChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: values,
                backgroundColor: [
                    '#3498db',
                    '#e74c3c',
                    '#f39c12',
                    '#27ae60',
                    '#9b59b6',
                    '#1abc9c',
                    '#34495e',
                    '#e67e22'
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + ' móveis';
                        }
                    }
                }
            }
        }
    });
}

// Funções Utilitárias
function showAlert(message, type) {
    const alertContainer = document.getElementById('alertContainer');
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} alert-dismissible fade show`;
    alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    alertContainer.appendChild(alert);
    
    // Auto-dismiss after 5 seconds
    setTimeout(() => {
        if (alert.parentNode) {
            alert.parentNode.removeChild(alert);
        }
    }, 5000);
}

function resetForm() {
    document.getElementById('movelForm').reset();
    document.getElementById('movelId').value = '';
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}

function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Form submission
    document.getElementById('movelForm').addEventListener('submit', saveMovel);
    
    // Modal events
    document.getElementById('deleteModal').addEventListener('hidden.bs.modal', function() {
        currentDeleteId = null;
    });
    
    // Load initial data
    showList();
});

// Global functions for onclick events
window.showList = showList;
window.showForm = showForm;
window.showReport = showReport;
window.confirmDeleteModal = confirmDeleteModal;
window.confirmDelete = confirmDelete;