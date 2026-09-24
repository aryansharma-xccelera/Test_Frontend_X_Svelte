import { ListTodo, Plus } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { TodoList as TodoListItems } from '../components/TodoList';
import { deleteTodo, getTodos, updateTodo } from '../data/store';
import type { Todo } from '../types';

export function TodoList() {
  const navigate = useNavigate();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [todoToDelete, setTodoToDelete] = useState<Todo | null>(null);

  useEffect(() => {
    let isCurrent = true;

    async function loadTodos() {
      const records = await getTodos();

      if (isCurrent) {
        setTodos(records);
        setIsLoading(false);
      }
    }

    void loadTodos();

    return () => {
      isCurrent = false;
    };
  }, []);

  const activeTodos = useMemo(() => todos.filter((todo) => !todo.completed), [todos]);
  const completedTodos = useMemo(() => todos.filter((todo) => todo.completed), [todos]);

  async function handleToggle(todo: Todo) {
    const updatedTodo = await updateTodo(todo.id, { completed: !todo.completed });

    if (updatedTodo) {
      setTodos((currentTodos) =>
        currentTodos.map((currentTodo) =>
          currentTodo.id === updatedTodo.id ? updatedTodo : currentTodo,
        ),
      );
    }
  }

  async function handleDelete() {
    if (!todoToDelete) {
      return;
    }

    const didDelete = await deleteTodo(todoToDelete.id);

    if (didDelete) {
      setTodos((currentTodos) =>
        currentTodos.filter((todo) => todo.id !== todoToDelete.id),
      );
    }

    setTodoToDelete(null);
  }

  return (
    <>
      <main className="mx-auto w-full max-w-3xl px-5 py-9 md:px-8 md:py-12">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-primary">
              <ListTodo size={20} />
              <span className="text-sm font-bold uppercase tracking-[0.16em]">Task manager</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-ink">Today&apos;s focus</h1>
            <p className="mt-2 text-sm text-muted">A clear list for the work that matters.</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/todos/new')}
            className="inline-flex items-center justify-center gap-2 rounded-control bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark"
          >
            <Plus size={18} />
            Add a task
          </button>
        </div>

        <section className="mt-9" aria-labelledby="active-tasks">
          <div className="mb-3 flex items-center justify-between">
            <h2 id="active-tasks" className="text-base font-bold text-ink">
              Active tasks
            </h2>
            {!isLoading && <span className="text-sm text-muted">{activeTodos.length} remaining</span>}
          </div>
          {isLoading ? (
            <div className="overflow-hidden rounded-card border border-border bg-surface">
              {[1, 2, 3].map((skeleton) => (
                <div key={skeleton} className="flex items-center gap-3 border-b border-border px-5 py-5 last:border-b-0">
                  <span className="h-5 w-5 animate-pulse rounded-full bg-slate-200" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-1/3 animate-pulse rounded bg-slate-200" />
                    <div className="h-3 w-1/2 animate-pulse rounded bg-slate-100" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <TodoListItems todos={activeTodos} onToggle={handleToggle} onDelete={setTodoToDelete} />
          )}
        </section>

        {!isLoading && completedTodos.length > 0 && (
          <section className="mt-8" aria-labelledby="completed-tasks">
            <h2 id="completed-tasks" className="mb-3 text-base font-bold text-ink">
              Completed
            </h2>
            <TodoListItems todos={completedTodos} onToggle={handleToggle} onDelete={setTodoToDelete} />
          </section>
        )}
      </main>

      <ConfirmDialog
        isOpen={Boolean(todoToDelete)}
        title="Delete this task?"
        message="This task will be permanently removed from your list."
        confirmLabel="Delete task"
        onCancel={() => setTodoToDelete(null)}
        onConfirm={() => void handleDelete()}
      />
    </>
  );
}
