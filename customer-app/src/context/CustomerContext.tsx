import { createContext, useContext, type ReactNode } from 'react';
import useCustomerApi from '../hooks/useCustomerApi';

type CustomerContextValue = ReturnType<typeof useCustomerApi>;

const CustomerContext = createContext<CustomerContextValue | undefined>(undefined);

export const CustomerProvider = ({ children }: { children: ReactNode }) => {
  const api = useCustomerApi();

  return <CustomerContext.Provider value={api}>{children}</CustomerContext.Provider>;
};

export const useCustomerContext = () => {
  const context = useContext(CustomerContext);
  if (!context) {
    throw new Error('useCustomerContext must be used within a CustomerProvider');
  }
  return context;
};
