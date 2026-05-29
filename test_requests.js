(async () => {
  const base = 'http://localhost:3001';
  const opts = (body) => ({
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  const log = (label, v) => console.log('\n== ' + label + ' ==\n', v);
  const fetch = globalThis.fetch || (await import('node-fetch')).default;

  // Root
  const rRoot = await fetch(base + '/').then(r => r.text());
  log('root', rRoot);

  // --- Alunos CRUD ---
  const rAlunos = await fetch(base + '/alunos').then(r => r.json());
  log('GET /alunos', rAlunos);

  const novo = { nome: 'Teste API', email: 'teste.api@example.com', telefone: '11999990001', dataNascimento: '1990-01-01' };
  const rCreate = await fetch(base + '/alunos', opts(novo)).then(r => r.json());
  log('POST /alunos', rCreate);

  const idAluno = rCreate.id || null;
  if (idAluno) {
    const rGet = await fetch(base + '/alunos/' + idAluno).then(r => r.json());
    log('GET /alunos/:id', rGet);

    const upd = { nome: 'Teste API Updated' };
    const rUpd = await fetch(base + '/alunos/' + idAluno, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(upd) }).then(r => r.json());
    log('PUT /alunos/:id', rUpd);
  }

  // --- Instrutores CRUD ---
  const rInstrutores = await fetch(base + '/instrutores').then(r => r.json());
  log('GET /instrutores', rInstrutores);

  const novoInstr = { nome: 'Instrutor Teste', email: 'instrutor.teste@example.com', especialidade: 'Cardio' };
  const rCreateInstr = await fetch(base + '/instrutores', opts(novoInstr)).then(r => r.json());
  log('POST /instrutores', rCreateInstr);

  const idInstr = rCreateInstr.id || null;
  if (idInstr) {
    const rGetI = await fetch(base + '/instrutores/' + idInstr).then(r => r.json());
    log('GET /instrutores/:id', rGetI);

    const updI = { especialidade: 'Musculação' };
    const rUpdI = await fetch(base + '/instrutores/' + idInstr, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updI) }).then(r => r.json());
    log('PUT /instrutores/:id', rUpdI);
  }

  // --- Treinos (transação) ---
  // Use primeiro aluno e instrutor existentes
  const alunoParaTreino = idAluno || (rAlunos[0] && rAlunos[0].id) || null;
  const instrParaTreino = idInstr || (rInstrutores[0] && rInstrutores[0].id) || null;

  if (alunoParaTreino && instrParaTreino) {
    const novoTreino = {
      titulo: 'Treino Auto Teste',
      descricao: 'Descrição de teste',
      data: '2026-05-29',
      alunoId: alunoParaTreino,
      instrutorId: instrParaTreino,
      exercicios: [
        { nomeExercicio: 'Flexão', series: 3, repeticoes: 15 },
        { nomeExercicio: 'Puxada', series: 3, repeticoes: 12 }
      ]
    };

    const rCreateT = await fetch(base + '/treinos', opts(novoTreino)).then(r => r.json());
    log('POST /treinos (criar com exercicios)', rCreateT);

    // List treinos
    const rTreinos = await fetch(base + '/treinos').then(r => r.json());
    log('GET /treinos', rTreinos);

    // Delete treino criado (busca id dentro rCreateT)
    const treinoId = (rCreateT.treino && rCreateT.treino.id) || (rCreateT.id) || null;
    if (treinoId) {
      const rDelT = await fetch(base + '/treinos/' + treinoId, { method: 'DELETE' }).then(r => r.json());
      log('DELETE /treinos/:id', rDelT);
    }
  } else {
    console.log('Não há aluno ou instrutor disponível para criar treino');
  }

  // --- Email enviar ---
  // Teste para aluno
  const emailAlunoReq = { tipo: 'aluno', id: alunoParaTreino, email: 'teste.aluno@example.com' };
  const rEmailAluno = await fetch(base + '/email/enviar', opts(emailAlunoReq)).then(r => r.json());
  log('POST /email/enviar (aluno)', rEmailAluno);

  // Teste para instrutor
  const emailInstrReq = { tipo: 'instrutor', id: instrParaTreino, email: 'teste.instrutor@example.com' };
  const rEmailInstr = await fetch(base + '/email/enviar', opts(emailInstrReq)).then(r => r.json());
  log('POST /email/enviar (instrutor)', rEmailInstr);

  process.exit(0);
})();