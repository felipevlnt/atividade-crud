// Classe Tarefa
class Tarefa {
  constructor(descricao) {
    this.descricao = descricao;
  }
}

// Array de tarefas e índice de edição
let tarefas = [];
let indiceEdicao = -1;

// Elementos do DOM
const btnSalvar = document.getElementById("btnSalvar");
const inputTarefa = document.getElementById("tarefa");
const listaTarefas = document.getElementById("listaTarefas");

// Atualizar a lista de tarefas no DOM
function atualizarLista() {
  listaTarefas.innerHTML = ""; // limpa a lista

  tarefas.forEach((tarefa, index) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = tarefa.descricao;

    // Botão Editar
    const btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    btnEditar.className = "acao editar";
    btnEditar.onclick = () => editarTarefa(index);

    // Botão Excluir
    const btnExcluir = document.createElement("button");
    btnExcluir.textContent = "Excluir";
    btnExcluir.className = "acao excluir";
    btnExcluir.onclick = () => excluirTarefa(index);

    li.appendChild(span);
    li.appendChild(btnEditar);
    li.appendChild(btnExcluir);

    listaTarefas.appendChild(li);
  });
}

// Limpar input e resetar botão
function limparInput() {
  inputTarefa.value = "";
  btnSalvar.textContent = "Adicionar";
  indiceEdicao = -1;
}

// Adicionar ou atualizar tarefa
btnSalvar.addEventListener("click", () => {
  const descricao = inputTarefa.value;

  if (indiceEdicao === -1) {
    // Adicionar nova tarefa
    tarefas.push(new Tarefa(descricao));
  } else {
    // Atualizar tarefa existente
    tarefas[indiceEdicao].descricao = descricao;
  }

  atualizarLista();
  limparInput();
});

// Editar tarefa
function editarTarefa(index) {
  inputTarefa.value = tarefas[index].descricao;
  btnSalvar.textContent = "Atualizar";
  indiceEdicao = index;
}
function excluirTarefa(index) {
  tarefas.splice(index, 1); 
  atualizarLista();
  limparInput();
}
