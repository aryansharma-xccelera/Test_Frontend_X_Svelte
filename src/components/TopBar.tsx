import { CheckSquare, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function TopBar() {
  const navigate = useNavigate();

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-surface px-5 md:px-8">
      <div className="flex items-center gap-2 md:hidden">
        <span className="grid h-8 w-8 place-items-center rounded-control bg-primary text-white">
          <CheckSquare size={18} strokeWidth={2.5} />
        </span>
        <span className="font-bold tracking-tight text-ink">Focus List</span>
      </div>
      <p className="hidden text-sm font-medium text-muted md:block">Your personal task space</p>
      <button
        type="button"
        onClick={() => navigate('/todos/new')}
        className="inline-flex items-center gap-2 rounded-control bg-primary px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
      >
        <Plus size={17} />
        Add task
      </button>
    </header>
  );
}
