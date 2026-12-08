
const db = require('../config/database');

const ClienteModel = {
    async listarTodos() {
        const [linhas] = await db.query(
            'SELECT id, nome, email, telefone, cpf, observacoes, criado_em FROM clientes ORDER BY id DESC'
        );
        return linhas;
    },

    async buscarPorID(id) {
        const [linhas] = await db.query(
            'SELECT id, nome, email, telefone, cpf, observacoes, criado_em FROM clientes WHERE id = ?',
            [id]
        );
        return linhas[0];
    },

    async criar(cliente) {
        const { nome, email, telefone, cpf, observacoes } = cliente;
        const [resultado] = await db.query(
            'INSERT INTO clientes (nome, email, telefone, cpf, observacoes) VALUES (?, ?, ?, ?, ?)',
            [nome, email, telefone || null, cpf || null, observacoes || null]
        );
        return resultado.insertId;
    },

    async atualizar(id, cliente) {
        const { nome, email, telefone, cpf, observacoes } = cliente;
        const [resultado] = await db.query(
            'UPDATE clientes SET nome = ?, email = ?, telefone = ?, cpf = ?, observacoes = ? WHERE id = ?',
            [nome, email, telefone || null, cpf || null, observacoes || null, id]
        );
        return resultado.affectedRows;
    },

    async excluir(id) {
        const [resultado] = await db.query(
            'DELETE FROM clientes WHERE id = ?',
            [id]
        );
        return resultado.affectedRows;
    }
};

module.exports = ClienteModel;
