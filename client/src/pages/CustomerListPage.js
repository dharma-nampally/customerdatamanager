import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { customerAPI, handleApiError } from '../utils/api';
import CustomerList from '../components/CustomerList';

const CustomerListPage = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  
  // Search and filter states
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pinCode, setPinCode] = useState('');
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [limit] = useState(10);
  
  // Sorting states
  const [sortBy, setSortBy] = useState('created_at');
  const [sortOrder, setSortOrder] = useState('DESC');

  // Fetch customers
  const fetchCustomers = async (page = 1) => {
    try {
      setLoading(true);
      setError(null);
      
      const params = {
        page,
        limit,
        sortBy,
        sortOrder,
        ...(search && { search }),
        ...(city && { city }),
        ...(state && { state }),
        ...(pinCode && { pin_code: pinCode })
      };

      const response = await customerAPI.getCustomers(params);
      const { customers: fetchedCustomers, pagination } = response.data;
      
      setCustomers(fetchedCustomers);
      setCurrentPage(pagination.page);
      setTotalPages(pagination.pages);
      setTotal(pagination.total);
    } catch (err) {
      const errorInfo = handleApiError(err);
      setError(errorInfo.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle search and filters
  const handleSearch = () => {
    setCurrentPage(1);
    fetchCustomers(1);
  };

  const handleClearFilters = () => {
    setSearch('');
    setCity('');
    setState('');
    setPinCode('');
    setCurrentPage(1);
    setSortBy('created_at');
    setSortOrder('DESC');
    fetchCustomers(1);
  };

  // Handle pagination
  const handlePageChange = (page) => {
    setCurrentPage(page);
    fetchCustomers(page);
  };

  // Handle sorting
  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'ASC' ? 'DESC' : 'ASC');
    } else {
      setSortBy(field);
      setSortOrder('ASC');
    }
    setCurrentPage(1);
    fetchCustomers(1);
  };

  // Handle customer deletion
  const handleDeleteCustomer = async (customerId) => {
    if (!window.confirm('Are you sure you want to delete this customer? This will also delete all associated addresses.')) {
      return;
    }

    try {
      await customerAPI.deleteCustomer(customerId);
      setSuccess('Customer deleted successfully');
      setError(null);
      fetchCustomers(currentPage);
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      const errorInfo = handleApiError(err);
      setError(errorInfo.message);
    }
  };

  // Load customers on component mount and when dependencies change
  useEffect(() => {
    fetchCustomers(currentPage);
  }, [sortBy, sortOrder]);

  return (
    <div>
      <div className="d-flex justify-between align-center mb-3">
        <h2>Customer Management</h2>
        <Link to="/customers/new" className="btn btn-primary">
          Add New Customer
        </Link>
      </div>

      {success && (
        <div className="alert alert-success">
          {success}
        </div>
      )}

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {/* Search and Filters */}
      <div className="search-filters">
        <div className="filter-row">
          <div className="filter-group">
            <label htmlFor="search">Search</label>
            <input
              type="text"
              id="search"
              placeholder="Search by name, phone, or address..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          
          <div className="filter-group">
            <label htmlFor="city">City</label>
            <input
              type="text"
              id="city"
              placeholder="Filter by city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
          
          <div className="filter-group">
            <label htmlFor="state">State</label>
            <input
              type="text"
              id="state"
              placeholder="Filter by state"
              value={state}
              onChange={(e) => setState(e.target.value)}
            />
          </div>
          
          <div className="filter-group">
            <label htmlFor="pinCode">Pin Code</label>
            <input
              type="text"
              id="pinCode"
              placeholder="Filter by pin code"
              value={pinCode}
              onChange={(e) => setPinCode(e.target.value)}
            />
          </div>
        </div>
        
        <div className="filter-actions">
          <button 
            className="btn btn-primary" 
            onClick={handleSearch}
            disabled={loading}
          >
            Search
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={handleClearFilters}
            disabled={loading}
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Customer List */}
      <CustomerList
        customers={customers}
        loading={loading}
        onDelete={handleDeleteCustomer}
        onSort={handleSort}
        sortBy={sortBy}
        sortOrder={sortOrder}
        total={total}
      />

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1 || loading}
          >
            Previous
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              disabled={loading}
              className={currentPage === page ? 'active' : ''}
            >
              {page}
            </button>
          ))}
          
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages || loading}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default CustomerListPage;

