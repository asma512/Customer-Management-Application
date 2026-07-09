/// <reference types="vitest" />
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import CustomerList from '../components/CustomerList';

describe('CustomerList', () => {
  const customers = [
    {
      id: 1,
      name: 'Alice Smith',
      email: 'alice@example.com',
      phone: '555-0101',
      address: '123 Main St',
      city: 'Springfield',
      state: 'IL',
      zip: '62704',
    },
    {
      id: 2,
      name: 'Bob Johnson',
      email: 'bob@example.com',
      phone: '555-0102',
      address: '456 Oak Ave',
      city: 'Chicago',
      state: 'IL',
      zip: '60606',
    },
  ];

  it('renders customer names', () => {
    render(
      <MemoryRouter>
        <CustomerList customers={customers} onDelete={vi.fn()} />
      </MemoryRouter>,
    );

    expect(screen.getByText('Alice Smith')).toBeInTheDocument();
    expect(screen.getByText('Bob Johnson')).toBeInTheDocument();
  });

  it('shows empty state when no customers exist', () => {
    render(
      <MemoryRouter>
        <CustomerList customers={[]} onDelete={vi.fn()} />
      </MemoryRouter>,
    );

    expect(screen.getByText(/no customers found/i)).toBeInTheDocument();
  });

  it('calls onDelete with the correct customer id when Delete is clicked', async () => {
    const onDelete = vi.fn();
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <CustomerList customers={customers} onDelete={onDelete} />
      </MemoryRouter>,
    );

    await user.click(screen.getAllByRole('button', { name: /delete/i })[0]);

    expect(onDelete).toHaveBeenCalledWith(1);
  });

  it('renders Edit links with the correct route for each customer', () => {
    render(
      <MemoryRouter>
        <CustomerList customers={customers} onDelete={vi.fn()} />
      </MemoryRouter>,
    );

    const editLinks = screen.getAllByRole('link', { name: /edit/i });
    expect(editLinks).toHaveLength(2);
    expect(editLinks[0]).toHaveAttribute('href', '/edit/1');
    expect(editLinks[1]).toHaveAttribute('href', '/edit/2');
  });
});
