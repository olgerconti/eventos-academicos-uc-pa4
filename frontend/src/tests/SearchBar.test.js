import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SearchBar from '../components/SearchBar';

describe('SearchBar Component', () => {
  test('permite escribir un término y ejecuta onSearch al enviar', async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    const onSearch = jest.fn();
    const onClear = jest.fn();

    render(
      <SearchBar value="React" onChange={onChange} onSearch={onSearch} onClear={onClear} />
    );

    const input = screen.getByLabelText(/Buscar eventos/i);
    await user.type(input, '!');
    expect(onChange).toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: /Buscar/i }));
    expect(onSearch).toHaveBeenCalledWith('React');

    await user.click(screen.getByRole('button', { name: /Limpiar/i }));
    expect(onClear).toHaveBeenCalledTimes(1);
  });
});