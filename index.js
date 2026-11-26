const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, 'db.txt');

function getTodosSync() {
  return fs.readFileSync(file, 'utf8');
}

function readTodos() {
  const text = getTodosSync().trim();
  if (!text) return [];
  return JSON.parse('[' + text.replace(/}\s*\n\s*{/g, '},{') + ']');
}

function format(todo) {
  return JSON.stringify(todo, null, 2);
}

function writeTodos(todos) {
  fs.writeFileSync(file, todos.map(format).join('\n'));
}

function getTodoSync(id) {
  const todo = readTodos().find(item => String(item.id) === String(id));
  return todo && format(todo);
}

function createTodoSync(title) {
  const todos = readTodos();
  const ids = new Set(todos.map(item => item.id));
  let id = Date.now();
  while (ids.has(id)) id++;
  const now = new Date().toISOString();
  const todo = { id, title, isCompleted: false, createdAt: now, updatedAt: now };
  fs.appendFileSync(file, (todos.length ? '\n' : '') + format(todo));
  return todo;
}

function updateTodoSync(id, updates) {
  const todos = readTodos();
  const todo = todos.find(item => String(item.id) === String(id));
  if (!todo) return;
  if (Object.hasOwn(updates, 'title')) todo.title = updates.title;
  if (Object.hasOwn(updates, 'isCompleted')) todo.isCompleted = updates.isCompleted;
  todo.updatedAt = new Date().toISOString();
  writeTodos(todos);
  return todo;
}

function deleteTodoSync(id) {
  const todos = readTodos();
  writeTodos(todos.filter(item => String(item.id) !== String(id)));
}

module.exports = { getTodosSync, getTodoSync, createTodoSync, updateTodoSync, deleteTodoSync };
