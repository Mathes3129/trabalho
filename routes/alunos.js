const express = require('express');
const router = express.Router();
const { Aluno, Treino } = require('../models');

router.get('/', async (req, res) => {
  const alunos = await Aluno.findAll();
  res.json(alunos);
});

router.get('/:id', async (req, res) => {
  const aluno = await Aluno.findByPk(req.params.id, { include: ['treinos'] });
  if (!aluno) return res.status(404).json({ error: 'Aluno não encontrado' });
  res.json(aluno);
});

router.post('/', async (req, res) => {
  try {
    const aluno = await Aluno.create(req.body);
    res.status(201).json(aluno);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  const aluno = await Aluno.findByPk(req.params.id);
  if (!aluno) return res.status(404).json({ error: 'Aluno não encontrado' });
  await aluno.update(req.body);
  res.json(aluno);
});

router.delete('/:id', async (req, res) => {
  const aluno = await Aluno.findByPk(req.params.id);
  if (!aluno) return res.status(404).json({ error: 'Aluno não encontrado' });
  await aluno.destroy();
  res.json({ message: 'Aluno excluído com sucesso' });
});

module.exports = router;
