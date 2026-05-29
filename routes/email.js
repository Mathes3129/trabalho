const express = require('express');
const nodemailer = require('nodemailer');
const router = express.Router();
const { Aluno, Instrutor, Treino } = require('../models');

router.post('/enviar', async (req, res) => {
  const { tipo, id, email } = req.body;
  if (!tipo || !id) {
    return res.status(400).json({ error: 'tipo e id são obrigatórios' });
  }

  const origem = tipo === 'aluno' ? Aluno : Instrutor;
  const item = await origem.findByPk(id, { include: [{ model: Treino, as: 'treinos' }] });
  if (!item) {
    return res.status(404).json({ error: `${tipo} não encontrado` });
  }

  const destinatario = email || item.email || 'cliente@academia.com';
  const dadosAcoes = item.treinos.map((treino) => `- ${treino.titulo} (${treino.data})`).join('\n') || 'Nenhum treino cadastrado.';

  const messageHtml = `
    <h2>Registro de Ações de ${tipo === 'aluno' ? 'Aluno' : 'Instrutor'}</h2>
    <p>Nome: ${item.nome}</p>
    <p>Email: ${destinatario}</p>
    <h3>Treinos cadastrados</h3>
    <pre>${dadosAcoes}</pre>
  `;

  try {
    const testAccount = await nodemailer.createTestAccount();
    const transporter = nodemailer.createTransport({
      host: testAccount.smtp.host,
      port: testAccount.smtp.port,
      secure: testAccount.smtp.secure,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass
      }
    });

    const info = await transporter.sendMail({
      from: 'no-reply@academia.com',
      to: destinatario,
      subject: `Histórico de ações de ${item.nome}`,
      html: messageHtml
    });

    res.json({
      message: 'Email enviado com sucesso (Ethereal)',
      previewUrl: nodemailer.getTestMessageUrl(info),
      deliveredTo: destinatario
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
