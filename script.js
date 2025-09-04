// Perguntas
const questions = [
  'O que você tem mais vontade de fazer?',
  'O que mais você gosta em mim?',
  'Qual o seu maior desejo hoje?',
  'O que te faz se sentir amada?',
  'Tem algo que você gostaria que eu fizesse com você?',
  'O que eu faço que mais te irrita?',
  'Tem algo que você mudaria em mim?',
  'O que te deixa mais feliz?',
  'Onde você gostaria de viver depois dos 60 anos?',
  'Qual sentimento você sente conversando comigo?'
];

const state = {
  i: 0,
  answers: Array(questions.length).fill('')
};

const el = {
  welcome: document.getElementById('welcome'),
  quiz: document.getElementById('quiz'),
  result: document.getElementById('result'),
  qText: document.getElementById('qText'),
  answers: document.getElementById('answers'),
  btnStart: document.getElementById('btnStart'),
  btnBack: document.getElementById('btnBack'),
  btnNext: document.getElementById('btnNext'),
  btnRestart: document.getElementById('btnRestart'),
  btnAgain: document.getElementById('btnAgain'),
  answersList: document.getElementById('answersList')
};

function show(screen) {
  [el.welcome, el.quiz, el.result].forEach(s => s.classList.remove('active'));
  screen.classList.add('active');
}

function start() {
  state.i = 0;
  const saved = JSON.parse(localStorage.getItem("quizRespostas") || "[]");
  state.answers = saved.length ? saved : Array(questions.length).fill('');
  el.btnRestart.style.display = 'inline-block';
  renderQuestion();
  show(el.quiz);
}

function renderQuestion() {
  el.qText.textContent = questions[state.i];
  el.answers.innerHTML = '';

  const input = document.createElement('textarea');
  input.className = 'input';
  input.rows = 4;
  input.style.width = '100%';
  input.placeholder = 'Escreva sua resposta aqui...';
  input.value = state.answers[state.i];
  input.addEventListener('input', () => state.answers[state.i] = input.value);
  el.answers.appendChild(input);

  el.btnBack.disabled = state.i === 0;
  el.btnNext.textContent = state.i === questions.length - 1 ? 'Finalizar' : 'Próxima →';
}

function next() {
  if (state.i < questions.length - 1) {
    state.i++;
    renderQuestion();
  } else {
    finish();
  }
}

function back() {
  if (state.i > 0) {
    state.i--;
    renderQuestion();
  }
}

function finish() {
  el.answersList.innerHTML = '';
  questions.forEach((q, i) => {
    const p = document.createElement('p');
    p.innerHTML = `<strong>${q}</strong><br>${state.answers[i] || '<em>Sem resposta</em>'}`;
    el.answersList.appendChild(p);
  });

  // Salva no navegador
  localStorage.setItem("quizRespostas", JSON.stringify(state.answers));

  show(el.result);
}

function restart() {
  state.i = 0;
  state.answers = [];
  el.btnRestart.style.display = 'none';
  show(el.welcome);
}

el.btnStart.addEventListener('click', start);
el.btnNext.addEventListener('click', next);
el.btnBack.addEventListener('click', back);
el.btnAgain.addEventListener('click', start);
el.btnRestart.addEventListener('click', restart);