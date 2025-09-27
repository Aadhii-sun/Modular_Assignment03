# CRM Backend System

A comprehensive Customer Relationship Management (CRM) backend system built with Node.js, Express, and MongoDB.

## Features

- **User Authentication & Authorization**: JWT-based authentication with role-based access control
- **Customer Management**: Complete CRUD operations for customer records
- **Case Management**: Support case tracking and resolution
- **Activity Management**: Track customer interactions and activities
- **User Management**: Admin and manager user management capabilities
- **Statistics & Analytics**: Comprehensive reporting and statistics
- **RESTful API**: Well-structured API endpoints with proper error handling

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing
- **Validation**: Mongoose schema validation

## Project Structure

```
crm-backend/
├── app/
│   ├── controllers/     # Business logic controllers
│   ├── models/         # Database models (User, Customer, Case, Activity)
│   ├── routes/         # API route definitions
│   ├── middleware/     # Authentication, authorization, error handling
│   └── services/       # External integrations, business services
├── config/             # Configuration files
├── tests/              # Unit and integration tests
├── docs/               # API and setup documentation
├── .env                # Environment variables
├── package.json        # Dependencies and scripts
└── server.js           # Application entry point
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd crm-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/Assignment-3
   JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
   JWT_EXPIRE=7d
   PORT=3000
   NODE_ENV=development
   CORS_ORIGIN=http://localhost:3000
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system

5. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `PUT /api/auth/profile` - Update user profile (Protected)
- `PUT /api/auth/change-password` - Change password (Protected)

### Customers
- `GET /api/customers` - Get all customers (Protected)
- `GET /api/customers/stats` - Get customer statistics (Protected)
- `GET /api/customers/:id` - Get single customer (Protected)
- `POST /api/customers` - Create customer (Protected)
- `PUT /api/customers/:id` - Update customer (Protected)
- `DELETE /api/customers/:id` - Delete customer (Protected)

### Cases
- `GET /api/cases` - Get all cases (Protected)
- `GET /api/cases/stats` - Get case statistics (Protected)
- `GET /api/cases/:id` - Get single case (Protected)
- `POST /api/cases` - Create case (Protected)
- `PUT /api/cases/:id` - Update case (Protected)
- `PUT /api/cases/:id/resolve` - Resolve case (Protected)
- `DELETE /api/cases/:id` - Delete case (Protected)

### Activities
- `GET /api/activities` - Get all activities (Protected)
- `GET /api/activities/stats` - Get activity statistics (Protected)
- `GET /api/activities/:id` - Get single activity (Protected)
- `POST /api/activities` - Create activity (Protected)
- `PUT /api/activities/:id` - Update activity (Protected)
- `PUT /api/activities/:id/complete` - Complete activity (Protected)
- `DELETE /api/activities/:id` - Delete activity (Protected)

### Users (Admin/Manager)
- `GET /api/users` - Get all users (Admin/Manager)
- `GET /api/users/stats` - Get user statistics (Admin/Manager)
- `GET /api/users/:id` - Get single user (Admin/Manager)
- `PUT /api/users/:id` - Update user (Admin/Manager)
- `PUT /api/users/:id/deactivate` - Deactivate user (Admin)
- `PUT /api/users/:id/activate` - Activate user (Admin)
- `DELETE /api/users/:id` - Delete user (Admin)

## Authentication

All protected routes require a Bearer token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## User Roles

- **Admin**: Full system access, can manage users
- **Manager**: Can view and manage customers, cases, and activities
- **Agent**: Can manage assigned customers and cases

## Database Models

### User
- Personal information (name, email, username)
- Role-based access control
- Account status and last login tracking

### Customer
- Contact information and company details
- Status tracking (active, inactive, prospect, lead)
- Assignment to agents
- Value tracking and notes

### Case
- Case details and description
- Priority and status tracking
- Assignment to agents and customers
- Resolution tracking and time management

### Activity
- Activity type and scheduling
- Customer and case associations
- Outcome tracking and duration
- Notes and attachments

## Error Handling

The API includes comprehensive error handling:
- Validation errors
- Authentication errors
- Authorization errors
- Database errors
- Custom business logic errors

## Testing

Use tools like Postman or curl to test the API endpoints:

```bash
# Health check
curl http://localhost:3000/health

# API documentation
curl http://localhost:3000/api

# Register user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User"
  }'
```

## Development

- The server runs on port 3000 by default
- MongoDB connection is established on startup
- CORS is configured for frontend integration
- Comprehensive logging for debugging

## Production Considerations

- Change JWT secret to a secure random string
- Use environment-specific MongoDB URIs
- Implement rate limiting
- Add request logging
- Set up monitoring and alerting
- Use HTTPS in production

## License

This project is licensed under the ISC License.
