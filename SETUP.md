# Setup Guide - Customer Management Application

## Prerequisites

Before setting up the application, ensure you have the following installed:

### 1. Node.js and npm
- **Node.js**: Version 14 or higher
- **npm**: Usually comes with Node.js

**Installation:**
1. Visit [nodejs.org](https://nodejs.org/)
2. Download and install the LTS version
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### 2. Git (Optional)
- For version control and cloning the repository

## Quick Setup

### Option 1: Automated Setup (Recommended)
```bash
# Navigate to the project directory
cd customer-management-app

# Run the setup script
node setup.js
```

### Option 2: Manual Setup

#### Step 1: Install Server Dependencies
```bash
cd server
npm install
```

#### Step 2: Install Client Dependencies
```bash
cd ../client
npm install
```

#### Step 3: Install Root Dependencies
```bash
cd ..
npm install
```

## Running the Application

### Development Mode (Recommended)
```bash
# Start both client and server
npm run dev
```

This will start:
- **Backend server**: http://localhost:5000
- **Frontend client**: http://localhost:3000

### Production Mode
```bash
# Build the client first
npm run build

# Start both client and server
npm start
```

### Individual Services

#### Start Only Backend
```bash
npm run server
# or
cd server && npm start
```

#### Start Only Frontend
```bash
npm run client
# or
cd client && npm start
```

## Verification

### 1. Check Server Health
Visit: http://localhost:5000/api/health

Expected response:
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

### 2. Check Frontend
Visit: http://localhost:3000

You should see the Customer Management Application interface.

### 3. Test API Endpoints
```bash
# Run the test script
node test-api.js
```

## Troubleshooting

### Common Issues

#### 1. "node is not recognized"
**Problem**: Node.js is not installed or not in PATH
**Solution**: 
- Install Node.js from [nodejs.org](https://nodejs.org/)
- Restart your terminal/command prompt
- Verify with `node --version`

#### 2. Port Already in Use
**Problem**: Port 3000 or 5000 is already in use
**Solution**:
- Kill the process using the port:
  ```bash
  # Windows
  netstat -ano | findstr :3000
  taskkill /PID <PID> /F
  
  # Or change the port in package.json
  ```

#### 3. Database Issues
**Problem**: SQLite database not created
**Solution**:
- Ensure the server starts successfully
- Check server logs for errors
- Verify file permissions in the server directory

#### 4. CORS Errors
**Problem**: Frontend can't connect to backend
**Solution**:
- Ensure backend is running on port 5000
- Check that CORS is enabled in server/index.js
- Verify the proxy setting in client/package.json

#### 5. Module Not Found Errors
**Problem**: Dependencies not installed
**Solution**:
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# Or for the entire project
cd customer-management-app
rm -rf server/node_modules client/node_modules
npm run install-all
```

### Getting Help

1. **Check the logs**: Look at the terminal output for error messages
2. **Verify prerequisites**: Ensure Node.js and npm are properly installed
3. **Check ports**: Make sure ports 3000 and 5000 are available
4. **Review documentation**: Check README.md for detailed information

## Development Tips

### Hot Reloading
- Frontend: Changes automatically reload the browser
- Backend: Use `npm run dev` for automatic server restart

### Database
- SQLite database is created automatically in `server/database.db`
- Sample data is inserted on first run
- Database schema is in `server/schema.sql`

### API Testing
- Use the provided `test-api.js` script
- Or use tools like Postman/Insomnia
- API documentation is in README.md

## Production Deployment

### Build for Production
```bash
# Build the React app
npm run build

# Set environment variables
export NODE_ENV=production
export PORT=5000

# Start the server
npm run server
```

### Environment Variables
- `NODE_ENV`: Set to 'production' for production builds
- `PORT`: Server port (default: 5000)
- `REACT_APP_API_URL`: API base URL for frontend

## Next Steps

1. **Explore the application**: Navigate through the UI
2. **Test CRUD operations**: Create, read, update, delete customers and addresses
3. **Try search and filters**: Test the search functionality
4. **Check mobile responsiveness**: Resize your browser window
5. **Review the code**: Examine the implementation details

## Support

If you encounter any issues:
1. Check this setup guide
2. Review the README.md
3. Check the troubleshooting section
4. Verify all prerequisites are met
5. Look at the terminal output for error messages

---

**Happy coding! 🚀**

