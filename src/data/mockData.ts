// MOCK DATA — placeholder records for local development only.
// Replace with real API data before production use.

import type { Todo } from '../types';

export const mockTodos: Todo[] = [
  {
    id: 'todo-1',
    title: 'Plan the week ahead',
    description: 'Set priorities for the next few days.',
    completed: false,
    createdAt: '2025-02-17T09:00:00.000Z',
  },
  {
    id: 'todo-2',
    title: 'Reply to project notes',
    description: 'Share the final feedback with the team.',
    completed: false,
    createdAt: '2025-02-16T14:30:00.000Z',
  },
  {
    id: 'todo-3',
    title: 'Take a short walk',
    description: 'A completed task to keep the list balanced.',
    completed: true,
    createdAt: '2025-02-15T11:15:00.000Z',
  },
];
