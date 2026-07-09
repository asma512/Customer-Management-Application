import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ErrorBoundary from './components/ErrorBoundary';
import CustomerList from './pages/CustomerList';
import AddCustomer from './pages/AddCustomer';
import EditCustomer from './pages/EditCustomer';
import { CustomerProvider } from './context/CustomerContext';

function App() {
  return (
    <HashRouter>
      <CustomerProvider>
        <Layout>
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<CustomerList />} />
              <Route path="/add" element={<AddCustomer />} />
              <Route path="/edit/:id" element={<EditCustomer />} />
            </Routes>
          </ErrorBoundary>
        </Layout>
      </CustomerProvider>
    </HashRouter>
  );
}

export default App;