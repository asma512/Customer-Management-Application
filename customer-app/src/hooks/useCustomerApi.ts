import { useEffect, useState } from 'react';
import type { Customer, CustomerFormData } from '../types/customer';

const apiUrl = '/api/customers';

const getErrorMessage = (error: unknown) =>
  error instanceof Error ? error.message : 'Unknown server error';

export interface UseCustomerApiResult {
  customers: Customer[];
  isLoading: boolean;
  error: string | null;
  fetchCustomers: () => Promise<void>;
  addCustomer: (customer: CustomerFormData) => Promise<Customer | null>;
  updateCustomer: (id: number, customer: CustomerFormData) => Promise<Customer | null>;
  deleteCustomer: (id: number) => Promise<boolean>;
}

const useCustomerApi = (): UseCustomerApiResult => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCustomers = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(apiUrl);
      if (!response.ok) {
        throw new Error('Unable to load customers from the API');
      }

      const data: Customer[] = await response.json();
      setCustomers(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void fetchCustomers();
  }, []);

  const addCustomer = async (customer: CustomerFormData) => {
    setError(null);

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(customer),
      });

      if (!response.ok) {
        throw new Error('Failed to create customer');
      }

      const newCustomer: Customer = await response.json();
      await fetchCustomers();
      return newCustomer;
    } catch (err) {
      setError(getErrorMessage(err));
      return null;
    }
  };

  const updateCustomer = async (id: number, customer: CustomerFormData) => {
    setError(null);

    try {
      const response = await fetch(`${apiUrl}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(customer),
      });

      if (!response.ok) {
        throw new Error('Failed to update customer');
      }

      const updatedCustomer: Customer = await response.json();
      await fetchCustomers();
      return updatedCustomer;
    } catch (err) {
      setError(getErrorMessage(err));
      return null;
    }
  };

  const deleteCustomer = async (id: number) => {
    setError(null);

    try {
      const response = await fetch(`${apiUrl}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete customer');
      }

      await fetchCustomers();
      return true;
    } catch (err) {
      setError(getErrorMessage(err));
      return false;
    }
  };

  return {
    customers,
    isLoading,
    error,
    fetchCustomers,
    addCustomer,
    updateCustomer,
    deleteCustomer,
  };
};

export default useCustomerApi;
