# EventUni — Sistema de Eventos Acadêmicos

## Descrição

O EventUni é uma aplicação Web desenvolvida para facilitar o gerenciamento de eventos acadêmicos e as inscrições de participantes. O sistema permite cadastrar, consultar, editar e excluir eventos, além de gerenciar inscrições e controlar a disponibilidade de vagas.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Node.js
- Express
- SQLite (better-sqlite3)
- Dotenv
- Git e GitHub

## Como instalar e executar

É necessário ter o Node.js 22 ou superior instalado.

No terminal, dentro da pasta do projeto, execute:

```
npm install
npm start
```

Acesse no navegador:

http://localhost:3000

O banco de dados é criado automaticamente durante a inicialização do sistema.

## Rotas da API REST

| Método | Rota | Função |
|---|---|---|
| GET | /api/eventos | Listar eventos |
| GET | /api/eventos/:id | Consultar evento |
| POST | /api/eventos | Cadastrar evento |
| PUT | /api/eventos/:id | Atualizar evento |
| DELETE | /api/eventos/:id | Excluir evento |
| GET | /api/eventos/:id/inscricoes | Listar inscritos |
| POST | /api/eventos/:id/inscricoes | Cadastrar participante |
| DELETE | /api/inscricoes/:id | Cancelar inscrição |
| GET | /api/saude | Verificar funcionamento da API |

## Decisões

Escolhi o SQLite pela facilidade de instalação e gerenciamento dos dados.

Utilizei a arquitetura MVC para organizar o código e separar as responsabilidades do sistema.

Optei pelo JavaScript puro para realizar a comunicação entre a interface e a API REST.

Escolhi uma identidade visual em tons de rosa para proporcionar uma interface agradável, personalizada e de fácil utilização.