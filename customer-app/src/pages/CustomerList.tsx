import { useMemo, useState } from 'react';
import { useCustomerContext } from '../hooks/useCustomerContext';
import CustomerListComponent from '../components/CustomerList';

const CustomerList = () => {
  const { customers, isLoading, error, deleteCustomer } = useCustomerContext();
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCustomers = useMemo(() => {
    if (!normalizedQuery) {
      return customers;
    }

    return customers.filter((customer) => {
      const searchable = [customer.name, customer.email, customer.city].join(' ').toLowerCase();
      return normalizedQuery
        .split(/\s+/)
        .every((term) => searchable.includes(term));
    });
  }, [customers, normalizedQuery]);

  const handleDelete = async (customerId: number) => {
    if (!window.confirm('Delete this customer?')) {
      return;
    }

    await deleteCustomer(customerId);
  };

  const clearQuery = () => setQuery('');

  return (
    <section>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <h1>Customers</h1>
          <p style={{ margin: 0, color: 'var(--text)' }}>
            Showing {filteredCustomers.length} of {customers.length} customers
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', maxWidth: '560px' }}>
          <label htmlFor="customer-search" style={{ position: 'absolute', width: '1px', height: '1px', padding: 0, overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: 0 }}>
            Search customers
          </label>
          <input
            id="customer-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, email, or city"
            style={{
              flex: 1,
              padding: '0.85rem 1rem',
              borderRadius: '0.75rem',
              border: '1px solid var(--border)',
              background: 'var(--input-bg)',
              color: 'var(--input-text)',
            }}
          />
          {query && (
            <button
              type="button"
              onClick={clearQuery}
              aria-label="Clear search"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--text)',
                padding: '0.85rem 1rem',
                borderRadius: '0.75rem',
                cursor: 'pointer',
              }}
            >
              ×
            </button>
          )}
        </div>
      </div>

      {isLoading && <p>Loading customers...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!isLoading && !error && (
        <CustomerListComponent customers={filteredCustomers} onDelete={handleDelete} />
      )}
    </section>
  );
};

export default CustomerList;