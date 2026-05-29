const express = require('express');
const router = express.Router();
const { sequelize, Treino, Aluno, Instrutor, TreinoExercicio } = require('../models');

router.get('/', async (req, res) => {
  const treinos = await Treino.findAll({
    include: [
      { model: Aluno, as: 'aluno' },
      { model: Instrutor, as: 'instrutor' },
      { model: TreinoExercicio, as: 'exercicios' }
    ]
  });
  res.json(treinos);
});

router.get('/:id', async (req, res) => {
  const treino = await Treino.findByPk(req.params.id, {
    include: [
      { model: Aluno, as: 'aluno' },
      { model: Instrutor, as: 'instrutor' },
      { model: TreinoExercicio, as: 'exercicios' }
    ]
  });
  if (!treino) return res.status(404).json({ error: 'Treino não encontrado' });
  res.json(treino);
});

router.post('/', async (req, res) => {
  const { titulo, descricao, data, alunoId, instrutorId, exercicios } = req.body;
  const transaction = await sequelize.transaction();

  try {
    const treino = await Treino.create({ titulo, descricao, data, alunoId, instrutorId }, { transaction });

    if (!Array.isArray(exercicios) || exercicios.length === 0) {
      throw new Error('O treino precisa incluir ao menos um exercício');
    }

    const exerciciosCriados = await Promise.all(exercicios.map((item) => {
      return TreinoExercicio.create({
        nomeExercicio: item.nomeExercicio,
        series: item.series || 3,
        repeticoes: item.repeticoes || 12,
        treinoId: treino.id
      }, { transaction });
    }));

    await transaction.commit();
    const treinoCompleto = await Treino.findByPk(treino.id, {
      include: [
        { model: Aluno, as: 'aluno' },
        { model: Instrutor, as: 'instrutor' },
        { model: TreinoExercicio, as: 'exercicios' }
      ]
    });

    res.status(201).json({ treino: treinoCompleto, exercicios: exerciciosCriados });
  } catch (error) {
    await transaction.rollback();
    res.status(400).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const treino = await Treino.findByPk(req.params.id, { transaction });
    if (!treino) {
      await transaction.rollback();
      return res.status(404).json({ error: 'Treino não encontrado' });
    }

    await TreinoExercicio.destroy({ where: { treinoId: treino.id }, transaction });
    await treino.destroy({ transaction });
    await transaction.commit();

    res.json({ message: 'Treino excluído com sucesso' });
  } catch (error) {
    await transaction.rollback();
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
