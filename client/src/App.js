import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import CustomerListPage from './pages/CustomerListPage';
import CustomerDetailPage from './pages/CustomerDetailPage';
import CustomerFormPage from './pages/CustomerFormPage';

function App() {
  const location = useLocation();

  return (
    <div className="App">
      <header className="header">
        <div className="container">
          <h1>Customer & Address Management</h1>
        </div>
      </header>

      <nav className="nav">
        <div className="container">
          <ul className="nav-list">
            <li>
              <Link 
                to="/customers" 
                className={`nav-link ${location.pathname === '/customers' ? 'active' : ''}`}
              >
                All Customers
              </Link>
            </li>
            <li>
              <Link 
                to="/customers/new" 
                className={`nav-link ${location.pathname === '/customers/new' ? 'active' : ''}`}
              >
                Add Customer
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<CustomerListPage />} />
          <Route path="/customers" element={<CustomerListPage />} />
          <Route path="/customers/new" element={<CustomerFormPage />} />
          <Route path="/customers/:id" element={<CustomerDetailPage />} />
          <Route path="/customers/:id/edit" element={<CustomerFormPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

