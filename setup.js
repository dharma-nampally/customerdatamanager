#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Customer Management Application...\n');

// Check if Node.js is installed
try {
  const nodeVersion = execSync('node --version', { encoding: 'utf8' }).trim();
  console.log(`✅ Node.js version: ${nodeVersion}`);
} catch (error) {
  console.error('❌ Node.js is not installed. Please install Node.js v14 or higher.');
  process.exit(1);
}

// Check if npm is installed
try {
  const npmVersion = execSync('npm --version', { encoding: 'utf8' }).trim();
  console.log(`✅ npm version: ${npmVersion}\n`);
} catch (error) {
  console.error('❌ npm is not installed. Please install npm.');
  process.exit(1);
}

// Install server dependencies
console.log('📦 Installing server dependencies...');
try {
  execSync('npm install', { 
    cwd: path.join(__dirname, 'server'),
    stdio: 'inherit'
  });
  console.log('✅ Server dependencies installed successfully\n');
} catch (error) {
  console.error('❌ Failed to install server dependencies');
  process.exit(1);
}

// Install client dependencies
console.log('📦 Installing client dependencies...');
try {
  execSync('npm install', { 
    cwd: path.join(__dirname, 'client'),
    stdio: 'inherit'
  });
  console.log('✅ Client dependencies installed successfully\n');
} catch (error) {
  console.error('❌ Failed to install client dependencies');
  process.exit(1);
}

// Install root dependencies (concurrently)
console.log('📦 Installing root dependencies...');
try {
  execSync('npm install', { 
    cwd: __dirname,
    stdio: 'inherit'
  });
  console.log('✅ Root dependencies installed successfully\n');
} catch (error) {
  console.error('❌ Failed to install root dependencies');
  process.exit(1);
}

console.log('🎉 Setup completed successfully!\n');
console.log('📋 Next steps:');
console.log('1. Start the development servers: npm run dev');
console.log('2. Open your browser to: http://localhost:3000');
console.log('3. The API server will run on: http://localhost:5000\n');
console.log('📚 Available commands:');
console.log('- npm run dev     : Start both client and server in development mode');
console.log('- npm run start   : Start both client and server in production mode');
console.log('- npm run server  : Start only the server');
console.log('- npm run client  : Start only the client');
console.log('- npm run build   : Build the client for production\n');
console.log('🔗 API Documentation: http://localhost:5000/api/health');
console.log('📖 For more information, see README.md');

