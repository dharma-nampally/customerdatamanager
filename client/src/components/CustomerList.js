import React from 'react';
import { Link } from 'react-router-dom';

const CustomerList = ({ 
  customers, 
  loading, 
  onDelete, 
  onSort, 
  sortBy, 
  sortOrder, 
  total 
}) => {
  if (loading) {
    return (
      <div className="loading">
        <p>Loading customers...</p>
      </div>
    );
  }

  if (customers.length === 0) {
    return (
      <div className="card text-center">
        <h3>No customers found</h3>
        <p>Try adjusting your search criteria or add a new customer.</p>
        <Link to="/customers/new" className="btn btn-primary">
          Add First Customer
        </Link>
      </div>
    );
  }

  const getSortIcon = (field) => {
    if (sortBy !== field) return '↕️';
    return sortOrder === 'ASC' ? '↑' : '↓';
  };

  return (
    <div className="table-container">
      <div className="card-header">
        <h3>Customers ({total} total)</h3>
      </div>
      
      <table className="table">
        <thead>
          <tr>
            <th 
              onClick={() => onSort('first_name')}
              style={{ cursor: 'pointer' }}
            >
              Name {getSortIcon('first_name')}
            </th>
            <th 
              onClick={() => onSort('phone_number')}
              style={{ cursor: 'pointer' }}
            >
              Phone {getSortIcon('phone_number')}
            </th>
            <th>Addresses</th>
            <th 
              onClick={() => onSort('created_at')}
              style={{ cursor: 'pointer' }}
            >
              Created {getSortIcon('created_at')}
            </th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map(customer => (
            <tr key={customer.id}>
              <td>
                <Link 
                  to={`/customers/${customer.id}`}
                  style={{ 
                    textDecoration: 'none', 
                    color: '#667eea',
                    fontWeight: '500'
                  }}
                >
                  {customer.first_name} {customer.last_name}
                </Link>
                {customer.has_single_address && (
                  <span className="single-address-badge">
                    Single Address
                  </span>
                )}
              </td>
              <td>{customer.phone_number}</td>
              <td>
                <span className="d-flex align-center">
                  {customer.address_count} address{customer.address_count !== 1 ? 'es' : ''}
                </span>
              </td>
              <td>
                {new Date(customer.created_at).toLocaleDateString()}
              </td>
              <td>
                <div className="d-flex gap-1">
                  <Link 
                    to={`/customers/${customer.id}`}
                    className="btn btn-sm btn-primary"
                  >
                    View
                  </Link>
                  <Link 
                    to={`/customers/${customer.id}/edit`}
                    className="btn btn-sm btn-secondary"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => onDelete(customer.id)}
                    className="btn btn-sm btn-danger"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerList;

