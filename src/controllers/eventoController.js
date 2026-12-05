const Evento = require('../models/eventoModel');
const Inscricao = require('../models/inscricaoModel');

function validar(evento) {
    if (!evento || typeof evento !== 'object') {
        return 'Dados inválidos';
    }

    if (typeof evento.titulo !== 'string' ||
        evento.titulo.trim().length < 3) {
        return 'O título deve ter pelo menos 3 caracteres';
    }

    if (!evento.descricao || !evento.data || !evento.local) {
        return 'Preencha todos os campos';
    }

    if (!Number.isInteger(evento.vagas) || evento.vagas <= 0) {
        return 'A quantidade de vagas deve ser um inteiro positivo';
    }

    return null;
}

function listar(req, res) {
    res.status(200).json(Evento.listar());
}

function detalhar(req, res) {
    const evento = Evento.buscarPorId(req.params.id);

    if (!evento) {
        return res.status(404).json({
            mensagem: 'Evento não encontrado'
        });
    }

    res.status(200).json(evento);
}

function criar(req, res) {
    const erro = validar(req.body);

    if (erro) {
        return res.status(400).json({
            mensagem: erro
        });
    }

    const evento = Evento.criar(req.body);
    res.status(201).json(evento);
}

function atualizar(req, res) {
    const id = req.params.id;

    if (!Evento.buscarPorId(id)) {
        return res.status(404).json({
            mensagem: 'Evento não encontrado'
        });
    }

    const erro = validar(req.body);

    if (erro) {
        return res.status(400).json({
            mensagem: erro
        });
    }

    if (req.body.vagas < Inscricao.contar(id)) {
        return res.status(409).json({
            mensagem: 'Vagas inferiores ao número de inscritos'
        });
    }

    res.status(200).json(
        Evento.atualizar(id, req.body)
    );
}

function excluir(req, res) {
    const id = req.params.id;

    if (!Evento.buscarPorId(id)) {
        return res.status(404).json({
            mensagem: 'Evento não encontrado'
        });
    }

    Evento.excluir(id);
    res.status(204).end();
}

module.exports = {
    listar,
    detalhar,
    criar,
    atualizar,
    excluir
};