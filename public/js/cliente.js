const API_URL = 'http://localhost:3000/api/clientes';

const formCliente = document.getElementById('form-cliente');
const clienteId = document.getElementById('cliente-id');
const nome = document.getElementById('nome');
const email = document.getElementById('email');
const telefone = document.getElementById('telefone');
const cpf = document.getElementById('cpf');
const observacoes = document.getElementById('observacoes');
const listaCliente = document.getElementById('tabela-clientes');
const mensagem = document.getElementById('mensagem');
const btnSalvar = document.getElementById('btn-salvar');
const btnCancelar = document.getElementById('btn-cancelar');
const btnAtualizar = document.getElementById('btn-atualizar');

function mostrarMensagem(texto, tipo = 'sucesso') {
    if (!mensagem) return;
    mensagem.textContent = texto;
    mensagem.className = tipo;
}

function limparFormulario() {
    formCliente.reset();
    if (clienteId) clienteId.value = '';
    if (btnSalvar) btnSalvar.textContent = 'Salvar Cliente';
}

async function listarClientes() {
    try {
        const resposta = await fetch(API_URL);
        if (!resposta.ok) throw new Error('Não foi possível consultar os clientes');

        const clientes = await resposta.json();
        listaCliente.innerHTML = '';

        if (clientes.length === 0) {
            const linha = document.createElement('tr');
            const coluna = document.createElement('td');
            coluna.colSpan = 5;
            coluna.textContent = 'Nenhum cliente cadastrado';
            linha.appendChild(coluna);
            listaCliente.appendChild(linha);
            return;
        }

        clientes.forEach((cliente) => {
            const linha = document.createElement('tr');

            [cliente.nome, cliente.email, cliente.telefone || '-', cliente.cpf || '-']
                .forEach((valor) => {
                    const coluna = document.createElement('td');
                    coluna.textContent = valor;
                    linha.appendChild(coluna);
                });

            const colunaAcoes = document.createElement('td');
            const grupoBotoes = document.createElement('div');
            grupoBotoes.className = 'acoes';

            const botaoEditar = document.createElement('button');
            botaoEditar.textContent = 'Editar';
            botaoEditar.type = 'button';
            botaoEditar.addEventListener('click', () => prepararEdicao(cliente));

            const botaoExcluir = document.createElement('button');
            botaoExcluir.textContent = 'Excluir';
            botaoExcluir.type = 'button';
            botaoExcluir.className = 'excluir';
            botaoExcluir.addEventListener('click', () => excluirCliente(cliente.id));

            grupoBotoes.append(botaoEditar, botaoExcluir);
            colunaAcoes.appendChild(grupoBotoes);
            linha.appendChild(colunaAcoes);

            listaCliente.appendChild(linha);
        });
    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
}

async function excluirCliente(id) {
    if (!window.confirm('Deseja realmente excluir esse cliente?')) return;

    try {
        const resposta = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        const resultado = await resposta.json();
        if (!resposta.ok) throw new Error(resultado.mensagem || 'Erro ao excluir cliente');

        mostrarMensagem(resultado.mensagem);
        listarClientes();
    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
}

formCliente.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const dadosCliente = {
        nome: nome.value.trim(),
        email: email.value.trim(),
        telefone: telefone ? telefone.value.trim() : '',
        cpf: cpf ? cpf.value.trim() : '',
        observacoes: observacoes ? observacoes.value.trim() : ''
    };

    const estaEditando = clienteId && clienteId.value !== '';
    const url = estaEditando ? `${API_URL}/${clienteId.value}` : API_URL;
    const metodo = estaEditando ? 'PUT' : 'POST';

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosCliente)
        });

        const resultado = await resposta.json();
        if (!resposta.ok) throw new Error(resultado.mensagem || 'Erro ao salvar cliente');

        mostrarMensagem(resultado.mensagem);
        limparFormulario();
        listarClientes();
    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
});

function prepararEdicao(cliente) {
    if (clienteId) clienteId.value = cliente.id;
    nome.value = cliente.nome;
    email.value = cliente.email;
    if (telefone) telefone.value = cliente.telefone || '';
    if (cpf) cpf.value = cliente.cpf || '';
    if (observacoes) observacoes.value = cliente.observacoes || '';
    if (btnSalvar) btnSalvar.textContent = 'Salvar Alterações';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

if (btnCancelar) btnCancelar.addEventListener('click', limparFormulario);
if (btnAtualizar) btnAtualizar.addEventListener('click', listarClientes);

listarClientes();
