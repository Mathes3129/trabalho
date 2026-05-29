const express = require('express');
const { sequelize } = require('./models');
const alunoRoutes = require('./routes/alunos');
const instrutorRoutes = require('./routes/instrutores');
const treinoRoutes = require('./routes/treinos');
const emailRoutes = require('./routes/email');

const app = express();
app.use(express.json());

app.use('/alunos', alunoRoutes);
app.use('/instrutores', instrutorRoutes);
app.use('/treinos', treinoRoutes);
app.use('/email', emailRoutes);

app.get('/', (req, res) => {
  res.send({ message: 'API Academia funcionando - Controle de Treinos' });
});

const PORT = process.env.PORT || 3000;

sequelize.authenticate()
  .then(() => sequelize.sync())
  .then(() => {
    const server = app.listen(PORT, () => {
      console.log(`Servidor rodando em http://localhost:${PORT}`);
    });

    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.error(`Porta ${PORT} já está em uso. Pare o processo que usa essa porta ou use outra porta.`);
      } else {
        console.error('Erro no servidor:', err);
      }
      process.exit(1);
    });
  })
  .catch((err) => {
    console.error('Erro ao inicializar o banco de dados:', err);
  });
