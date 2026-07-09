import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif' }}>
      {/* Navigation Bar */}
      <header style={{
        backgroundColor: '#2563eb',
        color: '#ffffff',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Customer Manager</h1>
        <nav>
          <Link 
            to="/" 
            style={{ color: '#ffffff', marginRight: '1.5rem', textDecoration: 'none', fontWeight: 'bold' }}
          >
            Customers
          </Link>
          <Link 
            to="/add" 
            style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 'bold' }}
          >
            Add Customer
          </Link>
        </nav>
      </header>

      {/* Main Content Area */}
      <main style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '2rem 1rem' 
      }}>
        {children}
      </main>
    </div>
  );
};

export default Layout;