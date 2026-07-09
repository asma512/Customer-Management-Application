import { useEffect, useState, type FormEvent } from 'react';
import type { CustomerFormData } from '../types/customer';

interface CustomerFormProps {
  initialValues?: CustomerFormData;
  onSubmit: (data: CustomerFormData) => Promise<void>;
  submitLabel: string;
}

const emptyForm: CustomerFormData = {
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  zip: '',
};

const CustomerForm = ({ initialValues = emptyForm, onSubmit, submitLabel }: CustomerFormProps) => {
  const [formData, setFormData] = useState<CustomerFormData>(initialValues);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    setFormData(initialValues);
  }, [initialValues]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setIsSubmitting(true);

    try {
      await onSubmit(formData);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Failed to submit customer');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem', maxWidth: '700px' }}>
      {formError && (
        <div style={{ color: 'red', background: '#fee2e2', padding: '0.75rem', borderRadius: '0.5rem' }}>
          {formError}
        </div>
      )}

      <label>
        Name
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          style={{ width: '100%', padding: '0.75rem', marginTop: '0.3rem' }}
        />
      </label>

      <label>
        Email
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          style={{ width: '100%', padding: '0.75rem', marginTop: '0.3rem' }}
        />
      </label>

      <label>
        Phone
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
          style={{ width: '100%', padding: '0.75rem', marginTop: '0.3rem' }}
        />
      </label>

      <label>
        Address
        <input
          type="text"
          name="address"
          value={formData.address}
          onChange={handleChange}
          required
          style={{ width: '100%', padding: '0.75rem', marginTop: '0.3rem' }}
        />
      </label>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <label>
          City
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '0.75rem', marginTop: '0.3rem' }}
          />
        </label>

        <label>
          State
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '0.75rem', marginTop: '0.3rem' }}
          />
        </label>
      </div>

      <label>
        ZIP Code
        <input
          type="text"
          name="zip"
          value={formData.zip}
          onChange={handleChange}
          required
          style={{ width: '100%', padding: '0.75rem', marginTop: '0.3rem' }}
        />
      </label>

      <button
        type="submit"
        disabled={isSubmitting}
        style={{
          backgroundColor: '#2563eb',
          color: '#fff',
          border: 'none',
          padding: '0.9rem 1.4rem',
          borderRadius: '0.5rem',
          cursor: isSubmitting ? 'not-allowed' : 'pointer',
          fontWeight: 700,
        }}
      >
        {isSubmitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
};

export default CustomerForm;
