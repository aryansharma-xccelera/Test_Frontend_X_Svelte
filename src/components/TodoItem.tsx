import { Check, Trash2 } from 'lucide-react';
import type { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (todo: Todo) => void;
  onDelete: (todo: Todo) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className="group flex items-start gap-3 border-b border-border px-5 py-4 last:border-b-0">
      <button
        type="button"
        aria-label={`Mark ${todo.title} as ${todo.completed ? 'incomplete' : 'complete'}`}
        onClick={() => onToggle(todo)}
        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-colors ${
          todo.completed
            ? 'border-success bg-success text-white'
            : 'border-slate-300 bg-surface hover:border-primary'
        }`}
      >
        {todo.completed && <Check size={13} strokeWidth={3} />}
      </button>
      <div className="min-w-0 flex-1">
        <p className={`text-sm font-semibold ${todo.completed ? 'text-muted line-through' : 'text-ink'}`}>
          {todo.title}
        </p>
        {todo.description && (
          <p className={`mt-1 text-sm ${todo.completed ? 'text-slate-400' : 'text-muted'}`}>
            {todo.description}
          </p>
        )}
      </div>
      <button
        type="button"
        aria-label={`Delete ${todo.title}`}
        onClick={() => onDelete(todo)}
        className="rounded-control p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-danger focus:opacity-100 md:opacity-0 md:group-hover:opacity-100"
      >
        <Trash2 size={17} />
      </button>
    </li>
  );
}
