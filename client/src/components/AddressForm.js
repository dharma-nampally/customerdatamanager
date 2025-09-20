import React, { useState, useEffect } from 'react';

const AddressForm = ({ address, onSubmit, onCancel, title = "Address Form" }) => {
  const [formData, setFormData] = useState({
    address_details: '',
    city: '',
    state: '',
    pin_code: ''
  });
  const [errors, setErrors] = useState({});

  // Update form data when address prop changes (for editing)
  useEffect(() => {
    if (address) {
      setFormData({
        address_details: address.address_details || '',
        city: address.city || '',
        state: address.state || '',
        pin_code: address.pin_code || ''
      });
    }
  }, [address]);

  // Client-side validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.address_details.trim()) {
      newErrors.address_details = 'Address details are required';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!formData.state.trim()) {
      newErrors.state = 'State is required';
    }

    if (!formData.pin_code.trim()) {
      newErrors.pin_code = 'Pin code is required';
    } else if (!/^\d{6}$/.test(formData.pin_code.replace(/\D/g, ''))) {
      newErrors.pin_code = 'Pin code must be exactly 6 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Handle pin code formatting
  const handlePinCodeChange = (e) => {
    let value = e.target.value.replace(/\D/g, ''); // Remove non-digits
    if (value.length > 6) {
      value = value.slice(0, 6); // Limit to 6 digits
    }
    
    setFormData(prev => ({
      ...prev,
      pin_code: value
    }));

    // Clear error when user starts typing
    if (errors.pin_code) {
      setErrors(prev => ({
        ...prev,
        pin_code: ''
      }));
    }
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3>{title}</h3>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="address_details" className="form-label">
            Address Details *
          </label>
          <textarea
            id="address_details"
            name="address_details"
            className={`form-textarea ${errors.address_details ? 'error' : ''}`}
            value={formData.address_details}
            onChange={handleChange}
            placeholder="Enter complete address details (street, building, apartment, etc.)"
            rows="3"
          />
          {errors.address_details && (
            <div className="form-error">{errors.address_details}</div>
          )}
        </div>

        <div className="d-flex gap-2">
          <div className="form-group" style={{ flex: 1 }}>
            <label htmlFor="city" className="form-label">
              City *
            </label>
            <input
              type="text"
              id="city"
              name="city"
              className={`form-input ${errors.city ? 'error' : ''}`}
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter city name"
            />
            {errors.city && (
              <div className="form-error">{errors.city}</div>
            )}
          </div>

          <div className="form-group" style={{ flex: 1 }}>
            <label htmlFor="state" className="form-label">
              State *
            </label>
            <input
              type="text"
              id="state"
              name="state"
              className={`form-input ${errors.state ? 'error' : ''}`}
              value={formData.state}
              onChange={handleChange}
              placeholder="Enter state name"
            />
            {errors.state && (
              <div className="form-error">{errors.state}</div>
            )}
          </div>

          <div className="form-group" style={{ flex: 1 }}>
            <label htmlFor="pin_code" className="form-label">
              Pin Code *
            </label>
            <input
              type="text"
              id="pin_code"
              name="pin_code"
              className={`form-input ${errors.pin_code ? 'error' : ''}`}
              value={formData.pin_code}
              onChange={handlePinCodeChange}
              placeholder="Enter 6-digit pin code"
              maxLength="6"
            />
            {errors.pin_code && (
              <div className="form-error">{errors.pin_code}</div>
            )}
          </div>
        </div>

        <div className="d-flex gap-2">
          <button
            type="submit"
            className="btn btn-primary"
          >
            {address ? 'Update Address' : 'Add Address'}
          </button>
          
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddressForm;

