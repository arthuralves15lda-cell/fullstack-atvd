const ClienteModel = require('../models/clienteModel');

const ClienteController = {
    async listar(req, res) {
        try {
            const clientes = await ClienteModel.listarTodos();
            return res.status(200).json(clientes);
        } catch (erro) {
            console.error('Erro ao listar clientes:', erro);
            return res.status(500).json({ mensagem: 'Erro ao consultar clientes' });
        }
    },

    async buscarPorId(req, res) {
        try {
            const id = Number(req.params.id);
            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({ mensagem: 'ID inválido' });
            }

            const cliente = await ClienteModel.buscarPorID(id);
            if (!cliente) {
                return res.status(404).json({ mensagem: 'Cliente não encontrado' });
            }

            return res.status(200).json(cliente);
        } catch (erro) {
            console.error('Erro ao buscar cliente:', erro);
            return res.status(500).json({ mensagem: 'Erro ao consultar cliente' });
        }
    },

    async criar(req, res) {
        try {
            const { nome, email, telefone, cpf, observacoes } = req.body;

            if (!nome || !String(nome).trim() || !email || !String(email).trim()) {
                return res.status(400).json({ mensagem: 'Nome e e-mail são obrigatórios' });
            }

            const id = await ClienteModel.criar({
                nome: String(nome).trim(),
                email: String(email).trim(),
                telefone: telefone ? String(telefone).trim() : null,
                cpf: cpf ? String(cpf).trim() : null,
                observacoes: observacoes ? String(observacoes).trim() : null
            });

            return res.status(201).json({ mensagem: 'Cliente cadastrado com sucesso!', id });
        } catch (erro) {
            console.error('Erro ao cadastrar cliente:', erro);
            return res.status(500).json({ mensagem: 'Erro ao cadastrar cliente.' });
        }
    },

    async atualizar(req, res) {
        try {
            const id = Number(req.params.id);
            const { nome, email, telefone, cpf, observacoes } = req.body;

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({ mensagem: 'ID inválido' });
            }

            if (!nome || !String(nome).trim() || !email || !String(email).trim()) {
                return res.status(400).json({ mensagem: 'Nome e e-mail são obrigatórios' });
            }

            const clienteExiste = await ClienteModel.buscarPorID(id);
            if (!clienteExiste) {
                return res.status(404).json({ mensagem: 'Cliente não encontrado' });
            }

            await ClienteModel.atualizar(id, {
                nome: String(nome).trim(),
                email: String(email).trim(),
                telefone: telefone ? String(telefone).trim() : null,
                cpf: cpf ? String(cpf).trim() : null,
                observacoes: observacoes ? String(observacoes).trim() : null
            });

            return res.status(200).json({ mensagem: 'Cliente atualizado com sucesso!' });
        } catch (erro) {
            console.error('Erro ao atualizar cliente:', erro);
            return res.status(500).json({ mensagem: 'Erro ao atualizar cliente.' });
        }
    },

    async excluir(req, res) {
        try {
            const id = Number(req.params.id);
            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({ mensagem: 'ID inválido' });
            }

            const quantidadeExcluida = await ClienteModel.excluir(id);
            if (quantidadeExcluida === 0) {
                return res.status(404).json({ mensagem: 'Cliente não encontrado' });
            }

            return res.status(200).json({ mensagem: 'Cliente excluído com sucesso!' });
        } catch (erro) {
            console.error('Erro ao excluir cliente:', erro);
            return res.status(500).json({ mensagem: 'Erro ao excluir cliente.' });
        }
    }
};

module.exports = ClienteController;
