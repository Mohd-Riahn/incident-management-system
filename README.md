# Incident Management System

A full-stack web application for managing incident reports with user authentication and role-based access control.

## Features

### Frontend (React.js + Tailwind CSS)
- **User Authentication**: Registration, Login, Forgot Password
- **Incident Management**: Create, View, Edit, Delete incidents
- **Responsive Design**: Modern UI with Tailwind CSS
- **Protected Routes**: Secure access to authenticated pages

### Backend (Node.js + Express + MongoDB)
- **RESTful API**: Complete CRUD operations for incidents
- **JWT Authentication**: Secure token-based authentication
- **User Management**: Registration with auto-fetch city/country
- **Incident Tracking**: Unique incident ID generation (FW + 5-digit + Year)
- **Data Validation**: Input validation and error handling

## Technology Stack

### Backend
- Node.js (v14+)
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- CORS for cross-origin requests

### Frontend
- React.js
- Tailwind CSS for styling
- React Router for navigation
- Axios for API calls
- Context API for state management

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd task-job2
```

### 2. Backend Setup

Navigate to the backend directory:
```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Create environment file:
```bash
cp env.example .env
```

Update the `.env` file with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/incident_management
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

Start the backend server:
```bash
# Development mode with auto-restart
npm run dev

# Or production mode
npm start
```

The backend API will be available at `http://localhost:5000`

### 3. Frontend Setup

Navigate to the frontend directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Create environment file:
```bash
# Create .env file in frontend directory
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
```

Start the frontend development server:
```bash
npm start
```

The frontend will be available at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/forgot-password` - Forgot password

### Incidents
- `GET /api/incidents` - Get all incidents for logged-in user
- `GET /api/incidents/:id` - Get single incident
- `POST /api/incidents` - Create new incident
- `PUT /api/incidents/:id` - Update incident
- `DELETE /api/incidents/:id` - Delete incident

## Usage

### User Registration
1. Navigate to `/register`
2. Fill in user details (Name, Email, Phone, Address, Pincode)
3. City and Country are auto-fetched based on pincode
4. Create account and automatically log in

### User Login
1. Navigate to `/login`
2. Enter email and password
3. Access dashboard upon successful login

### Incident Management
1. **Create Incident**: Click "Create New Incident" on dashboard
2. **View Incidents**: All incidents listed on dashboard
3. **Edit Incident**: Click on incident to view/edit details
4. **Delete Incident**: Use delete button on incident detail page

### Incident Rules
- Users can only view and edit their own incidents
- Closed incidents cannot be edited
- Each incident gets a unique ID: FW + 5-digit number + Current Year
- Incident status: Open, In Progress, Closed
- Priority levels: High, Medium, Low

## Project Structure

```
task-job2/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Incident.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── incidents.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── ProtectedRoute.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── ForgotPassword.js
│   │   │   ├── Dashboard.js
│   │   │   ├── CreateIncident.js
│   │   │   └── IncidentDetail.js
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   └── incidentService.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Development

### Running in Development Mode

1. **Start MongoDB**: Ensure MongoDB is running locally or use MongoDB Atlas
2. **Start Backend**: `cd backend && npm run dev`
3. **Start Frontend**: `cd frontend && npm start`

### Environment Variables

#### Backend (.env)
- `PORT`: Server port (default: 5000)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `NODE_ENV`: Environment (development/production)

#### Frontend (.env)
- `REACT_APP_API_URL`: Backend API URL (default: http://localhost:5000/api)

## Features Implemented

### ✅ User Management
- User registration with validation
- Secure login with JWT tokens
- Password hashing with bcrypt
- Forgot password functionality
- Auto-fetch city/country from pincode

### ✅ Incident Management
- Create incidents with auto-generated unique IDs
- View all user incidents
- Edit incident details (except closed incidents)
- Delete incidents
- Priority and status management
- User-specific incident access

### ✅ Security
- JWT-based authentication
- Protected routes
- Input validation
- CORS configuration
- Password hashing

### ✅ UI/UX
- Responsive design with Tailwind CSS
- Modern, clean interface
- Loading states and error handling
- Intuitive navigation
- Form validation feedback

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in .env file
   - Verify database permissions

2. **CORS Issues**
   - Ensure backend CORS is configured
   - Check API URL in frontend .env

3. **Authentication Issues**
   - Clear browser localStorage
   - Check JWT secret in backend .env
   - Verify token expiration

4. **Port Conflicts**
   - Change PORT in backend .env
   - Update REACT_APP_API_URL in frontend .env

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Author

**Mohd Rihan**
- Assignment for Flexi World
- Head of Technology: Vipin Upadhyay

---

For any questions or support, please contact the development team.
