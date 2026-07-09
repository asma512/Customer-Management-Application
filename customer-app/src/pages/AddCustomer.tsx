import { useNavigate } from 'react-router-dom';
import CustomerForm from '../components/CustomerForm';
import { useCustomerContext } from '../hooks/useCustomerContext';

const AddCustomer = () => {
  const { addCustomer } = useCustomerContext();
  const navigate = useNavigate();

  const handleSubmit = async (customerData: Parameters<typeof addCustomer>[0]) => {
    const created = await addCustomer(customerData);
    if (created) {
      navigate('/');
    }
  };

  return (
    <section>
      <h1>Add Customer</h1>
      <CustomerForm onSubmit={handleSubmit} submitLabel="Create customer" />
    </section>
  );
};

export default AddCustomer;