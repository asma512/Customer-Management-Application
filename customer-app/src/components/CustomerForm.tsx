import { useEffect, useState, type FormEvent } from 'react';
import type { CustomerFormData } from '../types/customer';

type CustomerFormErrors = Partial<Record<keyof CustomerFormData, string>>;

interface CustomerFormProps {
  initialData?: CustomerFormData;
  onSubmit: (data: CustomerFormData) => Promise<void>;
  onCancel?: () => void;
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

const validateEmail = (value: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
};

const CustomerForm = ({ initialData, onSubmit, onCancel }: CustomerFormProps) => {
  const [formData, setFormData] = useState<CustomerFormData>(initialData ?? emptyForm);
  const [errors, setErrors] = useState<CustomerFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEditMode = Boolean(initialData);

  useEffect(() => {
    setFormData(initialData ?? emptyForm);
    setErrors({});
  }, [initialData]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target as { name: keyof CustomerFormData; value: string };

    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const validate = () => {
    const nextErrors: CustomerFormErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'Name is required.';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!validateEmail(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = 'Phone is required.';
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle = (field: keyof CustomerFormData) => ({
    width: '100%',
    padding: '0.75rem',
    marginTop: '0.3rem',
    borderRadius: '0.375rem',
    border: errors[field] ? '1px solid #ef4444' : '1px solid #d1d5db',
  });

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem', maxWidth: '700px' }}>
      <label>
        Name
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          style={inputStyle('name')}
        />
        {errors.name && <p style={{ color: '#b91c1c', margin: '0.25rem 0 0' }}>{errors.name}</p>}
      </label>

      <label>
        Email
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          style={inputStyle('email')}
        />
        {errors.email && <p style={{ color: '#b91c1c', margin: '0.25rem 0 0' }}>{errors.email}</p>}
      </label>

      <label>
        Phone
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          style={inputStyle('phone')}
        />
        {errors.phone && <p style={{ color: '#b91c1c', margin: '0.25rem 0 0' }}>{errors.phone}</p>}
      </label>

      <label>
        Address
        <input
          type="text"
          name="address"
          value={formData.address}
          onChange={handleChange}
          style={inputStyle('address')}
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
            style={inputStyle('city')}
          />
        </label>

        <label>
          State
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleChange}
            style={inputStyle('state')}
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
          style={inputStyle('zip')}
        />
      </label>

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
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
          {isSubmitting ? 'Saving...' : isEditMode ? 'Update Customer' : 'Add Customer'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            style={{
              backgroundColor: '#6b7280',
              color: '#fff',
              border: 'none',
              padding: '0.9rem 1.4rem',
              borderRadius: '0.5rem',
              cursor: 'pointer',
            }}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default CustomerForm;
