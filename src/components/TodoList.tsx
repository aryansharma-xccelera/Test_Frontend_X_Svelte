import type { Todo } from '../types';
import { TodoItem } from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggle: (todo: Todo) => void;
  onDelete: (todo: Todo) => void;
}

export function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="rounded-card border border-dashed border-border bg-surface px-6 py-14 text-center">
        <p className="text-base font-semibold text-ink">No tasks yet</p>
        <p className="mt-1 text-sm text-muted">Create your first task to get started.</p>
      </div>
    );
  }

  return (
    <ul className="overflow-hidden rounded-card border border-border bg-surface shadow-sm">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}
