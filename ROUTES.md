# concurrent-test-1 — Routes & Navigation

## How to run
cd /workspace/frontend_runs/b9ad3000-809e-4b79-a922-2b9a441e2b1b/project
npm install --legacy-peer-deps && npm run dev
Then open http://localhost:35083

## Routes

| Route | Page file | Description |
|-------|-----------|-------------|
| / | redirects | Redirects to the todo list. |
| /todos | src/pages/TodoList.tsx | Displays active and completed tasks, including completion and delete actions. |
| /todos/new | src/pages/AddTodo.tsx | Validated form for creating and persisting a new task. |
| * | src/pages/NotFound.tsx | Fallback screen for unknown URLs. |

## Navigation map
- Root -> Todo List (default redirect)
- Todo List -> Add Todo (header or page Add task button)
- Sidebar -> Todo List (My tasks navigation link)
- Add Todo -> Todo List (save, cancel, or back action)
- Todo List -> Todo List (toggle a task completion state)
- Todo List -> deletion confirmation dialog (delete task action)
- Deletion confirmation dialog -> Todo List (confirm deletion or cancel)
- Any page -> NotFound (unknown URL)
- NotFound -> Todo List (Go home link)

## Shared components
- src/components/Sidebar.tsx — Responsive navigation rail with the active My tasks NavLink.
- src/components/TopBar.tsx — Header with the task creation action.
- src/components/ConfirmDialog.tsx — Reusable destructive-action confirmation dialog.
- src/components/TodoList.tsx — Todo collection and empty-state renderer.
- src/components/TodoItem.tsx — Individual task row with complete and delete actions.

## Design tokens
- primary: #2563EB
- primary-dark: #1D4ED8
- surface: #FFFFFF
- canvas: #F6F8FC
- muted: #64748B
- border: #E2E8F0
- accent: #DBEAFE
- danger: #DC2626
- success: #16A34A
- ink: #172033
