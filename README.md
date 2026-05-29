# API Academia - Controle de Treinos

Projeto de API para controle de treinos de academia com 4 models relacionadas:

- `Alunos` (clientes)
- `Instrutores`
- `Treinos` (transação principal)
- `TreinoExercicios` (exercícios de cada treino)

## Modelo E-R

- `Aluno` 1:N `Treino`
- `Instrutor` 1:N `Treino`
- `Treino` 1:N `TreinoExercicio`

## Rotas principais

- `GET /alunos`
- `GET /alunos/:id`
- `POST /alunos`
- `PUT /alunos/:id`
- `DELETE /alunos/:id`

- `GET /instrutores`
- `GET /instrutores/:id`
- `POST /instrutores`
- `PUT /instrutores/:id`
- `DELETE /instrutores/:id`

- `GET /treinos`
- `GET /treinos/:id`
- `POST /treinos` (cria treino e exercícios em transação)
- `DELETE /treinos/:id` (exclui treino e exercícios em transação)

- `POST /email/enviar` (envia email com lista de ações de aluno ou instrutor)

## Exemplos de requisição

### Criar um aluno
POST `/alunos`
```json
{
  "nome": "João Silva",
  "email": "joao@teste.com",
  "telefone": "11999990000",
  "dataNascimento": "1995-08-10"
}
```

### Criar um instrutor
POST `/instrutores`
```json
{
  "nome": "Mariana Lima",
  "email": "mariana@teste.com",
  "especialidade": "Musculação"
}
```

### Criar um treino com exercícios (transação)
POST `/treinos`
```json
{
  "titulo": "Treino de Força",
  "descricao": "Aquecimentos e exercícios de membros superiores e inferiores.",
  "data": "2026-05-15",
  "alunoId": 1,
  "instrutorId": 1,
  "exercicios": [
    { "nomeExercicio": "Supino reto", "series": 4, "repeticoes": 10 },
    { "nomeExercicio": "Agachamento", "series": 4, "repeticoes": 12 }
  ]
}
```

### Enviar email com o histórico de ações
POST `/email/enviar`
```json
{
  "tipo": "aluno",
  "id": 1,
  "email": "joao@teste.com"
}
```

## Transação utilizada

A inclusão de um treino com exercícios (`POST /treinos`) e a exclusão de um treino (`DELETE /treinos/:id`) são executadas dentro de uma transação Sequelize. Isso garante que a criação/exclusão do treino e dos seus exercícios seja atômica.

## Uso

1. Instale dependências:

```bash
npm install
```

2. Execute a migration para criar as tabelas:

```bash
npm run migrate
```

3. (Opcional) Rode o seed para dados iniciais:

```bash
node seed.js
```

4. Inicie a API:

```bash
npm start
```

Se a porta `3000` já estiver ocupada, use outra porta:

```bash
set PORT=3001 && npm start
```

No PowerShell:

```powershell
$env:PORT=3001; npm start
```

A API estará disponível em `http://localhost:3000` (ou na porta escolhida).

## Carregar exemplos de alunos e treinos

Para que apareça no Bruno, rode o seed e carregue dados de exemplo:

```bash
npm run seed
```

Depois abra o Bruno e faça uma requisição `GET` em:

- `http://localhost:3000/alunos`
- `http://localhost:3000/instrutores`
- `http://localhost:3000/treinos`

Essas rotas mostrarão os dados já criados pelo seed.

## Requisitos do trabalho entregues

O professor pediu que o projeto contenha:

1. Criação do banco de dados e definição do schema com as models do sistema.
2. Migration para gerar as tabelas do sistema.
3. Rotas e funções para CRUD nas tabelas básicas (`alunos` e `instrutores`).
4. Rotas e funções para incluir e listar os dados na model que executa transação (`treinos`).
5. Rota e função para excluir um registro na model que executa transação (`DELETE /treinos/:id`).
6. Rota para enviar um e-mail com a listagem das ações realizadas pelo aluno ou instrutor (`POST /email/enviar`).
7. Descrição da proposta com as models/tabelas do sistema e indicação da transação.

## Tema do sistema

Sistema de controle de treinos de academia, com as tabelas:

- `alunos`
- `instrutores`
- `treinos`
- `treino_exercicios`

A transação está no processo de criação de treino com exercícios e na exclusão de treino, garantindo consistência de dados.

> Use o Bruno para testar as rotas com os exemplos de URL acima e o corpo JSON fornecido nas seções anteriores.
