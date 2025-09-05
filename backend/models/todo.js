let todos = [];
let idCounter = 1;

export function getTodos() {
  return todos;
}

export function addTodo(text) {
  const newTodo = { id: idCounter++, text, done: false };
  todos.push(newTodo);
  return newTodo;
}

export function toggleTodo(id) {
  const todo = todos.find((t) => t.id === id);
  if (todo) todo.done = !todo.done;
  return todo;
}

export function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
}
