// ==== CRUD DE USUÁRIOS ====

const tabelaUsuarios = document.getElementById('tabelaUsuarios');
const formUsuario = document.getElementById('formUsuario');
let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

function salvarUsuarios() {
  localStorage.setItem('usuarios', JSON.stringify(usuarios));
  listarUsuarios();
}

function listarUsuarios() {
  tabelaUsuarios.innerHTML = `
    <tr><th>ID</th><th>Nome</th><th>Email</th><th>Ações</th></tr>
  `;
  usuarios.forEach((u, i) => {
    tabelaUsuarios.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${u.nome}</td>
        <td>${u.email}</td>
        <td>
          <button onclick="editarUsuario(${i})">Editar</button>
          <button onclick="excluirUsuario(${i})">Excluir</button>
        </td>
      </tr>
    `;
  });
}

function editarUsuario(i) {
  document.getElementById('idUsuario').value = i;
  document.getElementById('nomeUsuario').value = usuarios[i].nome;
  document.getElementById('emailUsuario').value = usuarios[i].email;
}

function excluirUsuario(i) {
  if (confirm('Deseja excluir este usuário?')) {
    usuarios.splice(i, 1);
    salvarUsuarios();
  }
}

formUsuario.addEventListener('submit', e => {
  e.preventDefault();
  const id = document.getElementById('idUsuario').value;
  const nome = document.getElementById('nomeUsuario').value;
  const email = document.getElementById('emailUsuario').value;

  if (id === '') {
    usuarios.push({ nome, email });
  } else {
    usuarios[id] = { nome, email };
  }

  salvarUsuarios();
  formUsuario.reset();
  document.getElementById('idUsuario').value = '';
});

listarUsuarios();
