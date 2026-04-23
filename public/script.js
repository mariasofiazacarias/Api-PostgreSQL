// ========================================
// VARIÁVEIS GLOBAIS
// ========================================

let clienteEmEdicao = null;

// ========================================
// FUNÇÕES AUXILIARES
// ========================================

// Mostra uma mensagem modal
function mostrarMensagem(mensagem, tipo = 'info') {
    const modal = document.getElementById('modalMessage');
    const modalText = document.getElementById('modalText');
    
    modalText.textContent = mensagem;
    modal.style.display = 'flex';
    
    // Define a cor baseado no tipo
    if (tipo === 'sucesso') {
        modal.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
    } else if (tipo === 'erro') {
        modal.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
    }
}

// Fecha o modal de mensagens
function fecharModal() {
    document.getElementById('modalMessage').style.display = 'none';
}

// Limpa o formulário
function limparFormulario() {
    document.getElementById('clientForm').reset();
    clienteEmEdicao = null;
    document.querySelector('.form-section h2').textContent = 'Adicionar ou Editar Cliente';
}

// Formata CPF para exibição
function formatarCPF(cpf) {
    if (!cpf) return '';
    // (\d{3}) - Grupo de captura que captura exatamente 3 dígitos
    // A regex divide o CPF em 4 grupos: 3 dígitos, 3 dígitos, 3 dígitos e 2 dígitos
    // O padrão $1.$2.$3-$4 reconstrói como: XXX.XXX.XXX-XX
    return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

// Formata telefone para exibição
function formatarTelefone(telefone) {
    if (!telefone) return '';
    return telefone.replace(/(\d{2})(\d{4,5})(\d{4})/, '($1) $2-$3');
}

// ========================================
// OPERAÇÕES COM A API
// ========================================

// Busca todos os clientes
async function carregarClientes() {
    const loadingMessage = document.getElementById('loadingMessage');
    const emptyMessage = document.getElementById('emptyMessage');
    const clientsList = document.getElementById('clientsList');
    
    loadingMessage.style.display = 'block';
    clientsList.innerHTML = '';
    
    try {
        const resposta = await fetch('/clientes');
        
        if (!resposta.ok) {
            throw new Error('Erro ao buscar clientes');
        }
        
        const clientes = await resposta.json();
        loadingMessage.style.display = 'none';
        
        if (clientes.length === 0) {
            emptyMessage.style.display = 'block';
            clientsList.innerHTML = '';
        } else {
            emptyMessage.style.display = 'none';
            exibirTabela(clientes);
        }
    } catch (erro) {
        loadingMessage.style.display = 'none';
        emptyMessage.style.display = 'block';
        console.error('Erro:', erro);
        mostrarMensagem('Erro ao carregegar os clientes. Tente novamente.', 'erro');
    }
}

// Cria um novo cliente
async function criarCliente(dados) {
    try {
        const resposta = await fetch('/clientes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        });
        
        if (!resposta.ok) {
            const erro = await resposta.json();
            throw new Error(erro.error || 'Erro ao criar cliente');
        }
        
        const novoCliente = await resposta.json();
        mostrarMensagem('Cliente cadastrado com sucesso!', 'sucesso');
        limparFormulario();
        carregarClientes();
        
    } catch (erro) {
        console.error('Erro:', erro);
        mostrarMensagem('Erro: ' + erro.message, 'erro');
    }
}

// Atualiza um cliente
async function atualizarCliente(id, dados) {
    try {
        const resposta = await fetch(`/clientes/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        });
        
        if (!resposta.ok) {
            const erro = await resposta.json();
            throw new Error(erro.error || 'Erro ao atualizar cliente');
        }
        
        const clienteAtualizado = await resposta.json();
        mostrarMensagem('Cliente atualizado com sucesso!', 'sucesso');
        limparFormulario();
        carregarClientes();
        
    } catch (erro) {
        console.error('Erro:', erro);
        mostrarMensagem('Erro: ' + erro.message, 'erro');
    }
}

// Deleta um cliente
async function deletarCliente(id) {
    if (!confirm('Tem certeza que deseja deletar este cliente?')) {
        return;
    }
    
    try {
        const resposta = await fetch(`/clientes/${id}`, {
            method: 'DELETE'
        });
        
        if (!resposta.ok) {
            const erro = await resposta.json();
            throw new Error(erro.error || 'Erro ao deletar cliente');
        }
        
        mostrarMensagem('Cliente removido com sucesso!', 'sucesso');
        carregarClientes();
        
    } catch (erro) {
        console.error('Erro:', erro);
        mostrarMensagem('Erro: ' + erro.message, 'erro');
    }
}

