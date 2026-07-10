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

    const nameValue = formData.name.trim();
    const nameRegex = /^[A-Za-z\s'-]+$/;

    if (!nameValue) {
      nextErrors.name = 'Name is required.';
    } else if (nameValue.length < 3) {
      nextErrors.name = 'Please enter a full name (minimum 3 characters).';
    } else if (!nameRegex.test(nameValue)) {
      nextErrors.name = 'Name should only contain letters, spaces, hyphens, or apostrophes.';
    }

    const emailValue = formData.email.trim();
    if (!emailValue) {
      nextErrors.email = 'Email is required.';
    } else if (!validateEmail(emailValue)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const phoneValue = formData.phone.trim();
    if (!phoneValue) {
      nextErrors.phone = 'Phone is required.';
    } else if (!/^\+?[0-9\s().-]{10,20}$/.test(phoneValue)) {
      nextErrors.phone = 'Please enter a valid phone number with at least 10 digits.';
    }

    const addressValue = formData.address.trim();
    if (!addressValue) {
      nextErrors.address = 'Address is required.';
    } else if (addressValue.length < 8) {
      nextErrors.address = 'Please enter a more complete address.';
    }

    const cityValue = formData.city.trim();
    if (!cityValue) {
      nextErrors.city = 'City is required.';
    } else if (!/^[A-Za-z\s'-]{2,50}$/.test(cityValue)) {
      nextErrors.city = 'Please enter a valid city name.';
    }

    const stateValue = formData.state.trim();
    if (!stateValue) {
      nextErrors.state = 'State is required.';
    } else if (!/^[A-Za-z\s'-]{2,50}$/.test(stateValue)) {
      nextErrors.state = 'Please enter a valid state name.';
    }

    const zipValue = formData.zip.trim();
    if (!zipValue) {
      nextErrors.zip = 'ZIP code is required.';
    } else if (!/^\d{5}(?:-\d{4})?$/.test(zipValue)) {
      nextErrors.zip = 'Please enter a valid ZIP code.';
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
    <form onSubmit={handleSubmit} className="customer-form" noValidate>
      <div className="form-field">
        <label htmlFor="customer-name">Name *</label>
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
          <p id="customer-name-error" role="alert" className="field-error">
            {errors.name}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="customer-email">Email *</label>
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
          <p id="customer-email-error" role="alert" className="field-error">
            {errors.email}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="customer-phone">Phone *</label>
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
          <p id="customer-phone-error" role="alert" className="field-error">
            {errors.phone}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="customer-address">Address</label>
        <input
          id="customer-address"
          type="text"
          name="address"
          value={formData.address}
          onChange={handleChange}
          aria-invalid={Boolean(errors.address)}
          aria-describedby={errors.address ? 'customer-address-error' : undefined}
          style={inputStyle('address')}
        />
        {errors.address && (
          <p id="customer-address-error" role="alert" className="field-error">
            {errors.address}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="customer-city">City</label>
        <input
          id="customer-city"
          type="text"
          name="city"
          value={formData.city}
          onChange={handleChange}
          aria-invalid={Boolean(errors.city)}
          aria-describedby={errors.city ? 'customer-city-error' : undefined}
          style={inputStyle('city')}
        />
        {errors.city && (
          <p id="customer-city-error" role="alert" className="field-error">
            {errors.city}
          </p>
        )}
      </div>

      <div className="field-row">
        <div className="form-field">
          <label htmlFor="customer-state">State</label>
          <input
            id="customer-state"
            type="text"
            name="state"
            value={formData.state}
            onChange={handleChange}
            aria-invalid={Boolean(errors.state)}
            aria-describedby={errors.state ? 'customer-state-error' : undefined}
            style={inputStyle('state')}
          />
          {errors.state && (
            <p id="customer-state-error" role="alert" className="field-error">
              {errors.state}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="customer-zip">ZIP Code</label>
          <input
            id="customer-zip"
            type="text"
            name="zip"
            value={formData.zip}
            onChange={handleChange}
            aria-invalid={Boolean(errors.zip)}
            aria-describedby={errors.zip ? 'customer-zip-error' : undefined}
            style={inputStyle('zip')}
          />
          {errors.zip && (
            <p id="customer-zip-error" role="alert" className="field-error">
              {errors.zip}
            </p>
          )}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" disabled={isSubmitting} className="btn-primary">
          {isSubmitting ? 'Saving...' : isEditMode ? 'Update Customer' : 'Add Customer'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default CustomerForm;
