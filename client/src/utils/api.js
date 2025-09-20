import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Customer API functions
export const customerAPI = {
  // Get all customers with search, filters, pagination, and sorting
  getCustomers: (params = {}) => {
    return api.get('/customers', { params });
  },

  // Get single customer by ID
  getCustomer: (id) => {
    return api.get(`/customers/${id}`);
  },

  // Create new customer
  createCustomer: (customerData) => {
    return api.post('/customers', customerData);
  },

  // Update customer
  updateCustomer: (id, customerData) => {
    return api.put(`/customers/${id}`, customerData);
  },

  // Delete customer
  deleteCustomer: (id) => {
    return api.delete(`/customers/${id}`);
  },
};

// Address API functions
export const addressAPI = {
  // Get all addresses for a customer
  getCustomerAddresses: (customerId, params = {}) => {
    return api.get(`/addresses/customers/${customerId}/addresses`, { params });
  },

  // Get single address by ID
  getAddress: (addressId) => {
    return api.get(`/addresses/${addressId}`);
  },

  // Create new address for a customer
  createAddress: (customerId, addressData) => {
    return api.post(`/addresses/customers/${customerId}/addresses`, addressData);
  },

  // Update address
  updateAddress: (addressId, addressData) => {
    return api.put(`/addresses/${addressId}`, addressData);
  },

  // Delete address
  deleteAddress: (addressId) => {
    return api.delete(`/addresses/${addressId}`);
  },
};

// Utility functions
export const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error status
    const { status, data } = error.response;
    
    switch (status) {
      case 400:
        return {
          type: 'validation',
          message: data.errors ? data.errors.join(', ') : data.error || 'Validation error',
          errors: data.errors || []
        };
      case 404:
        return {
          type: 'not_found',
          message: data.error || 'Resource not found'
        };
      case 500:
        return {
          type: 'server',
          message: 'Server error. Please try again later.'
        };
      default:
        return {
          type: 'error',
          message: data.error || 'An unexpected error occurred'
        };
    }
  } else if (error.request) {
    // Network error
    return {
      type: 'network',
      message: 'Network error. Please check your connection.'
    };
  } else {
    // Other error
    return {
      type: 'error',
      message: error.message || 'An unexpected error occurred'
    };
  }
};

export default api;

