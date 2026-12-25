// Обычный JavaScript без React: работа с данными.

const STORAGE_KEY = "todo-list";

// Читаем задачи из памяти браузера
function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return []; // данные повреждены или хранилище недоступно
  }
}

// Записываем задачи в память браузера
function saveTodos(todos) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.warn("Не удалось сохранить задачи:", error);
  }
}

function createTodo(text) {
  return { id: `${Date.now()}-${Math.random()}`, text, done: false };
}

// filter: "all" | "active" | "done"
function filterTodos(todos, filter) {
  if (filter === "active") return todos.filter((t) => !t.done);
  if (filter === "done") return todos.filter((t) => t.done);
  return todos;
}
