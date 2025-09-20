import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { customerAPI, handleApiError } from '../utils/api';
import CustomerForm from '../components/CustomerForm';

const CustomerFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  
  const [customer, setCustomer] = useState({
    first_name: '',
    last_name: '',
    phone_number: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Fetch customer data for editing
  useEffect(() => {
    if (isEdit) {
      const fetchCustomer = async () => {
        try {
          setLoading(true);
          const response = await customerAPI.getCustomer(id);
          const customerData = response.data;
          setCustomer({
            first_name: customerData.first_name,
            last_name: customerData.last_name,
            phone_number: customerData.phone_number
          });
        } catch (err) {
          const errorInfo = handleApiError(err);
          setError(errorInfo.message);
        } finally {
          setLoading(false);
        }
      };

      fetchCustomer();
    }
  }, [id, isEdit]);

  // Handle form submission
  const handleSubmit = async (customerData) => {
    try {
      setLoading(true);
      setError(null);
      
      if (isEdit) {
        await customerAPI.updateCustomer(id, customerData);
        setSuccess('Customer updated successfully');
      } else {
        const response = await customerAPI.createCustomer(customerData);
        setSuccess('Customer created successfully');
        // Redirect to customer detail page after creation
        setTimeout(() => {
          navigate(`/customers/${response.data.id}`);
        }, 1500);
        return;
      }
      
      // For edit, redirect to customer detail page after success
      setTimeout(() => {
        navigate(`/customers/${id}`);
      }, 1500);
      
    } catch (err) {
      const errorInfo = handleApiError(err);
      setError(errorInfo.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEdit) {
    return (
      <div className="loading">
        <p>Loading customer data...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-between align-center mb-3">
        <h2>{isEdit ? 'Edit Customer' : 'Add New Customer'}</h2>
        <button
          onClick={() => navigate(-1)}
          className="btn btn-secondary"
        >
          Cancel
        </button>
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

      <CustomerForm
        customer={customer}
        onSubmit={handleSubmit}
        loading={loading}
        isEdit={isEdit}
      />
    </div>
  );
};

export default CustomerFormPage;

