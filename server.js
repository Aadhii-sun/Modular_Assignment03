const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
require('dotenv').config();

// Import database connection
const connectDB = require('./config/database');

// Import routes
const authRoutes = require('./routes/auth');
const customerRoutes = require('./routes/customers');
const caseRoutes = require('./routes/cases');
const activityRoutes = require('./routes/activities');
const userRoutes = require('./routes/users');

// Import middleware
const { errorHandler, notFound } = require('./middleware/errorHandler');

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'CRM Backend is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/cases', caseRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/users', userRoutes);

// API documentation endpoint
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'CRM API Documentation',
    version: '1.0.0',
    endpoints: {
      auth: {
        'POST /api/auth/register': 'Register new user',
        'POST /api/auth/login': 'Login user',
        'GET /api/auth/me': 'Get current user (Protected)',
        'PUT /api/auth/profile': 'Update user profile (Protected)',
        'PUT /api/auth/change-password': 'Change password (Protected)'
      },
      customers: {
        'GET /api/customers': 'Get all customers (Protected)',
        'GET /api/customers/stats': 'Get customer statistics (Protected)',
        'GET /api/customers/:id': 'Get single customer (Protected)',
        'POST /api/customers': 'Create customer (Protected)',
        'PUT /api/customers/:id': 'Update customer (Protected)',
        'DELETE /api/customers/:id': 'Delete customer (Protected)'
      },
      cases: {
        'GET /api/cases': 'Get all cases (Protected)',
        'GET /api/cases/stats': 'Get case statistics (Protected)',
        'GET /api/cases/:id': 'Get single case (Protected)',
        'POST /api/cases': 'Create case (Protected)',
        'PUT /api/cases/:id': 'Update case (Protected)',
        'PUT /api/cases/:id/resolve': 'Resolve case (Protected)',
        'DELETE /api/cases/:id': 'Delete case (Protected)'
      },
      activities: {
        'GET /api/activities': 'Get all activities (Protected)',
        'GET /api/activities/stats': 'Get activity statistics (Protected)',
        'GET /api/activities/:id': 'Get single activity (Protected)',
        'POST /api/activities': 'Create activity (Protected)',
        'PUT /api/activities/:id': 'Update activity (Protected)',
        'PUT /api/activities/:id/complete': 'Complete activity (Protected)',
        'DELETE /api/activities/:id': 'Delete activity (Protected)'
      },
      users: {
        'GET /api/users': 'Get all users (Admin/Manager)',
        'GET /api/users/stats': 'Get user statistics (Admin/Manager)',
        'GET /api/users/:id': 'Get single user (Admin/Manager)',
        'PUT /api/users/:id': 'Update user (Admin/Manager)',
        'PUT /api/users/:id/deactivate': 'Deactivate user (Admin)',
        'PUT /api/users/:id/activate': 'Activate user (Admin)',
        'DELETE /api/users/:id': 'Delete user (Admin)'
      }
    },
    authentication: {
      type: 'Bearer Token',
      header: 'Authorization: Bearer <token>',
      note: 'Include the token in the Authorization header for protected routes'
    }
  });
});

// 404 handler
app.use(notFound);

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 CRM Backend Server running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 API Documentation: http://localhost:${PORT}/api`);
  console.log(`❤️  Health Check: http://localhost:${PORT}/health`);
});

module.exports = app;
