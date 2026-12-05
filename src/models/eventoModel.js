const db = require('./database');

function listar() {
    return db.prepare(`
        SELECT e.*,
        e.vagas - (
            SELECT COUNT(*) FROM inscricoes
            WHERE evento_id = e.id
        ) AS vagasRestantes
        FROM eventos e
        ORDER BY e.data
    `).all();
}

function buscarPorId(id) {
    return db.prepare(
        'SELECT * FROM eventos WHERE id = ?'
    ).get(id);
}

function criar(evento) {
    const resultado = db.prepare(`
        INSERT INTO eventos
        (titulo, descricao, data, local, vagas)
        VALUES (?, ?, ?, ?, ?)
    `).run(
        evento.titulo,
        evento.descricao,
        evento.data,
        evento.local,
        evento.vagas
    );

    return buscarPorId(resultado.lastInsertRowid);
}

function atualizar(id, evento) {
    db.prepare(`
        UPDATE eventos
        SET titulo = ?, descricao = ?,
            data = ?, local = ?, vagas = ?
        WHERE id = ?
    `).run(
        evento.titulo,
        evento.descricao,
        evento.data,
        evento.local,
        evento.vagas,
        id
    );

    return buscarPorId(id);
}

function excluir(id) {
    return db.prepare(
        'DELETE FROM eventos WHERE id = ?'
    ).run(id);
}

module.exports = {
    listar,
    buscarPorId,
    criar,
    atualizar,
    excluir
};



