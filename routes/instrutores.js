const express = require('express');
const router = express.Router();
const { Instrutor } = require('../models');

router.get('/', async (req, res) => {
  const instrutores = await Instrutor.findAll();
  res.json(instrutores);
});

router.get('/:id', async (req, res) => {
  const instrutor = await Instrutor.findByPk(req.params.id, { include: ['treinos'] });
  if (!instrutor) return res.status(404).json({ error: 'Instrutor não encontrado' });
  res.json(instrutor);
});

router.post('/', async (req, res) => {
  try {
    const instrutor = await Instrutor.create(req.body);
    res.status(201).json(instrutor);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  const instrutor = await Instrutor.findByPk(req.params.id);
  if (!instrutor) return res.status(404).json({ error: 'Instrutor não encontrado' });
  await instrutor.update(req.body);
  res.json(instrutor);
});

router.delete('/:id', async (req, res) => {
  const instrutor = await Instrutor.findByPk(req.params.id);
  if (!instrutor) return res.status(404).json({ error: 'Instrutor não encontrado' });
  await instrutor.destroy();
  res.json({ message: 'Instrutor excluído com sucesso' });
});

module.exports = router;
