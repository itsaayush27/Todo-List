// Initialize tasks array from localStorage or empty
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// DOM elements
const taskNameInput = document.getElementById("task-name");
const taskDateInput = document.getElementById("task-date");
const taskPriorityInput = document.getElementById("task-priority");
const addBtn = document.getElementById("add-btn");

const todayTasks = document.getElementById("today-tasks");
const futureTasks = document.getElementById("future-tasks");
const completedTasks = document.getElementById("completed-tasks");

// Add new task
addBtn.addEventListener("click", () => {
  const name = taskNameInput.value.trim();
  const date = taskDateInput.value;
  const priority = taskPriorityInput.value;

  if (!name || !date) {
    alert("Please enter task name and date!");
    return;
  }

  const newTask = {
    name,
    date,
    priority,
    completed: false,
  };

  tasks.push(newTask);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  taskNameInput.value = "";
  taskDateInput.value = "";
  taskPriorityInput.value = "medium";

  renderTasks();
});

// Render tasks into sections
function renderTasks() {
  todayTasks.innerHTML = "";
  futureTasks.innerHTML = "";
  completedTasks.innerHTML = "";

  const today = new Date().toISOString().split("T")[0];

  tasks.forEach((task, index) => {
    const taskDiv = document.createElement("div");
    taskDiv.className = `task ${task.priority} ${task.completed ? "completed" : ""}`;

    taskDiv.innerHTML = `
      <span>${task.name} - ${task.date} - <strong>${task.priority}</strong></span>
      <div>
        <button onclick="toggleComplete(${index})">✔</button>
        <button onclick="deleteTask(${index})">✖</button>
      </div>
    `;

    if (task.completed) {
      completedTasks.appendChild(taskDiv);
    } else if (task.date === today) {
      todayTasks.appendChild(taskDiv);
    } else {
      futureTasks.appendChild(taskDiv);
    }
  });
}

// Toggle task completion
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// Initial render
renderTasks();
