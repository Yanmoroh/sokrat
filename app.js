(() => {
  const STORAGE_KEY = "todos";

  // --- State ---
  let todos = loadTodos();
  let currentFilter = "all";

  // --- DOM refs ---
  const form = document.getElementById("todo-form");
  const input = document.getElementById("todo-input");
  const list = document.getElementById("todo-list");
  const footer = document.getElementById("footer");
  const itemsLeft = document.getElementById("items-left");
  const clearCompleted = document.getElementById("clear-completed");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const dateEl = document.getElementById("current-date");

  // --- Init ---
  dateEl.textContent = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  render();

  // --- Event listeners ---
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addTodo(text);
    input.value = "";
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      render();
    });
  });

  clearCompleted.addEventListener("click", () => {
    todos = todos.filter((t) => !t.completed);
    saveTodos();
    render();
  });

  // --- CRUD ---
  function addTodo(text) {
    todos.push({ id: Date.now(), text, completed: false });
    saveTodos();
    render();
  }

  function toggleTodo(id) {
    const todo = todos.find((t) => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      saveTodos();
      render();
    }
  }

  function deleteTodo(id) {
    todos = todos.filter((t) => t.id !== id);
    saveTodos();
    render();
  }

  // --- Render ---
  function render() {
    const filtered = getFiltered();
    list.innerHTML = "";

    if (filtered.length === 0) {
      const empty = document.createElement("li");
      empty.className = "empty-state";
      const messages = {
        all: { icon: "📋", text: "No todos yet. Add one above!" },
        active: { icon: "✅", text: "No active todos. Great job!" },
        completed: { icon: "🎯", text: "No completed todos yet." },
      };
      const { icon, text } = messages[currentFilter];
      empty.innerHTML = `<span class="icon">${icon}</span>${text}`;
      list.appendChild(empty);
    } else {
      filtered.forEach((todo) => {
        list.appendChild(createTodoEl(todo));
      });
    }

    const activeCount = todos.filter((t) => !t.completed).length;
    const completedCount = todos.filter((t) => t.completed).length;

    if (todos.length > 0) {
      footer.classList.remove("hidden");
      itemsLeft.textContent = `${activeCount} item${activeCount !== 1 ? "s" : ""} left`;
      clearCompleted.style.visibility = completedCount > 0 ? "visible" : "hidden";
    } else {
      footer.classList.add("hidden");
    }
  }

  function createTodoEl(todo) {
    const li = document.createElement("li");
    li.className = `todo-item${todo.completed ? " completed" : ""}`;
    li.dataset.id = todo.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox";
    checkbox.checked = todo.completed;
    checkbox.setAttribute("aria-label", `Mark "${todo.text}" as ${todo.completed ? "active" : "completed"}`);
    checkbox.addEventListener("change", () => toggleTodo(todo.id));

    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = todo.text;

    const del = document.createElement("button");
    del.className = "todo-delete";
    del.innerHTML = "&#x2715;";
    del.setAttribute("aria-label", `Delete "${todo.text}"`);
    del.addEventListener("click", () => deleteTodo(todo.id));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(del);
    return li;
  }

  function getFiltered() {
    switch (currentFilter) {
      case "active":
        return todos.filter((t) => !t.completed);
      case "completed":
        return todos.filter((t) => t.completed);
      default:
        return todos;
    }
  }

  // --- Persistence ---
  function loadTodos() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveTodos() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }
})();
