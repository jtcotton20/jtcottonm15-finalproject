let tasks = [];
let taskId = 1;

const form = document.getElementById("taskForm");
const taskManager = document.getElementById("taskmanager");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("taskName").value.trim();
  const priority = document.getElementById("priority").value;
  const isImportant = document.getElementById("important").checked;
  const isCompleted = document.getElementById("completed").checked;

  if (name === "") {
    alert("Task name cannot be empty!");
    return;
  }

  const newTask = {
    id: taskId++,
    name: name,
    priority: priority,
    isImportant: isImportant,
    isCompleted: isCompleted,
    date: new Date().toLocaleString()
  };

  tasks.push(newTask);
  renderTasks();

  console.log(JSON.stringify(tasks));

  form.reset();
});

function renderTasks() {
  taskManager.innerHTML = "";

  tasks.forEach(task => {
    let taskDiv = document.createElement("div");
    taskDiv.classList.add("task", task.priority.toLowerCase());

    if (task.isCompleted) {
      taskDiv.classList.add("completed");
    }

    // Inline style requirement
    if (task.isImportant) {
      taskDiv.style.color = "red";
    }

    taskDiv.innerHTML = `
      <strong>${task.name}</strong><br>
      Priority: ${task.priority}<br>
      Date: ${task.date}<br>

      <button onclick="toggleComplete(${task.id})">
        ${task.isCompleted ? "Undo" : "Complete"}
      </button>

      <button onclick="deleteTask(${task.id})">
        Delete
      </button>
    `;

    taskManager.appendChild(taskDiv);
  });
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  renderTasks();
  console.log(JSON.stringify(tasks));
}

function toggleComplete(id) {
  tasks = tasks.map(task => {
    if (task.id === id) {
      task.isCompleted = !task.isCompleted;
    }
    return task;
  });

  renderTasks();
  console.log(JSON.stringify(tasks));
}