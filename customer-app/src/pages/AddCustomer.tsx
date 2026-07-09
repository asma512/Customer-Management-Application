import { useNavigate } from 'react-router-dom';
import CustomerForm from '../components/CustomerForm';
import { useCustomerContext } from '../hooks/useCustomerContext';

const AddCustomer = () => {
  const { addCustomer, isLoading, error } = useCustomerContext();
  const navigate = useNavigate();

  const handleSubmit = async (customerData: Parameters<typeof addCustomer>[0]) => {
    const created = await addCustomer(customerData);
    if (created) {
      navigate('/');
    }
  };

  if (isLoading) {
    return <p>Loading customers...</p>;
  }

  return (
    <section>
      <h1>Add Customer</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <CustomerForm onSubmit={handleSubmit} onCancel={() => navigate('/')} />
    </section>
  );
};

export default AddCustomer;