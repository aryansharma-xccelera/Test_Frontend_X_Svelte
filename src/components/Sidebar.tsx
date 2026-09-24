import { CheckSquare } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { label: 'My tasks', to: '/todos', icon: CheckSquare },
];

export function Sidebar() {
  return (
    <aside className="hidden w-56 shrink-0 border-r border-border bg-surface px-4 py-6 md:flex md:flex-col">
      <NavLink
        to="/todos"
        className="mb-10 flex items-center gap-3 px-2 text-lg font-bold tracking-tight text-ink"
      >
        <span className="grid h-8 w-8 place-items-center rounded-control bg-primary text-white">
          <CheckSquare size={18} strokeWidth={2.5} />
        </span>
        Focus List
      </NavLink>

      <nav aria-label="Main navigation" className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-control px-3 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-accent text-primary'
                    : 'text-muted hover:bg-canvas hover:text-ink'
                }`
              }
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <p className="mt-auto px-2 text-xs leading-5 text-muted">
        Keep the important things in view.
      </p>
    </aside>
  );
}
