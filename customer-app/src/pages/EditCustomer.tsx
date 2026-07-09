import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import CustomerForm from '../components/CustomerForm';
import { useCustomerContext } from '../hooks/useCustomerContext';

const EditCustomer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { customers, updateCustomer, isLoading, error } = useCustomerContext();
  const numericId = Number(id);

  const customer = useMemo(
    () => customers.find((item) => item.id === numericId),
    [customers, numericId],
  );

  if (!id || Number.isNaN(numericId)) {
    return <p>Invalid customer ID.</p>;
  }

  if (isLoading) {
    return <p>Loading customer...</p>;
  }

  if (error) {
    return <p style={{ color: 'red' }}>{error}</p>;
  }

  if (!customer) {
    return <p>Customer not found.</p>;
  }

  const handleSubmit = async (customerData: Parameters<typeof updateCustomer>[1]) => {
    const updated = await updateCustomer(numericId, customerData);
    if (updated) {
      navigate('/');
    }
  };

  return (
    <section>
      <h1>Edit Customer</h1>
      <CustomerForm initialData={customer} onSubmit={handleSubmit} onCancel={() => navigate('/')} />
    </section>
  );
};

export default EditCustomer;