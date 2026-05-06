// input & buttons
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const clearAllBtn = document.getElementById("clearAllBtn");

// stats
const totalEl = document.getElementById("total");
const completedEl = document.getElementById("completed");
const remainingEl = document.getElementById("remaining");

// task array
let tasks = [];

function addTask() {
  const text = taskInput.value;

  if (text.trim() === "") return; // if input is empty, do nothing

  const newTask = {
    id: Date.now(),
    text: text,
    completed: false
  }; // create new task object

  tasks.push(newTask); // add task to array

  taskInput.value = ""; // clear input field

  renderTasks(); // update task list in UI
  updateStats(); // update stats
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");

    li.textContent = task.text;

    if (task.completed) {
      li.classList.add("completed");
    }

     li.addEventListener("click", () => {
      toggleTask(task.id);
    }); // toggle task on click

    taskList.appendChild(li);
  }); // render tasks in the list
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id); // find task by id

  if (task) {
    task.completed = !task.completed;
    renderTasks();
    updateStats();
  } // toggle completed status and update UI
}

function updateStats() {
  const total = tasks.length;

  const completed = tasks.filter(t => t.completed).length;

  const remaining = total - completed;

  totalEl.textContent = total;
  completedEl.textContent = completed;
  remainingEl.textContent = remaining;
}

function clearAll() {
  tasks = [];
  renderTasks();
  updateStats();
}


addBtn.addEventListener("click", addTask); // add task on button click
clearAllBtn.addEventListener("click", clearAll); // clear all tasks on button click

taskInput.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
}); // add task on Enter key press