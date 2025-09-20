# Customer & Address Management Application

A full-stack web application for managing customers and their multiple addresses, built with React, Node.js, Express.js, and SQLite.

## 🚀 Features

### Customer Management
- ✅ Create, Read, Update, Delete customers
- ✅ Search customers by name, phone, or address
- ✅ Filter customers by city, state, or pin code
- ✅ Pagination and sorting
- ✅ Phone number validation (10 digits, unique)
- ✅ Flag customers with single address

### Address Management
- ✅ Add multiple addresses per customer
- ✅ Edit and delete individual addresses
- ✅ Filter and sort addresses
- ✅ Address validation (6-digit pin code)
- ✅ Cascade delete when customer is removed

### User Experience
- ✅ Responsive design for mobile and desktop
- ✅ Real-time validation and error handling
- ✅ Success/error notifications
- ✅ Confirmation dialogs for destructive actions
- ✅ Loading states and smooth navigation

## 📁 Project Structure

```
customer-management-app/
├── client/                 # React frontend
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.js         # Main app with routing
│       ├── index.js       # React entry point
│       ├── index.css      # Global styles
│       ├── pages/         # Page components
│       │   ├── CustomerListPage.js
│       │   ├── CustomerDetailPage.js
│       │   └── CustomerFormPage.js
│       ├── components/    # Reusable components
│       │   ├── CustomerList.js
│       │   ├── CustomerForm.js
│       │   ├── AddressList.js
│       │   └── AddressForm.js
│       └── utils/
│           └── api.js     # API utilities
└── server/                # Node.js backend
    ├── index.js          # Express server
    ├── package.json      # Server dependencies
    ├── schema.sql        # Database schema
    └── routes/           # API routes
        ├── customerRoutes.js
        └── addressRoutes.js
```

## 🛠 Technology Stack

### Frontend
- **React 18** - UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling with responsive design

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite3** - Database
- **CORS** - Cross-origin resource sharing

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd customer-management-app
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd ../client
   npm install
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd server
   npm start
   ```
   Server will run on http://localhost:5000

2. **Start the frontend development server**
   ```bash
   cd client
   npm start
   ```
   Client will run on http://localhost:3000

3. **Access the application**
   Open your browser and navigate to http://localhost:3000

## 📊 Database Schema

### Customers Table
| Column        | Type    | Constraints            |
|---------------|---------|------------------------|
| id            | INTEGER | PK AUTOINCREMENT       |
| first_name    | TEXT    | NOT NULL               |
| last_name     | TEXT    | NOT NULL               |
| phone_number  | TEXT    | NOT NULL UNIQUE        |
| created_at    | DATETIME| DEFAULT CURRENT_TIMESTAMP |
| updated_at    | DATETIME| DEFAULT CURRENT_TIMESTAMP |

### Addresses Table
| Column          | Type    | Constraints                          |
|-----------------|---------|--------------------------------------|
| id              | INTEGER | PK AUTOINCREMENT                     |
| customer_id     | INTEGER | FK → customers(id) ON DELETE CASCADE |
| address_details | TEXT    | NOT NULL                             |
| city            | TEXT    | NOT NULL                             |
| state           | TEXT    | NOT NULL                             |
| pin_code        | TEXT    | NOT NULL                             |
| created_at      | DATETIME| DEFAULT CURRENT_TIMESTAMP            |
| updated_at      | DATETIME| DEFAULT CURRENT_TIMESTAMP            |

## 🔌 API Endpoints

### Customer Routes
- `GET /api/customers` - List customers (with search, filters, pagination, sorting)
- `GET /api/customers/:id` - Get single customer with addresses
- `POST /api/customers` - Create new customer
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer and addresses

### Address Routes
- `GET /api/addresses/customers/:id/addresses` - Get customer addresses
- `POST /api/addresses/customers/:id/addresses` - Add address to customer
- `GET /api/addresses/:addressId` - Get single address
- `PUT /api/addresses/:addressId` - Update address
- `DELETE /api/addresses/:addressId` - Delete address

### Query Parameters
- `search` - Full-text search across name, phone, address
- `city`, `state`, `pin_code` - Filter by address fields
- `page`, `limit` - Pagination
- `sortBy`, `sortOrder` - Sorting (ASC/DESC)

## 🎨 UI Features

### Responsive Design
- Mobile-first approach
- Breakpoints: 768px, 480px
- Touch-friendly buttons and inputs
- Collapsible navigation on mobile

### User Experience
- Loading states for all async operations
- Success/error notifications with auto-dismiss
- Confirmation dialogs for destructive actions
- Form validation with real-time feedback
- Smooth page transitions

### Accessibility
- Semantic HTML structure
- Proper form labels and ARIA attributes
- Keyboard navigation support
- High contrast color scheme

## 🧪 Testing

### Manual Testing Checklist

#### Customer CRUD Operations
- [ ] Create new customer with valid data
- [ ] Create customer with duplicate phone number (should fail)
- [ ] View customer details with addresses
- [ ] Edit customer information
- [ ] Delete customer (should delete addresses too)
- [ ] Search customers by name, phone, address
- [ ] Filter customers by city, state, pin code
- [ ] Sort customers by different fields
- [ ] Pagination navigation

#### Address CRUD Operations
- [ ] Add new address to customer
- [ ] Edit existing address
- [ ] Delete address
- [ ] Filter addresses by city, state
- [ ] Sort addresses by different fields
- [ ] View customer with single address (badge should appear)

#### Validation & Error Handling
- [ ] Form validation for required fields
- [ ] Phone number format validation (10 digits)
- [ ] Pin code format validation (6 digits)
- [ ] Duplicate phone number handling
- [ ] Network error handling
- [ ] 404 error handling

#### Mobile Responsiveness
- [ ] Test on mobile devices (320px+)
- [ ] Touch interactions work properly
- [ ] Forms are easy to fill on mobile
- [ ] Tables are scrollable horizontally
- [ ] Navigation is accessible on mobile

## 🚀 Deployment

### Production Build

1. **Build the React app**
   ```bash
   cd client
   npm run build
   ```

2. **Set environment variables**
   ```bash
   export NODE_ENV=production
   export PORT=5000
   ```

3. **Start the production server**
   ```bash
   cd server
   npm start
   ```

### Environment Variables
- `NODE_ENV` - Environment (development/production)
- `PORT` - Server port (default: 5000)
- `REACT_APP_API_URL` - API base URL for frontend

## 🔧 Development

### Available Scripts

#### Server
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

#### Client
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

### Code Style
- ES6+ JavaScript
- Functional components with hooks
- CSS modules for component styling
- Consistent error handling patterns
- Comprehensive input validation

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

For support and questions, please open an issue in the repository.

---

**Built with ❤️ using React, Node.js, and SQLite**

