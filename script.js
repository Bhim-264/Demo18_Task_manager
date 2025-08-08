let tasks = [];

function addTask() {
  const desc = document.getElementById("taskInput").value.trim();
  const dueDate = document.getElementById("dueDate").value;
  const dueTime = document.getElementById("dueTime").value;
  if (!desc) return alert("Please enter a task description.");

  const task = {
    id: Date.now(),
    description: desc,
    dueDate: dueDate,
    dueTime: dueTime,
    completed: false
  };
  tasks.push(task);
  document.getElementById("taskInput").value = "";
  document.getElementById("dueDate").value = "";
  document.getElementById("dueTime").value = "";
  renderTasks();
}

function toggleComplete(id) {
  const task = tasks.find(t => t.id === id);
  if (task) task.completed = !task.completed;
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  let total = tasks.length, completed = 0;

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    const left = document.createElement("div");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.className = "form-check-input me-2";
    checkbox.onclick = () => toggleComplete(task.id);

    const span = document.createElement("span");
    const dueText = (task.dueDate || task.dueTime) ? ` (Due: ${task.dueDate || ''} ${task.dueTime || ''})` : "";
    span.textContent = task.description + dueText;
    if (task.completed) span.classList.add("completed");

    left.appendChild(checkbox);
    left.appendChild(span);

    const delBtn = document.createElement("button");
    delBtn.className = "btn btn-sm btn-danger";
    delBtn.innerHTML = "&times;";
    delBtn.onclick = () => deleteTask(task.id);

    li.appendChild(left);
    li.appendChild(delBtn);
    list.appendChild(li);

    if (task.completed) completed++;
  });

  document.getElementById("totalCount").textContent = total;
  document.getElementById("completedCount").textContent = completed;
  document.getElementById("pendingCount").textContent = total - completed;
}

