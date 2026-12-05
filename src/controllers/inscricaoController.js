const Evento = require('../models/eventoModel');
const Inscricao = require('../models/inscricaoModel');

function listar(req, res) {
    const id = req.params.id;

    if (!Evento.buscarPorId(id)) {
        return res.status(404).json({
            mensagem: 'Evento não encontrado'
        });
    }

    res.status(200).json(
        Inscricao.listarPorEvento(id)
    );
}

function criar(req, res) {
    const id = req.params.id;
    const evento = Evento.buscarPorId(id);

    if (!evento) {
        return res.status(404).json({
            mensagem: 'Evento não encontrado'
        });
    }

    const { nome, email } = req.body || {};

    if (typeof nome !== 'string' || !nome.trim()) {
        return res.status(400).json({
            mensagem: 'Nome obrigatório'
        });
    }

    if (typeof email !== 'string' ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return res.status(400).json({
            mensagem: 'E-mail inválido'
        });
    }

    const emailNormalizado = email.trim().toLowerCase();

    if (Inscricao.buscarPorEmail(id, emailNormalizado)) {
        return res.status(409).json({
            mensagem: 'Participante já inscrito'
        });
    }

    if (Inscricao.contar(id) >= evento.vagas) {
        return res.status(409).json({
            mensagem: 'Evento lotado'
        });
    }

    const inscricao = Inscricao.criar(
        id, nome.trim(), emailNormalizado
    );

    res.status(201).json(inscricao);
}

function excluir(req, res) {
    const id = req.params.id;

    if (!Inscricao.buscarPorId(id)) {
        return res.status(404).json({
            mensagem: 'Inscrição não encontrada'
        });
    }

    Inscricao.excluir(id);
    res.status(204).end();
}

module.exports = { listar, criar, excluir };