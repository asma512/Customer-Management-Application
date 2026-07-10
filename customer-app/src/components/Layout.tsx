import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

const STORAGE_KEY = 'customer-manager-theme';

type ThemeMode = 'light' | 'dark';

const Layout = ({ children }: LayoutProps) => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') {
      return 'light';
    }

    const storedTheme = window.localStorage.getItem(STORAGE_KEY);
    if (storedTheme === 'light' || storedTheme === 'dark') {
      return storedTheme;
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'));
  };

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif' }}>
      <header className="app-header">
        <div className="app-branding">
          <h1>Customer Manager</h1>
          <nav className="app-nav">
            <Link to="/">Customers</Link>
            <Link to="/add">Add Customer</Link>
          </nav>
        </div>

        <button type="button" className="theme-toggle" onClick={toggleTheme}>
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
      </header>

      <main className="app-main">
        {children}
      </main>
    </div>
  );
};

export default Layout;