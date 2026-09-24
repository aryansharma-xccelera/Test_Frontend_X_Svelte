import { apiClient } from '../api/client';
import { mockTodos } from './mockData';
import type { CreateTodoInput, Todo } from '../types';

const TODO_STORAGE_KEY = 'todos';

// TODO(USE_MOCK): verify path + response shape against the real backend's OpenAPI schema before flipping this to false.
export const USE_MOCK = true;

function loadTodos(): Todo[] {
  const storedTodos = localStorage.getItem(TODO_STORAGE_KEY);

  if (storedTodos) {
    return JSON.parse(storedTodos) as Todo[];
  }

  localStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(mockTodos));
  return mockTodos;
}

function saveTodos(todos: Todo[]): void {
  localStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(todos));
}

// MOCK: Reads locally seeded todo records in place of GET /api/v1/todos.
function localGetTodos(): Todo[] {
  return loadTodos();
}

// MOCK: Reads a locally seeded todo record in place of GET /api/v1/todos/:id.
function localGetTodo(id: string): Todo | undefined {
  return loadTodos().find((todo) => todo.id === id);
}

// MOCK: Creates and persists a local todo in place of POST /api/v1/todos.
function localCreateTodo(input: CreateTodoInput): Todo {
  const todos = loadTodos();
  const todo: Todo = {
    ...input,
    id: crypto.randomUUID(),
    completed: false,
    createdAt: new Date().toISOString(),
  };

  todos.unshift(todo);
  saveTodos(todos);
  return todo;
}

// MOCK: Updates a locally persisted todo in place of PUT /api/v1/todos/:id.
function localUpdateTodo(id: string, updates: Partial<Pick<Todo, 'title' | 'description' | 'completed'>>): Todo | undefined {
  const todos = loadTodos();
  const todoIndex = todos.findIndex((todo) => todo.id === id);

  if (todoIndex === -1) {
    return undefined;
  }

  const updatedTodo = { ...todos[todoIndex], ...updates };
  todos[todoIndex] = updatedTodo;
  saveTodos(todos);
  return updatedTodo;
}

// MOCK: Deletes a locally persisted todo in place of DELETE /api/v1/todos/:id.
function localDeleteTodo(id: string): boolean {
  const todos = loadTodos();
  const remainingTodos = todos.filter((todo) => todo.id !== id);

  if (remainingTodos.length === todos.length) {
    return false;
  }

  saveTodos(remainingTodos);
  return true;
}

export async function getTodos(): Promise<Todo[]> {
  if (USE_MOCK) {
    return localGetTodos();
  }

  const response = await apiClient.get('/api/v1/todos');
  return response.data;
}

export async function getTodo(id: string): Promise<Todo | undefined> {
  if (USE_MOCK) {
    return localGetTodo(id);
  }

  const response = await apiClient.get(`/api/v1/todos/${id}`);
  return response.data;
}

export async function createTodo(input: CreateTodoInput): Promise<Todo> {
  if (USE_MOCK) {
    return localCreateTodo(input);
  }

  const response = await apiClient.post('/api/v1/todos', input);
  return response.data;
}

export async function updateTodo(
  id: string,
  updates: Partial<Pick<Todo, 'title' | 'description' | 'completed'>>,
): Promise<Todo | undefined> {
  if (USE_MOCK) {
    return localUpdateTodo(id, updates);
  }

  const response = await apiClient.put(`/api/v1/todos/${id}`, updates);
  return response.data;
}

export async function deleteTodo(id: string): Promise<boolean> {
  if (USE_MOCK) {
    return localDeleteTodo(id);
  }

  await apiClient.delete(`/api/v1/todos/${id}`);
  return true;
}
