import React, { useState } from 'react';

const AddressList = ({ addresses, onEdit, onDelete }) => {
  const [sortBy, setSortBy] = useState('created_at');
  const [sortOrder, setSortOrder] = useState('DESC');
  const [filterCity, setFilterCity] = useState('');
  const [filterState, setFilterState] = useState('');

  // Sort addresses
  const sortedAddresses = [...addresses].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];
    
    if (sortBy === 'created_at' || sortBy === 'updated_at') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }
    
    if (sortOrder === 'ASC') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  // Filter addresses
  const filteredAddresses = sortedAddresses.filter(address => {
    const matchesCity = !filterCity || address.city.toLowerCase().includes(filterCity.toLowerCase());
    const matchesState = !filterState || address.state.toLowerCase().includes(filterState.toLowerCase());
    return matchesCity && matchesState;
  });

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'ASC' ? 'DESC' : 'ASC');
    } else {
      setSortBy(field);
      setSortOrder('ASC');
    }
  };

  const clearFilters = () => {
    setFilterCity('');
    setFilterState('');
  };

  const getSortIcon = (field) => {
    if (sortBy !== field) return '↕️';
    return sortOrder === 'ASC' ? '↑' : '↓';
  };

  if (addresses.length === 0) {
    return (
      <div className="text-center" style={{ padding: '2rem' }}>
        <p>No addresses found for this customer.</p>
        <p>Add an address to get started.</p>
      </div>
    );
  }

  return (
    <div>
      {/* Filters */}
      {addresses.length > 1 && (
        <div className="search-filters" style={{ marginBottom: '1rem' }}>
          <div className="filter-row">
            <div className="filter-group">
              <label htmlFor="filterCity">Filter by City</label>
              <input
                type="text"
                id="filterCity"
                placeholder="Enter city name"
                value={filterCity}
                onChange={(e) => setFilterCity(e.target.value)}
              />
            </div>
            
            <div className="filter-group">
              <label htmlFor="filterState">Filter by State</label>
              <input
                type="text"
                id="filterState"
                placeholder="Enter state name"
                value={filterState}
                onChange={(e) => setFilterState(e.target.value)}
              />
            </div>
            
            <div className="filter-actions">
              <button 
                className="btn btn-secondary btn-sm" 
                onClick={clearFilters}
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Addresses Table */}
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th 
                onClick={() => handleSort('address_details')}
                style={{ cursor: 'pointer' }}
              >
                Address {getSortIcon('address_details')}
              </th>
              <th 
                onClick={() => handleSort('city')}
                style={{ cursor: 'pointer' }}
              >
                City {getSortIcon('city')}
              </th>
              <th 
                onClick={() => handleSort('state')}
                style={{ cursor: 'pointer' }}
              >
                State {getSortIcon('state')}
              </th>
              <th 
                onClick={() => handleSort('pin_code')}
                style={{ cursor: 'pointer' }}
              >
                Pin Code {getSortIcon('pin_code')}
              </th>
              <th 
                onClick={() => handleSort('created_at')}
                style={{ cursor: 'pointer' }}
              >
                Created {getSortIcon('created_at')}
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAddresses.map(address => (
              <tr key={address.id}>
                <td>
                  <div style={{ maxWidth: '300px', wordWrap: 'break-word' }}>
                    {address.address_details}
                  </div>
                </td>
                <td>{address.city}</td>
                <td>{address.state}</td>
                <td>{address.pin_code}</td>
                <td>
                  {new Date(address.created_at).toLocaleDateString()}
                </td>
                <td>
                  <div className="d-flex gap-1">
                    <button
                      onClick={() => onEdit(address)}
                      className="btn btn-sm btn-secondary"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(address.id)}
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

      {filteredAddresses.length === 0 && (filterCity || filterState) && (
        <div className="text-center" style={{ padding: '1rem' }}>
          <p>No addresses match the current filters.</p>
          <button 
            className="btn btn-secondary btn-sm" 
            onClick={clearFilters}
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default AddressList;

