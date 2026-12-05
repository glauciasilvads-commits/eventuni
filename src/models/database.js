const Database = require('better-sqlite3');
const { DB_PATH } = require('../config');

const db = new Database(DB_PATH);

db.pragma('foreign_keys = ON');

db.exec(`
    CREATE TABLE IF NOT EXISTS eventos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        descricao TEXT NOT NULL,
        data TEXT NOT NULL,
        local TEXT NOT NULL,
        vagas INTEGER NOT NULL CHECK(vagas > 0)
    );

    CREATE TABLE IF NOT EXISTS inscricoes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        evento_id INTEGER NOT NULL,
        nome TEXT NOT NULL,
        email TEXT NOT NULL,
        criadaEm TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (evento_id)
            REFERENCES eventos(id) ON DELETE CASCADE,
        UNIQUE(evento_id, email)
    );
`);

module.exports = db;