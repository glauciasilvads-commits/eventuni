const express = require('express');
const path = require('path');
const config = require('./config');
const api = require('./routes/api');

const app = express();

app.use(express.json());
app.use('/api', api);

app.use(express.static(
    path.join(__dirname, '../public')
));

app.use('/api', (req, res) => {
    res.status(404).json({
        mensagem: 'Rota não encontrada'
    });
});

app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({
            mensagem: 'JSON inválido'
        });
    }

    console.error(err);

    res.status(500).json({
        mensagem: 'Erro interno do servidor'
    });
});

app.listen(config.PORT, () => {
    console.log(
        `EventUni rodando em http://localhost:${config.PORT}`
    );
});