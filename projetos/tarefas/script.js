(function () {
  "use strict";

  const STORAGE_KEY = "portfolio-tarefas-v1";
  const form = document.querySelector("[data-form]");
  const input = form.elements.task;
  const list = document.querySelector("[data-list]");
  const template = document.querySelector("#task-template");
  const emptyState = document.querySelector("[data-empty]");
  const count = document.querySelector("[data-count]");
  const progress = document.querySelector("[data-progress]");
  const clearButton = document.querySelector("[data-clear]");
  const filterButtons = document.querySelectorAll("[data-filter]");
  let currentFilter = "all";

  function loadTasks() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  let tasks = loadTasks();

  function saveTasks() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // A lista continua funcionando durante a visita se o navegador bloquear o armazenamento.
    }
  }

  function matchesFilter(task) {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  }

  function render() {
    list.innerHTML = "";

    tasks.forEach((task) => {
      const item = template.content.firstElementChild.cloneNode(true);
      const checkbox = item.querySelector("input");
      const text = item.querySelector(".task-text");
      const deleteButton = item.querySelector(".delete-button");

      item.dataset.id = task.id;
      item.classList.toggle("completed", task.completed);
      item.hidden = !matchesFilter(task);
      checkbox.checked = task.completed;
      text.textContent = task.text;

      checkbox.addEventListener("change", () => toggleTask(task.id));
      deleteButton.addEventListener("click", () => deleteTask(task.id));
      list.appendChild(item);
    });

    const pending = tasks.filter((task) => !task.completed).length;
    const completed = tasks.length - pending;
    const visibleTasks = tasks.filter(matchesFilter);
    const percentage = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

    count.textContent = `${pending} ${pending === 1 ? "tarefa pendente" : "tarefas pendentes"}`;
    progress.textContent = `${percentage}%`;
    emptyState.hidden = visibleTasks.length !== 0;
    clearButton.disabled = completed === 0;
  }

  function addTask(text) {
    tasks.unshift({
      id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`,
      text,
      completed: false
    });
    saveTasks();
    render();
  }

  function toggleTask(id) {
    tasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks();
    render();
  }

  function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
    saveTasks();
    render();
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addTask(text);
    form.reset();
    input.focus();
  });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      currentFilter = button.dataset.filter;
      filterButtons.forEach((item) => item.classList.toggle("active", item === button));
      render();
    });
  });

  clearButton.addEventListener("click", () => {
    tasks = tasks.filter((task) => !task.completed);
    saveTasks();
    render();
  });

  const formattedDate = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long"
  }).format(new Date());
  document.querySelector("[data-date]").textContent = formattedDate;

  render();
})();
