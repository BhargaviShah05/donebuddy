let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const input = document.getElementById("taskInput");

// Enter key support
input.addEventListener("keypress", function(e) {
  if (e.key === "Enter") addTask();
});

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateProgress() {
  const done = tasks.filter(t => t.done).length;
  const total = tasks.length;

  document.getElementById("progress").innerText =
    total === 0 ? "" : `${done}/${total} completed`;
}

function renderTasks() {
  const list = document.getElementById("taskList");
  const emptyMsg = document.getElementById("emptyMsg");

  list.innerHTML = "";

  if (tasks.length === 0) {
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";
  }

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <div class="task-left">
        <input type="checkbox" 
               ${task.done ? "checked" : ""} 
               onchange="toggleTask(${index})">

        <span class="${task.done ? 'completed' : ''}">
          ${task.text}
        </span>
      </div>

      <button onclick="deleteTask(${index})">🗑️</button>
    `;

    list.appendChild(li);
  });

  updateProgress();
}

function addTask() {
  if (input.value.trim() === "") return;

  tasks.push({ text: input.value, done: false });
  input.value = "";

  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;

  if (tasks[index].done) {
    showToast();
  }

  saveTasks();
  renderTasks();
}

/* 🎉 Random Toast */
function showToast() {
  const messages = [
    "🎉 Great job!",
    "🔥 Keep going!",
    "✅ Task completed!",
    "💪 You're productive!",
    "👏 Nice work!"
  ];

  const toast = document.getElementById("toast");
  toast.innerText = messages[Math.floor(Math.random() * messages.length)];

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

/* Theme toggle */
function toggleTheme() {
  document.body.classList.toggle("light");
}

renderTasks();