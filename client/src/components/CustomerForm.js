import React, { useState, useEffect } from 'react';
import { Box, Card, CardContent, TextField, Button, Typography, Stack } from '@mui/material';

const CustomerForm = ({ customer, onSubmit, loading, isEdit }) => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    phone_number: ''
  });
  const [errors, setErrors] = useState({});

  // Update form data when customer prop changes
  useEffect(() => {
    if (customer) {
      setFormData({
        first_name: customer.first_name || '',
        last_name: customer.last_name || '',
        phone_number: customer.phone_number || ''
      });
    }
  }, [customer]);

  // Client-side validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.first_name.trim()) {
      newErrors.first_name = 'First name is required';
    }

    if (!formData.last_name.trim()) {
      newErrors.last_name = 'Last name is required';
    }

    if (!formData.phone_number.trim()) {
      newErrors.phone_number = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone_number.replace(/\D/g, ''))) {
      newErrors.phone_number = 'Phone number must be exactly 10 digits';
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

  // Handle phone number formatting
  const handlePhoneChange = (e) => {
    let value = e.target.value.replace(/\D/g, ''); // Remove non-digits
    if (value.length > 10) {
      value = value.slice(0, 10); // Limit to 10 digits
    }
    
    setFormData(prev => ({
      ...prev,
      phone_number: value
    }));

    // Clear error when user starts typing
    if (errors.phone_number) {
      setErrors(prev => ({
        ...prev,
        phone_number: ''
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
    <Card sx={{ maxWidth: 400, mx: 'auto', mt: 4 }}>
      <CardContent>
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Stack spacing={2}>
            <Typography variant="h6" component="div" align="center">
              {isEdit ? 'Edit Customer' : 'Add Customer'}
            </Typography>
            <TextField
              label="First Name *"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              error={!!errors.first_name}
              helperText={errors.first_name}
              placeholder="Enter first name"
              disabled={loading}
              fullWidth
              autoComplete="given-name"
            />
            <TextField
              label="Last Name *"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              error={!!errors.last_name}
              helperText={errors.last_name}
              placeholder="Enter last name"
              disabled={loading}
              fullWidth
              autoComplete="family-name"
            />
            <TextField
              label="Phone Number *"
              name="phone_number"
              value={formData.phone_number}
              onChange={handlePhoneChange}
              error={!!errors.phone_number}
              helperText={errors.phone_number || 'Enter 10-digit phone number'}
              placeholder="1234567890"
              disabled={loading}
              fullWidth
              inputProps={{ maxLength: 10 }}
              autoComplete="tel"
            />
            <Stack direction="row" spacing={2} justifyContent="center">
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={loading}
                fullWidth
              >
                {loading ? 'Saving...' : (isEdit ? 'Update Customer' : 'Create Customer')}
              </Button>
              <Button
                type="button"
                variant="outlined"
                color="secondary"
                onClick={() => window.history.back()}
                disabled={loading}
                fullWidth
              >
                Cancel
              </Button>
            </Stack>
          </Stack>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CustomerForm;

