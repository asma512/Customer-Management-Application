/// <reference types="vitest" />
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import CustomerForm from '../components/CustomerForm';

describe('CustomerForm', () => {
  it('shows validation errors when submitting an empty form', async () => {
    const onSubmit = vi.fn(() => Promise.resolve());
    const user = userEvent.setup();

    render(<CustomerForm onSubmit={onSubmit} />);

    await user.click(screen.getByRole('button', { name: /add customer/i }));

    expect(await screen.findByText(/name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/email is required/i)).toBeInTheDocument();
    expect(screen.getByText(/phone is required/i)).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('calls onSubmit with valid form data', async () => {
    const onSubmit = vi.fn(() => Promise.resolve());
    const user = userEvent.setup();

    render(<CustomerForm onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText(/name/i), 'Charlie Brown');
    await user.type(screen.getByLabelText(/email/i), 'charlie.brown@example.com');
    await user.type(screen.getByLabelText(/phone/i), '555-0103');
    await user.type(screen.getByLabelText(/address/i), '789 Elm St');
    await user.type(screen.getByLabelText(/city/i), 'Peanuts');
    await user.type(screen.getByLabelText(/state/i), 'CA');
    await user.type(screen.getByLabelText(/zip code/i), '90210');

    await user.click(screen.getByRole('button', { name: /add customer/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        name: 'Charlie Brown',
        email: 'charlie.brown@example.com',
        phone: '555-0103',
        address: '789 Elm St',
        city: 'Peanuts',
        state: 'CA',
        zip: '90210',
      });
    });
  });

  it('calls onCancel when Cancel is clicked', async () => {
    const onSubmit = vi.fn(() => Promise.resolve());
    const onCancel = vi.fn();
    const user = userEvent.setup();

    render(<CustomerForm onSubmit={onSubmit} onCancel={onCancel} />);

    await user.click(screen.getByRole('button', { name: /cancel/i }));

    expect(onCancel).toHaveBeenCalled();
  });

  it('pre-fills input fields when initialData is provided', () => {
    const initialData = {
      name: 'Dana Scully',
      email: 'dana.scully@example.com',
      phone: '555-0104',
      address: '321 FBI Lane',
      city: 'Washington',
      state: 'DC',
      zip: '20500',
    };

    render(<CustomerForm onSubmit={vi.fn()} initialData={initialData} />);

    expect(screen.getByLabelText(/name/i)).toHaveValue('Dana Scully');
    expect(screen.getByLabelText(/email/i)).toHaveValue('dana.scully@example.com');
    expect(screen.getByLabelText(/phone/i)).toHaveValue('555-0104');
    expect(screen.getByLabelText(/address/i)).toHaveValue('321 FBI Lane');
    expect(screen.getByLabelText(/city/i)).toHaveValue('Washington');
    expect(screen.getByLabelText(/state/i)).toHaveValue('DC');
    expect(screen.getByLabelText(/zip code/i)).toHaveValue('20500');
    expect(screen.getByRole('button', { name: /update customer/i })).toBeInTheDocument();
  });
});
