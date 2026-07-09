import { useCustomerContext } from '../hooks/useCustomerContext';
import CustomerListComponent from '../components/CustomerList';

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
      </div>

      {isLoading && <p>Loading customers...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!isLoading && !error && <CustomerListComponent customers={customers} onDelete={handleDelete} />}
    </section>
  );
};

export default CustomerList;