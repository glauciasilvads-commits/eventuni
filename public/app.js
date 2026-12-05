const $ = id => document.getElementById(id);

let eventoSelecionado = null;

function mensagem(texto, erro = false) {
    $('mensagem').textContent = texto;
    $('mensagem').className = erro ? 'erro' : '';
}

async function api(rota, metodo = 'GET', dados) {
    const resposta = await fetch('/api' + rota, {
        method: metodo,
        headers: {
            'Content-Type': 'application/json'
        },
        body: dados ? JSON.stringify(dados) : undefined
    });

    if (resposta.status === 204) return null;

    const resultado = await resposta.json();

    if (!resposta.ok) {
        throw new Error(resultado.mensagem);
    }

    return resultado;
}

async function carregarEventos() {
    try {
        const eventos = await api('/eventos');
        const lista = $('listaEventos');

        lista.replaceChildren();

        if (!eventos.length) {
            lista.textContent = 'Nenhum evento cadastrado.';
        }

        for (const evento of eventos) {
            const card = document.createElement('article');
            card.className = 'card';

            if (evento.vagasRestantes === 0) {
                card.classList.add('lotado');
            }

            const titulo = document.createElement('h3');
            titulo.textContent = evento.titulo;

            const descricao = document.createElement('p');
            descricao.textContent = evento.descricao;

            const data = document.createElement('p');
            data.textContent = 'Data: ' +
                evento.data.split('-').reverse().join('/');

            const local = document.createElement('p');
            local.textContent = 'Local: ' + evento.local;

            const vagas = document.createElement('p');
            vagas.textContent =
                `${evento.vagasRestantes} de ${evento.vagas} vagas disponíveis`;

            card.append(titulo, descricao, data, local, vagas);const editar = document.createElement('button');
editar.textContent = 'Editar';
editar.onclick = () => editarEvento(evento);

const excluir = document.createElement('button');
excluir.textContent = 'Excluir';
excluir.className = 'excluir';
excluir.onclick = () => excluirEvento(evento.id);

const inscrever = document.createElement('button');
inscrever.textContent = 'Inscrever';
inscrever.disabled = evento.vagasRestantes <= 0;
inscrever.onclick = () => abrirInscricoes(evento);

const inscritos = document.createElement('button');
inscritos.textContent = 'Ver inscritos';
inscritos.onclick = () => abrirInscricoes(evento);

card.append(editar, excluir, inscrever, inscritos);
            lista.appendChild(card);
        }
    } catch (erro) {
        mensagem(erro.message, true);
    }
}

carregarEventos();$('formEvento').addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = $('eventoId').value;

    const evento = {
        titulo: $('titulo').value.trim(),
        descricao: $('descricao').value.trim(),
        data: $('data').value,
        local: $('local').value.trim(),
        vagas: Number($('vagas').value)
    };

    try {
        await api(
            id ? '/eventos/' + id : '/eventos',
            id ? 'PUT' : 'POST',
            evento
        );

        $('formEvento').reset();
        $('eventoId').value = '';

        mensagem('Evento salvo com sucesso!');

        await carregarEventos();

    } catch (erro) {
        mensagem(erro.message, true);
    }
});function editarEvento(evento) {
    $('eventoId').value = evento.id;
    $('titulo').value = evento.titulo;
    $('descricao').value = evento.descricao;
    $('data').value = evento.data;
    $('local').value = evento.local;
    $('vagas').value = evento.vagas;

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function excluirEvento(id) {
    if (!confirm('Deseja realmente excluir este evento?')) {
        return;
    }

    try {
        await api('/eventos/' + id, 'DELETE');

        $('areaInscricao').hidden = true;
        eventoSelecionado = null;

        mensagem('Evento excluído com sucesso!');
        await carregarEventos();
    } catch (erro) {
        mensagem(erro.message, true);
    }
}

async function abrirInscricoes(evento) {
    eventoSelecionado = evento.id;

    $('areaInscricao').hidden = false;
    $('tituloInscricao').textContent =
        'Inscrições - ' + evento.titulo;

    $('formInscricao').reset();

    await carregarInscritos();

    $('areaInscricao').scrollIntoView({
        behavior: 'smooth'
    });
}

async function carregarInscritos() {
    try {
        const inscritos = await api(
            '/eventos/' + eventoSelecionado + '/inscricoes'
        );

        const lista = $('listaInscritos');
        lista.replaceChildren();

        if (!inscritos.length) {
            lista.textContent = 'Nenhum participante inscrito.';
        }

        for (const inscrito of inscritos) {
            const item = document.createElement('p');
            item.textContent =
                inscrito.nome + ' - ' + inscrito.email;

            const cancelar = document.createElement('button');
            cancelar.textContent = 'Cancelar inscrição';
            cancelar.className = 'excluir';
            cancelar.onclick = () => cancelarInscricao(inscrito.id);

            item.appendChild(cancelar);
            lista.appendChild(item);
        }
    } catch (erro) {
        mensagem(erro.message, true);
    }
}$('formInscricao').addEventListener('submit', async (e) => {
    e.preventDefault();

    if (eventoSelecionado === null) return;

    const participante = {
        nome: $('nome').value.trim(),
        email: $('email').value.trim()
    };

    try {
        await api(
            '/eventos/' + eventoSelecionado + '/inscricoes',
            'POST',
            participante
        );

        $('formInscricao').reset();

        mensagem('Inscrição realizada com sucesso!');

        await carregarInscritos();
        await carregarEventos();

    } catch (erro) {
        mensagem(erro.message, true);
        $('mensagem').scrollIntoView();
    }
});

async function cancelarInscricao(id) {
    if (!confirm('Deseja cancelar esta inscrição?')) {
        return;
    }

    try {
        await api('/inscricoes/' + id, 'DELETE');

        mensagem('Inscrição cancelada com sucesso!');

        await carregarInscritos();
        await carregarEventos();

    } catch (erro) {
        mensagem(erro.message, true);
    }
}$('formEvento').addEventListener('reset', () => {
    $('eventoId').value = '';
});