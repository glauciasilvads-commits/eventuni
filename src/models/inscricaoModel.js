const db = require('./database');

function listarPorEvento(eventoId) {
    return db.prepare(`
        SELECT id, evento_id AS eventoId,
               nome, email, criadaEm
        FROM inscricoes
        WHERE evento_id = ?
        ORDER BY criadaEm
    `).all(eventoId);
}

function buscarPorId(id) {
    return db.prepare(`
        SELECT id, evento_id AS eventoId,
               nome, email, criadaEm
        FROM inscricoes WHERE id = ?
    `).get(id);
}

function buscarPorEmail(eventoId, email) {
    return db.prepare(`
        SELECT * FROM inscricoes
        WHERE evento_id = ? AND email = ?
    `).get(eventoId, email);
}

function contar(eventoId) {
    return db.prepare(`
        SELECT COUNT(*) AS total
        FROM inscricoes WHERE evento_id = ?
    `).get(eventoId).total;
}

function criar(eventoId, nome, email) {
    const resultado = db.prepare(`
        INSERT INTO inscricoes
        (evento_id, nome, email)
        VALUES (?, ?, ?)
    `).run(eventoId, nome, email);

    return buscarPorId(resultado.lastInsertRowid);
}

function excluir(id) {
    return db.prepare(`
        DELETE FROM inscricoes WHERE id = ?
    `).run(id);
}

module.exports = {
    listarPorEvento,
    buscarPorId,
    buscarPorEmail,
    contar,
    criar,
    excluir
};