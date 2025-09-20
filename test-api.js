#!/usr/bin/env node

const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

// Test data
const testCustomer = {
  first_name: 'Test',
  last_name: 'User',
  phone_number: '1234567890'
};

const testAddress = {
  address_details: '123 Test Street, Apt 1A',
  city: 'Test City',
  state: 'Test State',
  pin_code: '123456'
};

let customerId = null;
let addressId = null;

async function runTests() {
  console.log('🧪 Starting API Tests...\n');

  try {
    // Test 1: Health Check
    console.log('1. Testing health check...');
    const healthResponse = await axios.get(`${API_BASE_URL}/health`);
    console.log('✅ Health check passed:', healthResponse.data);

    // Test 2: Create Customer
    console.log('\n2. Testing customer creation...');
    const createCustomerResponse = await axios.post(`${API_BASE_URL}/customers`, testCustomer);
    customerId = createCustomerResponse.data.id;
    console.log('✅ Customer created:', createCustomerResponse.data);

    // Test 3: Get Customer
    console.log('\n3. Testing get customer...');
    const getCustomerResponse = await axios.get(`${API_BASE_URL}/customers/${customerId}`);
    console.log('✅ Customer retrieved:', getCustomerResponse.data);

    // Test 4: Create Address
    console.log('\n4. Testing address creation...');
    const createAddressResponse = await axios.post(`${API_BASE_URL}/addresses/customers/${customerId}/addresses`, testAddress);
    addressId = createAddressResponse.data.id;
    console.log('✅ Address created:', createAddressResponse.data);

    // Test 5: Get Customer Addresses
    console.log('\n5. Testing get customer addresses...');
    const getAddressesResponse = await axios.get(`${API_BASE_URL}/addresses/customers/${customerId}/addresses`);
    console.log('✅ Addresses retrieved:', getAddressesResponse.data);

    // Test 6: Update Customer
    console.log('\n6. Testing customer update...');
    const updateCustomerResponse = await axios.put(`${API_BASE_URL}/customers/${customerId}`, {
      ...testCustomer,
      first_name: 'Updated Test'
    });
    console.log('✅ Customer updated:', updateCustomerResponse.data);

    // Test 7: Update Address
    console.log('\n7. Testing address update...');
    const updateAddressResponse = await axios.put(`${API_BASE_URL}/addresses/${addressId}`, {
      ...testAddress,
      city: 'Updated City'
    });
    console.log('✅ Address updated:', updateAddressResponse.data);

    // Test 8: Get All Customers
    console.log('\n8. Testing get all customers...');
    const getAllCustomersResponse = await axios.get(`${API_BASE_URL}/customers`);
    console.log('✅ All customers retrieved:', getAllCustomersResponse.data);

    // Test 9: Search Customers
    console.log('\n9. Testing customer search...');
    const searchResponse = await axios.get(`${API_BASE_URL}/customers?search=Test`);
    console.log('✅ Customer search completed:', searchResponse.data);

    // Test 10: Delete Address
    console.log('\n10. Testing address deletion...');
    await axios.delete(`${API_BASE_URL}/addresses/${addressId}`);
    console.log('✅ Address deleted successfully');

    // Test 11: Delete Customer
    console.log('\n11. Testing customer deletion...');
    await axios.delete(`${API_BASE_URL}/customers/${customerId}`);
    console.log('✅ Customer deleted successfully');

    console.log('\n🎉 All tests passed successfully!');

  } catch (error) {
    console.error('\n❌ Test failed:', error.response?.data || error.message);
    process.exit(1);
  }
}

// Check if server is running
async function checkServer() {
  try {
    await axios.get(`${API_BASE_URL}/health`);
    return true;
  } catch (error) {
    return false;
  }
}

async function main() {
  console.log('🔍 Checking if server is running...');
  
  const serverRunning = await checkServer();
  if (!serverRunning) {
    console.error('❌ Server is not running. Please start the server first:');
    console.error('   cd server && npm start');
    process.exit(1);
  }

  console.log('✅ Server is running\n');
  await runTests();
}

main();

