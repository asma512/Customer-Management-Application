import { useContext } from 'react';
import { useCustomerContext as useContextFromProvider } from '../context/CustomerContext';

export const useCustomerContext = () => useContextFromProvider();
