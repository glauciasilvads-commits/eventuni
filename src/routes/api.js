const express = require('express');
const router = express.Router();

const Evento = require('../controllers/eventoController');
const Inscricao = require('../controllers/inscricaoController');

// Eventos
router.get('/eventos', Evento.listar);
router.get('/eventos/:id', Evento.detalhar);
router.post('/eventos', Evento.criar);
router.put('/eventos/:id', Evento.atualizar);
router.delete('/eventos/:id', Evento.excluir);

// Inscrições
router.get('/eventos/:id/inscricoes', Inscricao.listar);
router.post('/eventos/:id/inscricoes', Inscricao.criar);
router.delete('/inscricoes/:id', Inscricao.excluir);

// Verificação do servidor
router.get('/saude', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

module.exports = router;