const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
  const taskText = taskInput.value;

  if (taskText === "") return;

  const li = document.createElement("li");

  li.innerHTML = `
    <span>${taskText}</span>
    <div>
      <button onclick="completeTask(this)">✔</button>
      <button onclick="deleteTask(this)">❌</button>
    </div>
  `;

  taskList.appendChild(li);
  taskInput.value = "";
}

function deleteTask(btn) {
  btn.parentElement.parentElement.remove();
}

function completeTask(btn) {
  btn.parentElement.parentElement.style.textDecoration = "line-through";
}
