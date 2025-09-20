# Demo Guide - Customer Management Application

## 🎯 Demo Overview

This guide will walk you through demonstrating all the key features of the Customer & Address Management Application.

## 🚀 Getting Started

### 1. Start the Application
```bash
# Start both client and server
npm run dev
```

### 2. Open the Application
Navigate to: http://localhost:3000

## 📋 Demo Script

### Part 1: Customer Management

#### 1.1 View Customer List
- **Action**: Navigate to the main page
- **Expected**: See a list of sample customers
- **Features to highlight**:
  - Customer count display
  - "Single Address" badges for customers with only one address
  - Pagination controls
  - Search and filter options

#### 1.2 Search and Filter
- **Action**: Use the search bar to search for "John"
- **Expected**: Filter results to show only John Doe
- **Action**: Clear search and try filtering by city "New York"
- **Expected**: Show customers with addresses in New York
- **Features to highlight**:
  - Real-time search across name, phone, and address
  - Multiple filter options (city, state, pin code)
  - Clear filters functionality

#### 1.3 Sorting
- **Action**: Click on column headers to sort
- **Expected**: Data sorts in ascending/descending order
- **Features to highlight**:
  - Sort by name, phone, creation date
  - Visual sort indicators (arrows)
  - Persistent sorting with search/filter

#### 1.4 Create New Customer
- **Action**: Click "Add New Customer" button
- **Expected**: Navigate to customer form
- **Action**: Fill out the form:
  - First Name: "Demo"
  - Last Name: "User"
  - Phone: "9876543210"
- **Action**: Click "Create Customer"
- **Expected**: Success message and redirect to customer detail page
- **Features to highlight**:
  - Form validation
  - Phone number formatting
  - Success notifications
  - Automatic redirect

#### 1.5 View Customer Details
- **Action**: Click on a customer name or "View" button
- **Expected**: Navigate to customer detail page
- **Features to highlight**:
  - Customer information display
  - Address count
  - "Single Address" badge if applicable
  - Action buttons (Edit, Delete)

### Part 2: Address Management

#### 2.1 View Addresses
- **Action**: On customer detail page, view the addresses section
- **Expected**: See list of customer addresses
- **Features to highlight**:
  - Address count display
  - Address details in table format
  - Sort and filter options for addresses

#### 2.2 Add New Address
- **Action**: Click "Add Address" button
- **Expected**: Show address form
- **Action**: Fill out the form:
  - Address Details: "456 Demo Street, Suite 200"
  - City: "Demo City"
  - State: "Demo State"
  - Pin Code: "543210"
- **Action**: Click "Add Address"
- **Expected**: Success message and updated address list
- **Features to highlight**:
  - Form validation
  - Pin code formatting (6 digits)
  - Real-time updates
  - Success notifications

#### 2.3 Edit Address
- **Action**: Click "Edit" button on an address
- **Expected**: Show edit form with pre-filled data
- **Action**: Change the city to "Updated City"
- **Action**: Click "Update Address"
- **Expected**: Success message and updated address
- **Features to highlight**:
  - Pre-filled form data
  - Form validation
  - Update functionality

#### 2.4 Filter Addresses
- **Action**: Use address filters (if multiple addresses exist)
- **Expected**: Filter addresses by city or state
- **Features to highlight**:
  - Address-specific filtering
  - Clear filters option

#### 2.5 Delete Address
- **Action**: Click "Delete" button on an address
- **Expected**: Confirmation dialog
- **Action**: Confirm deletion
- **Expected**: Success message and updated address list
- **Features to highlight**:
  - Confirmation dialogs
  - Safe deletion
  - Real-time updates

### Part 3: Advanced Features

#### 3.1 Edit Customer
- **Action**: Click "Edit Customer" button
- **Expected**: Navigate to edit form with pre-filled data
- **Action**: Change first name to "Updated Demo"
- **Action**: Click "Update Customer"
- **Expected**: Success message and redirect to customer detail
- **Features to highlight**:
  - Pre-filled form data
  - Update functionality
  - Phone number uniqueness validation

#### 3.2 Delete Customer
- **Action**: Click "Delete Customer" button
- **Expected**: Confirmation dialog
- **Action**: Confirm deletion
- **Expected**: Success message and redirect to customer list
- **Features to highlight**:
  - Confirmation dialogs
  - Cascade deletion (addresses are also deleted)
  - Safe deletion with confirmation

#### 3.3 Error Handling
- **Action**: Try to create a customer with duplicate phone number
- **Expected**: Error message about duplicate phone
- **Action**: Try to create a customer with invalid phone number
- **Expected**: Validation error message
- **Features to highlight**:
  - Client-side validation
  - Server-side validation
  - User-friendly error messages

### Part 4: Mobile Responsiveness

#### 4.1 Mobile View
- **Action**: Resize browser window to mobile size (320px width)
- **Expected**: Layout adapts to mobile view
- **Features to highlight**:
  - Responsive navigation
  - Mobile-friendly forms
  - Touch-friendly buttons
  - Horizontal scrolling for tables

#### 4.2 Tablet View
- **Action**: Resize browser window to tablet size (768px width)
- **Expected**: Layout adapts to tablet view
- **Features to highlight**:
  - Optimized layout for medium screens
  - Readable text and buttons
  - Efficient use of space

## 🎯 Key Features to Emphasize

### 1. Full CRUD Operations
- ✅ Create customers and addresses
- ✅ Read/view customer and address details
- ✅ Update customer and address information
- ✅ Delete customers and addresses (with confirmation)

### 2. Search and Filtering
- ✅ Full-text search across all fields
- ✅ Filter by city, state, pin code
- ✅ Real-time search results
- ✅ Clear filters functionality

### 3. Data Validation
- ✅ Client-side validation
- ✅ Server-side validation
- ✅ Phone number format validation (10 digits)
- ✅ Pin code format validation (6 digits)
- ✅ Required field validation

### 4. User Experience
- ✅ Responsive design for all devices
- ✅ Loading states and success/error messages
- ✅ Confirmation dialogs for destructive actions
- ✅ Smooth navigation and transitions
- ✅ Intuitive user interface

### 5. Special Features
- ✅ Flag customers with single address
- ✅ Cascade deletion (delete customer = delete addresses)
- ✅ Pagination and sorting
- ✅ Real-time updates
- ✅ Error handling and recovery

## 🎬 Demo Tips

### Before the Demo
1. **Prepare sample data**: Ensure there are customers with multiple addresses
2. **Test all features**: Verify everything works before demonstrating
3. **Have backup plans**: Know how to handle any issues that might arise
4. **Practice the flow**: Rehearse the demo sequence

### During the Demo
1. **Start with overview**: Show the main customer list first
2. **Highlight key features**: Point out search, filters, and sorting
3. **Show CRUD operations**: Demonstrate create, read, update, delete
4. **Test edge cases**: Show validation and error handling
5. **Demonstrate responsiveness**: Resize browser to show mobile view

### After the Demo
1. **Answer questions**: Be prepared for technical questions
2. **Show code**: If requested, show key implementation details
3. **Discuss architecture**: Explain the full-stack setup
4. **Highlight scalability**: Mention how the app can be extended

## 🚀 Next Steps

After the demo, you can:
1. **Show the code**: Walk through the implementation
2. **Discuss architecture**: Explain the full-stack setup
3. **Talk about extensions**: Discuss potential enhancements
4. **Answer questions**: Address any technical questions
5. **Provide access**: Share the repository or deployment

---

**Happy demonstrating! 🎉**

