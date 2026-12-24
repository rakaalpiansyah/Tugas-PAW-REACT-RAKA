import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('menu and cart agree when a customer changes quantities', async () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: 'View Our Menu' }));
  const buttons = await screen.findAllByRole('button', { name: 'Add to Cart' });
  fireEvent.click(buttons[0]);
  fireEvent.click(buttons[1]);
  fireEvent.click(screen.getByRole('link', { name: /Keranjang 2/ }));
  expect(screen.getByText('Total: Rp 55.000')).toBeInTheDocument();

  const decrease = screen.getByRole('button', { name: 'Kurangi Espresso' });
  expect(decrease).toBeDisabled();
  fireEvent.click(screen.getByRole('button', { name: 'Tambah Espresso' }));
  expect(screen.getByText('Total: Rp 80.000')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Keranjang 3/ })).toBeInTheDocument();
  fireEvent.click(decrease);
  expect(decrease).toBeDisabled();
  expect(screen.getByText('Total: Rp 55.000')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Hapus Espresso' }));
  expect(screen.getByText('Total: Rp 30.000')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Hapus Caffe Latte' }));
  expect(screen.getByText('Keranjang Anda masih kosong.')).toBeInTheDocument();
});
