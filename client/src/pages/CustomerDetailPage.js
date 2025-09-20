import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { customerAPI, addressAPI, handleApiError } from '../utils/api';
import AddressList from '../components/AddressList';
import AddressForm from '../components/AddressForm';

const CustomerDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [customer, setCustomer] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  // Fetch customer details
  const fetchCustomer = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await customerAPI.getCustomer(id);
      const customerData = response.data;
      
      setCustomer(customerData);
      setAddresses(customerData.addresses || []);
    } catch (err) {
      const errorInfo = handleApiError(err);
      setError(errorInfo.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle address creation
  const handleCreateAddress = async (addressData) => {
    try {
      const response = await addressAPI.createAddress(id, addressData);
      setSuccess('Address added successfully');
      setError(null);
      setShowAddressForm(false);
      fetchCustomer(); // Refresh customer data
      
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      const errorInfo = handleApiError(err);
      setError(errorInfo.message);
    }
  };

  // Handle address update
  const handleUpdateAddress = async (addressId, addressData) => {
    try {
      await addressAPI.updateAddress(addressId, addressData);
      setSuccess('Address updated successfully');
      setError(null);
      setEditingAddress(null);
      fetchCustomer(); // Refresh customer data
      
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      const errorInfo = handleApiError(err);
      setError(errorInfo.message);
    }
  };

  // Handle address deletion
  const handleDeleteAddress = async (addressId) => {
    if (!window.confirm('Are you sure you want to delete this address?')) {
      return;
    }

    try {
      await addressAPI.deleteAddress(addressId);
      setSuccess('Address deleted successfully');
      setError(null);
      fetchCustomer(); // Refresh customer data
      
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      const errorInfo = handleApiError(err);
      setError(errorInfo.message);
    }
  };

  // Handle customer deletion
  const handleDeleteCustomer = async () => {
    if (!window.confirm('Are you sure you want to delete this customer? This will also delete all associated addresses.')) {
      return;
    }

    try {
      await customerAPI.deleteCustomer(id);
      navigate('/customers', { 
        state: { message: 'Customer deleted successfully' }
      });
    } catch (err) {
      const errorInfo = handleApiError(err);
      setError(errorInfo.message);
    }
  };

  // Load customer on component mount
  useEffect(() => {
    fetchCustomer();
  }, [id]);

  if (loading) {
    return (
      <div className="loading">
        <p>Loading customer details...</p>
      </div>
    );
  }

  if (error && !customer) {
    return (
      <div className="card">
        <div className="alert alert-error">
          {error}
        </div>
        <Link to="/customers" className="btn btn-primary">
          Back to Customers
        </Link>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="card">
        <h3>Customer not found</h3>
        <Link to="/customers" className="btn btn-primary">
          Back to Customers
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Customer Header */}
      <div className="card">
        <div className="d-flex justify-between align-center mb-2">
          <h2>
            {customer.first_name} {customer.last_name}
            {customer.has_single_address && (
              <span className="single-address-badge">
                Single Address
              </span>
            )}
          </h2>
          <div className="d-flex gap-1">
            <Link 
              to={`/customers/${id}/edit`}
              className="btn btn-secondary"
            >
              Edit Customer
            </Link>
            <button
              onClick={handleDeleteCustomer}
              className="btn btn-danger"
            >
              Delete Customer
            </button>
          </div>
        </div>
        
        <div className="d-flex gap-3">
          <div>
            <strong>Phone:</strong> {customer.phone_number}
          </div>
          <div>
            <strong>Addresses:</strong> {customer.address_count}
          </div>
          <div>
            <strong>Created:</strong> {new Date(customer.created_at).toLocaleDateString()}
          </div>
        </div>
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

      {/* Addresses Section */}
      <div className="card">
        <div className="d-flex justify-between align-center mb-2">
          <h3>Addresses ({addresses.length})</h3>
          <button
            onClick={() => {
              setShowAddressForm(true);
              setEditingAddress(null);
            }}
            className="btn btn-primary"
          >
            Add Address
          </button>
        </div>

        {showAddressForm && (
          <div className="mb-3">
            <AddressForm
              onSubmit={handleCreateAddress}
              onCancel={() => setShowAddressForm(false)}
              title="Add New Address"
            />
          </div>
        )}

        <AddressList
          addresses={addresses}
          onEdit={setEditingAddress}
          onDelete={handleDeleteAddress}
        />
      </div>

      {/* Edit Address Modal */}
      {editingAddress && (
        <div className="card">
          <AddressForm
            address={editingAddress}
            onSubmit={(addressData) => handleUpdateAddress(editingAddress.id, addressData)}
            onCancel={() => setEditingAddress(null)}
            title="Edit Address"
          />
        </div>
      )}

      {/* Navigation */}
      <div className="text-center mt-3">
        <Link to="/customers" className="btn btn-secondary">
          Back to All Customers
        </Link>
      </div>
    </div>
  );
};

export default CustomerDetailPage;

