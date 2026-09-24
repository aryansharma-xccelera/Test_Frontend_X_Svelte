import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AddTodo } from './AddTodo';

test('renders without crashing', () => {
  render(
    <MemoryRouter>
      <AddTodo />
    </MemoryRouter>,
  );
});
