import { createBrowserRouter, Navigate } from 'react-router-dom';
import App from '../App';
import { AddTodo } from '../pages/AddTodo';
import { NotFound } from '../pages/NotFound';
import { TodoList } from '../pages/TodoList';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Navigate to="/todos" replace /> },
      { path: 'todos', element: <TodoList /> },
      { path: 'todos/new', element: <AddTodo /> },
    ],
  },
  { path: '*', element: <NotFound /> },
]);
