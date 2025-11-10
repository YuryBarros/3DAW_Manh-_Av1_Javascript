// ==== CRUD DE PERGUNTAS E RESPOSTAS ====

const tabelaPerguntas = document.getElementById('tabelaPerguntas');
const formPergunta = document.getElementById('formPergunta');
const areaRespostas = document.getElementById('areaRespostas');

let perguntas = JSON.parse(localStorage.getItem('perguntas')) || [];

function salvarPerguntas() {
  localStorage.setItem('perguntas', JSON.stringify(perguntas));
  listarPerguntas();
}

function listarPerguntas() {
  tabelaPerguntas.innerHTML = `
    <tr><th>ID</th><th>Pergunta</th><th>Tipo</th><th>Ações</th></tr>
  `;
  perguntas.forEach((p, i) => {
    tabelaPerguntas.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${p.texto}</td>
        <td>${p.tipo}</td>
        <td>
          <button onclick="editarPergunta(${i})">Editar</button>
          <button onclick="excluirPergunta(${i})">Excluir</button>
        </td>
      </tr>
    `;
  });
}

function editarPergunta(i) {
  const p = perguntas[i];
  document.getElementById('idPergunta').value = i;
  document.getElementById('textoPergunta').value = p.texto;
  document.getElementById('tipoPergunta').value = p.tipo;
  areaRespostas.innerHTML = '';
  if (p.tipo === 'multipla') {
    p.respostas.forEach(r => adicionarResposta(r));
  }
}

function excluirPergunta(i) {
  if (confirm('Excluir pergunta e suas respostas?')) {
    perguntas.splice(i, 1);
    salvarPerguntas();
  }
}

formPergunta.addEventListener('submit', e => {
  e.preventDefault();
  const id = document.getElementById('idPergunta').value;
  const texto = document.getElementById('textoPergunta').value;
  const tipo = document.getElementById('tipoPergunta').value;

  let respostas = [];
  if (tipo === 'multipla') {
    respostas = Array.from(document.querySelectorAll('.resposta'))
      .map(inp => inp.value)
      .filter(r => r.trim() !== '');
  }

  const novaPergunta = { texto, tipo, respostas };

  if (id === '') perguntas.push(novaPergunta);
  else perguntas[id] = novaPergunta;

  salvarPerguntas();
  formPergunta.reset();
  document.getElementById('idPergunta').value = '';
  areaRespostas.innerHTML = '';
});

function adicionarResposta(valor = '') {
  const div = document.createElement('div');
  div.innerHTML = `
    <input type="text" class="resposta" value="${valor}" placeholder="Opção de resposta">
    <button onclick="this.parentElement.remove()">Remover</button>
  `;
  areaRespostas.appendChild(div);
}

listarPerguntas();
