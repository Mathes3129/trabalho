const { Aluno, Instrutor, Treino, TreinoExercicio, sequelize } = require('./models');

async function main() {
  await sequelize.sync();
  await TreinoExercicio.destroy({ where: {} });
  await Treino.destroy({ where: {} });
  await Aluno.destroy({ where: {} });
  await Instrutor.destroy({ where: {} });

  const alunos = await Aluno.bulkCreate([
    { nome: 'Carlos Silva', email: 'carlos@teste.com', telefone: '11999990000', dataNascimento: '1995-08-10' },
    { nome: 'Ana Pereira', email: 'ana@teste.com', telefone: '11988881111', dataNascimento: '2002-12-05' },
    { nome: 'Gabriel Santos', email: 'gabriel@teste.com', telefone: '11977772222', dataNascimento: '1998-03-20' }
  ]);

  const instrutor = await Instrutor.create({ nome: 'Mariana Lima', email: 'mariana@teste.com', especialidade: 'Musculação' });
  const instrutor2 = await Instrutor.create({ nome: 'Ricardo Alves', email: 'ricardo@teste.com', especialidade: 'Funcional' });

  const treino1 = await Treino.create({
    titulo: 'Treino de Força',
    descricao: 'Aquecimento e exercícios de força para membros superiores e inferiores.',
    data: '2026-05-15',
    alunoId: alunos[0].id,
    instrutorId: instrutor.id
  });

  const treino2 = await Treino.create({
    titulo: 'Treino Funcional',
    descricao: 'Circuito funcional para resistência e condicionamento.',
    data: '2026-05-16',
    alunoId: alunos[1].id,
    instrutorId: instrutor2.id
  });

  await TreinoExercicio.bulkCreate([
    { nomeExercicio: 'Supino reto', series: 4, repeticoes: 10, treinoId: treino1.id },
    { nomeExercicio: 'Agachamento', series: 4, repeticoes: 12, treinoId: treino1.id },
    { nomeExercicio: 'Burpee', series: 3, repeticoes: 15, treinoId: treino2.id },
    { nomeExercicio: 'Prancha', series: 3, repeticoes: 60, treinoId: treino2.id }
  ]);

  console.log('Seed inicial executada com sucesso.');
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
