let tasks = [];

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const dateInput = document.getElementById("dateInput");

  const text = taskInput.value.trim();
  const date = dateInput.value;

  if (text !== "") {
    const newTask = {
      id: Date.now(),
      text: text,
      deadline: date ? date.replace("T", " ") : "No deadline",
      completed: false,
    };

    tasks.push(newTask);

    taskInput.value = "";
    dateInput.value = "";

    render();
  }
}

function removeTask(index) {
  tasks = tasks.filter((_, i) => i !== index);
  render();
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  render();
}

function editTask(index) {
  const task = tasks[index];
  document.getElementById("taskInput").value = task.text;

  const rawDate = task.deadline.replace(" ", "T");
  document.getElementById("dateInput").value =
    rawDate !== "No deadline" ? rawDate : "";

  removeTask(index);
  document.getElementById("taskInput").focus();
}

function render() {
  const listElement = document.getElementById("taskList");
  listElement.innerHTML = "";

  console.clear();
  console.log(
    "%c--- CURRENT STATE ---",
    "color: #2563eb; font-weight: bold; font-size: 12px;",
  );

  tasks.forEach((task, index) => {
    const status = task.completed ? "[DONE]" : "[PENDING]";
    console.log(`${index + 1}. ${status} ${task.text} (${task.deadline})`);

    const li = document.createElement("li");
    li.className = `group flex items-center justify-between p-4 rounded-2xl border transition-all ${
      task.completed
        ? "bg-slate-50 border-transparent opacity-60"
        : "bg-white border-slate-100 shadow-sm hover:shadow-md"
    }`;

    li.innerHTML = `
            <div class="flex items-center gap-4 flex-1 cursor-pointer" onclick="toggleComplete(${index})">
                <div class="w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                  task.completed
                    ? "bg-green-500 border-green-500 text-white"
                    : "border-slate-300 group-hover:border-blue-400"
                }">
                    ${task.completed ? "✓" : ""}
                </div>
                <div class="flex flex-col">
                    <span class="font-bold ${task.completed ? "line-through text-slate-400" : "text-slate-700"}">
                        ${task.text}
                    </span>
                    <span class="text-[10px] uppercase tracking-wider font-semibold text-slate-400">
                        ${task.deadline}
                    </span>
                </div>
            </div>
            <div class="flex gap-3 ml-4">
                <button onclick="editTask(${index})" class="text-xs font-bold text-blue-500 hover:text-blue-700">EDIT</button>
                <button onclick="removeTask(${index})" class="text-xs font-bold text-red-400 hover:text-red-600">DELETE</button>
            </div>
        `;
    listElement.appendChild(li);
  });

  if (tasks.length === 0) {
    console.log("No tasks in array.");
    listElement.innerHTML = `<p class="text-center text-slate-400 py-10 italic text-sm">Your list is empty.</p>`;
  }
}

render();
