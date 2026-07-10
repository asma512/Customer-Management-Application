import { Link } from 'react-router-dom';
import type { Customer } from '../types/customer';

type Props = {
  customers: Customer[];
  onDelete: (customerId: number) => void;
};

const CustomerList = ({ customers, onDelete }: Props) => {
  if (customers.length === 0) {
    return <p>No customers found.</p>;
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'transparent' }}>
        <thead>
          <tr style={{ backgroundColor: 'var(--surface)', textAlign: 'left' }}>
            <th scope="col" style={{ padding: '0.75rem', borderBottom: '1px solid var(--border)' }}>Name</th>
            <th scope="col" style={{ padding: '0.75rem', borderBottom: '1px solid var(--border)' }}>Email</th>
            <th scope="col" style={{ padding: '0.75rem', borderBottom: '1px solid var(--border)' }}>Phone</th>
            <th scope="col" style={{ padding: '0.75rem', borderBottom: '1px solid var(--border)' }}>City</th>
            <th scope="col" style={{ padding: '0.75rem', borderBottom: '1px solid var(--border)' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id} style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '0.75rem' }}>{customer.name}</td>
              <td style={{ padding: '0.75rem' }}>{customer.email}</td>
              <td style={{ padding: '0.75rem' }}>{customer.phone}</td>
              <td style={{ padding: '0.75rem' }}>{customer.city}</td>
              <td style={{ padding: '0.75rem' }}>
                <Link
                  to={`/edit/${customer.id}`}
                  aria-label={`Edit ${customer.name}`}
                  style={{ marginRight: '0.75rem', color: 'var(--accent)', fontWeight: 700 }}
                >
                  Edit
                </Link>
                <button
                  type="button"
                  aria-label={`Delete ${customer.name}`}
                  onClick={() => onDelete(customer.id)}
                  style={{
                    backgroundColor: 'var(--danger)',
                    color: 'var(--danger-text)',
                    border: 'none',
                    padding: '0.5rem 0.9rem',
                    borderRadius: '0.375rem',
                    cursor: 'pointer',
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerList;
