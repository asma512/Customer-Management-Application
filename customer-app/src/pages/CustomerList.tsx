import { Link } from 'react-router-dom';
import { useCustomerContext } from '../hooks/useCustomerContext';

const CustomerList = () => {
  const { customers, isLoading, error, deleteCustomer } = useCustomerContext();

  const handleDelete = async (customerId: number) => {
    if (!window.confirm('Delete this customer?')) {
      return;
    }

    await deleteCustomer(customerId);
  };

  return (
    <section>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1>Customers</h1>
        <Link
          to="/add"
          style={{
            backgroundColor: '#2563eb',
            color: '#ffffff',
            padding: '0.75rem 1.2rem',
            borderRadius: '0.5rem',
            textDecoration: 'none',
            fontWeight: 700,
          }}
        >
          Add Customer
        </Link>
      </div>

      {isLoading && <p>Loading customers...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!isLoading && !error && customers.length === 0 && <p>No customers found.</p>}

      {!isLoading && !error && customers.length > 0 && (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#e5e7eb', textAlign: 'left' }}>
                <th style={{ padding: '0.75rem', borderBottom: '1px solid #d1d5db' }}>Name</th>
                <th style={{ padding: '0.75rem', borderBottom: '1px solid #d1d5db' }}>Email</th>
                <th style={{ padding: '0.75rem', borderBottom: '1px solid #d1d5db' }}>Phone</th>
                <th style={{ padding: '0.75rem', borderBottom: '1px solid #d1d5db' }}>City</th>
                <th style={{ padding: '0.75rem', borderBottom: '1px solid #d1d5db' }}>State</th>
                <th style={{ padding: '0.75rem', borderBottom: '1px solid #d1d5db' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '0.75rem' }}>{customer.name}</td>
                  <td style={{ padding: '0.75rem' }}>{customer.email}</td>
                  <td style={{ padding: '0.75rem' }}>{customer.phone}</td>
                  <td style={{ padding: '0.75rem' }}>{customer.city}</td>
                  <td style={{ padding: '0.75rem' }}>{customer.state}</td>
                  <td style={{ padding: '0.75rem' }}>
                    <Link to={`/edit/${customer.id}`} style={{ marginRight: '0.75rem', color: '#2563eb', fontWeight: 700 }}>
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => void handleDelete(customer.id)}
                      style={{
                        backgroundColor: '#ef4444',
                        color: '#ffffff',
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
      )}
    </section>
  );
};

export default CustomerList;