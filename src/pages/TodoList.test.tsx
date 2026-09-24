import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { TodoList } from './TodoList';

test('renders without crashing', () => {
  render(
    <MemoryRouter>
      <TodoList />
    </MemoryRouter>,
  );
});
