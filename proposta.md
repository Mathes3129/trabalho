# Proposta do Projeto: Sistema de Controle de Treinos de Academia

## Descrição da proposta

Este projeto implementa uma API para controle de treinos de uma academia. O sistema permite registrar alunos, instrutores, treinos e os exercícios de cada treino. A proposta contempla o uso de models relacionadas, um banco de dados SQLite, migrations para criação das tabelas e rotas REST para cadastrar, listar, atualizar e excluir informações.

O tema escolhido é um sistema de academia com foco no controle de treinos, incluindo transações para garantir que operações importantes sejam feitas de forma segura e consistente.

## Models / Tabelas do sistema

1. **Alunos**
   - id
   - nome
   - email
   - telefone
   - dataNascimento
   - createdAt
   - updatedAt

2. **Instrutores**
   - id
   - nome
   - email
   - especialidade
   - createdAt
   - updatedAt

3. **Treinos**
   - id
   - titulo
   - descricao
   - data
   - alunoId
   - instrutorId
   - createdAt
   - updatedAt

4. **TreinoExercicios**
   - id
   - nomeExercicio
   - series
   - repeticoes
   - treinoId
   - createdAt
   - updatedAt

## Relacionamentos (E-R)

- Um **Aluno** pode ter vários **Treinos**. (1:N)
- Um **Instrutor** pode ser responsável por vários **Treinos**. (1:N)
- Um **Treino** pode ter vários **TreinoExercicios**. (1:N)

Portanto, o diagrama de Entidade-Relacionamento do sistema é:

- `Aluno` 1:N `Treino`
- `Instrutor` 1:N `Treino`
- `Treino` 1:N `TreinoExercicio`

## Indicação da transação

Neste projeto, a transação é usada nas operações de inclusão e exclusão de treinos e seus exercícios:

- **Inclusão de treino**: o endpoint `POST /treinos` cria um registro na tabela `Treinos` e vários registros na tabela `TreinoExercicios` dentro de uma transação. Se qualquer parte falhar, toda a operação é revertida, evitando dados incompletos.
- **Exclusão de treino**: o endpoint `DELETE /treinos/:id` apaga o treino e seus exercícios relacionados em uma transação. Isso garante que o treino e todos os exercícios vinculados sejam removidos juntos, preservando a integridade do banco.

Essa transação garante que o sistema não fique com treinos sem exercícios ou com exercícios órfãos.

## Justificativa

O projeto atende aos requisitos do trabalho ao:

- definir um schema com models e migrations;
- implementar CRUD em tabelas básicas (`alunos`, `instrutores`);
- implementar inclusão/listagem/exclusão em tabela transacional (`treinos`);
- implementar rota de envio de e-mail com histórico de ações (`POST /email/enviar`);
- registrar e mostrar o uso de transação em operações críticas.

## Observações adicionais

Para testar o projeto, basta iniciar o servidor com `npm start` e usar ferramentas como o Bruno para acessar as rotas:

- `GET /alunos`
- `GET /instrutores`
- `POST /alunos`
- `POST /instrutores`
- `POST /treinos`
- `DELETE /treinos/:id`
- `POST /email/enviar`

O projeto foi desenvolvido com Node.js, Express, Sequelize e SQLite.
