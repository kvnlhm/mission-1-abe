# EduCourse API

A RESTful API for an educational course management system built with Node.js, Express, and MySQL.

## 🚀 Features

- **User Authentication**: Registration, login, and email verification
- **Course Management**: CRUD operations for courses/kelas
- **File Upload**: Support for file uploads
- **JWT Authentication**: Secure token-based authentication
- **Email Verification**: Gmail integration for user verification
- **Database Integration**: MySQL database with proper data modeling

## 📋 Prerequisites

- Node.js (v18 or higher)
- MySQL Database
- Gmail account with App Password for email verification

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mission1abe
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   # Database Configuration
   MYSQL_HOST=localhost
   MYSQL_USER=your_username
   MYSQL_PASSWORD=your_password
   MYSQL_DATABASE=your_database
   
   # JWT Secret
   JWT_SECRET=your_jwt_secret_key
   
   # Email Configuration (Gmail)
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   ```

4. **Database Setup**
   
   - Create a MySQL database
   - Import the database schema from `database_design.sql`
   - The application will automatically create necessary tables

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:3000`

## 📚 API Documentation

### Base URL
```
http://localhost:3000
```

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "fullname": "John Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### User Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Verify Email
```http
GET /api/auth/verify-email?token=verification_token
```

### Course (Kelas) Endpoints

#### Get All Courses
```http
GET /api/kelas
```

#### Get Course by ID
```http
GET /api/kelas/:id
```

#### Create New Course
```http
POST /api/kelas
Content-Type: application/json
Authorization: Bearer <jwt_token>

{
  "class_name": "React Fundamentals",
  "description": "Learn React basics",
  "price": 99.99,
  "tutor_id": 1,
  "category_id": 1,
  "difficulty_level": "beginner",
  "duration_hours": 20,
  "thumbnail_url": null,
  "is_active": 1
}
```

#### Update Course
```http
PATCH /api/kelas/:id
Content-Type: application/json
Authorization: Bearer <jwt_token>

{
  "class_name": "Updated Course Name",
  "price": 149.99
}
```

#### Delete Course
```http
DELETE /api/kelas/:id
Authorization: Bearer <jwt_token>
```

### Advanced Course Endpoints

#### Get Courses with Filters (Protected)
```http
GET /api/course?level=beginner&category=1&search=react&sortBy=price
Authorization: Bearer <jwt_token>
```

**Query Parameters:**
- `level`: Filter by difficulty level (beginner, intermediate, advanced)
- `category`: Filter by category ID
- `search`: Search in course name and description
- `sortBy`: Sort by (name, price, level, duration, created)
- `active`: Filter by active status (true/false)

### File Upload (Protected)

```http
POST /api/upload
Authorization: Bearer <jwt_token>
Content-Type: multipart/form-data

file: <file>
```

## 🏗️ Project Structure

```
mission1abeV2/
├── src/
│   ├── config/          # Configuration files
│   │   ├── database.js  # Database connection
│   │   └── email.js     # Email service configuration
│   ├── controllers/     # Business logic controllers
│   │   ├── AuthController.js
│   │   ├── KelasController.js
│   │   └── UploadController.js
│   ├── models/          # Data models
│   │   ├── KelasModel.js
│   │   └── UserModel.js
│   ├── routes/          # API routes
│   │   ├── index.js
│   │   ├── authRoutes.js
│   │   ├── kelasRoutes.js
│   │   ├── courseRoutes.js
│   │   └── uploadRoutes.js
│   ├── middleware/      # Custom middleware
│   │   ├── auth.js      # JWT authentication
│   │   └── upload.js    # File upload middleware
│   └── utils/           # Utility functions
├── uploads/             # File upload directory
├── app.js              # Main application file
├── database.js         # Legacy database file
├── database_design.sql # Database schema
├── package.json        # Dependencies and scripts
└── .env                # Environment variables
```

## 🔧 Configuration

### Database Setup
1. Install MySQL
2. Create a database
3. Run the SQL script from `database_design.sql`
4. Update `.env` with your database credentials

### Email Setup (Gmail)
1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password from Google Account settings
3. Add your email and app password to `.env`

## 🧪 Testing

### Test the API
1. Start the server: `npm run dev`
2. Open `http://localhost:3000/` in your browser to see server info
3. Use Postman or any API client to test endpoints

### Example Test Requests

**Test server status:**
```bash
curl http://localhost:3000/
```

**Get all courses:**
```bash
curl http://localhost:3000/api/kelas
```

**Register a user:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"fullname":"Test User","username":"testuser","password":"password123","email":"test@example.com"}'
```

## 🔒 Authentication

The API uses JWT (JSON Web Tokens) for authentication:

1. Register a user to get an account
2. Login to receive a JWT token
3. Include the token in the `Authorization` header for protected endpoints:
   ```
   Authorization: Bearer <your_jwt_token>
   ```

## 📝 Response Format

All API responses follow this format:

**Success Response:**
```json
{
  "message": "Success message",
  "data": { ... }
}
```

**Error Response:**
```json
{
  "error": "Error message",
  "message": "Detailed error description"
}
```

## 🐛 Troubleshooting

### Common Issues

1. **Server won't start**: Check if port 3000 is available
2. **Database connection failed**: Verify MySQL credentials in `.env`
3. **Email verification not working**: Check Gmail app password setup
4. **404 errors**: Ensure you're using the correct endpoint URLs

### Server Logs
The application provides detailed console logs for debugging:
- Database connection status
- Email service initialization
- API request logs
- Error details

## 📄 License

This project is licensed under the ISC License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues and questions, please refer to the troubleshooting section or create an issue in the repository.
