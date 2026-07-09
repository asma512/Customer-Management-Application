import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Customer, CustomerFormData } from '../types/customer';

interface CustomerContextValue {
  customers: Customer[];
  isLoading: boolean;
  error: string | null;
  fetchCustomers: () => Promise<void>;
  addCustomer: (customer: CustomerFormData) => Promise<Customer | null>;
  updateCustomer: (id: number, customer: CustomerFormData) => Promise<Customer | null>;
  deleteCustomer: (id: number) => Promise<boolean>;
}

const CustomerContext = createContext<CustomerContextValue | undefined>(undefined);

const apiUrl = '/api/customers';

export const CustomerProvider = ({ children }: { children: ReactNode }) => {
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
      setError(err instanceof Error ? err.message : 'Unknown error while loading customers');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void fetchCustomers();
  }, []);

  const addCustomer = async (customer: CustomerFormData) => {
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
      setCustomers((prev) => [...prev, newCustomer]);
      return newCustomer;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error while creating customer');
      return null;
    }
  };

  const updateCustomer = async (id: number, customer: CustomerFormData) => {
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
      setCustomers((prev) => prev.map((item) => (item.id === id ? updatedCustomer : item)));
      return updatedCustomer;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error while updating customer');
      return null;
    }
  };

  const deleteCustomer = async (id: number) => {
    try {
      const response = await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
      if (!response.ok) {
        throw new Error('Failed to delete customer');
      }

      setCustomers((prev) => prev.filter((item) => item.id !== id));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error while deleting customer');
      return false;
    }
  };

  return (
    <CustomerContext.Provider
      value={{
        customers,
        isLoading,
        error,
        fetchCustomers,
        addCustomer,
        updateCustomer,
        deleteCustomer,
      }}
    >
      {children}
    </CustomerContext.Provider>
  );
};

export const useCustomerContext = () => {
  const context = useContext(CustomerContext);
  if (!context) {
    throw new Error('useCustomerContext must be used within a CustomerProvider');
  }
  return context;
};
