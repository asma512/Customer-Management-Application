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
    border: errors[field] ? '1px solid var(--danger)' : '1px solid var(--input-border)',
    backgroundColor: 'var(--input-bg)',
    color: 'var(--input-text)',
  });

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem', maxWidth: '700px' }}>
      <label htmlFor="customer-name">Name</label>
      <input
        id="customer-name"
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        aria-invalid={Boolean(errors.name)}
        aria-describedby={errors.name ? 'customer-name-error' : undefined}
        style={inputStyle('name')}
      />
      {errors.name && (
        <p id="customer-name-error" role="alert" style={{ color: 'var(--danger)', margin: '0.25rem 0 0' }}>
          Error: {errors.name}
        </p>
      )}

      <label htmlFor="customer-email">Email</label>
      <input
        id="customer-email"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        aria-invalid={Boolean(errors.email)}
        aria-describedby={errors.email ? 'customer-email-error' : undefined}
        style={inputStyle('email')}
      />
      {errors.email && (
        <p id="customer-email-error" role="alert" style={{ color: 'var(--danger)', margin: '0.25rem 0 0' }}>
          Error: {errors.email}
        </p>
      )}

      <label htmlFor="customer-phone">Phone</label>
      <input
        id="customer-phone"
        type="tel"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        aria-invalid={Boolean(errors.phone)}
        aria-describedby={errors.phone ? 'customer-phone-error' : undefined}
        style={inputStyle('phone')}
      />
      {errors.phone && (
        <p id="customer-phone-error" role="alert" style={{ color: 'var(--danger)', margin: '0.25rem 0 0' }}>
          Error: {errors.phone}
        </p>
      )}

      <label htmlFor="customer-address">Address</label>
      <input
        id="customer-address"
        type="text"
        name="address"
        value={formData.address}
        onChange={handleChange}
        style={inputStyle('address')}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <label htmlFor="customer-city">City</label>
        <input
          id="customer-city"
          type="text"
          name="city"
          value={formData.city}
          onChange={handleChange}
          style={inputStyle('city')}
        />

        <label htmlFor="customer-state">State</label>
        <input
          id="customer-state"
          type="text"
          name="state"
          value={formData.state}
          onChange={handleChange}
          style={inputStyle('state')}
        />
      </div>

      <label htmlFor="customer-zip">ZIP Code</label>
      <input
        id="customer-zip"
        type="text"
        name="zip"
        value={formData.zip}
        onChange={handleChange}
        style={inputStyle('zip')}
      />

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            backgroundColor: 'var(--accent)',
            color: 'var(--accent-contrast)',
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
              backgroundColor: 'var(--button-secondary-bg)',
              color: 'var(--button-secondary-text)',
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
