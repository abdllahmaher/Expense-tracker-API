# Expense API

A RESTful API for managing personal expenses with user authentication and filtering capabilities.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (jsonwebtoken) with bcryptjs hashing
- **Validation:** express-validator
- **Documentation:** Swagger/OpenAPI
- **Other:** dotenv, cors, nodemon

## Features

- User registration and login with JWT authentication
- CRUD operations for expenses
- Expense filtering by date period (week, month, 3 months, custom range)
- Categorized expenses (Food, Transport, Entertainment, Tech, Health, Other)
- Centralized error handling middleware
- Input validation on all endpoints
- API documentation via Swagger UI

## Project Structure

```
src/
├── app.js                    # Application entry point
├── config/
│   └── db.js                # MongoDB connection
├── controllers/
│   ├── authController.js    # Authentication logic
│   └── expenseController.js # Expense CRUD logic
├── models/
│   ├── User.js             # User schema
│   └── Expense.js          # Expense schema
├── routes/
│   ├── authRoutes.js       # Auth endpoints
│   └── expenseRoutes.js    # Expense endpoints
├── middleware/
│   ├── auth.js             # JWT verification
│   ├── errorHandler.js     # Global error handling
│   ├── expenseValidation.js # Expense input validation
│   └── userValidation.js  # User input validation
└── utils/
    ├── appError.js         # Custom error class
    ├── jwt.js              # Token generation
    └── statusText.js       # Status constants
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login and receive JWT token

### Expenses (Protected)
- `GET /expenses?period=week|month|3months|custom` - Get all expenses with optional filtering
- `POST /expenses` - Create a new expense
- `PUT /expenses/:id` - Update an expense
- `DELETE /expenses/:id` - Delete an expense

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```

4. Start the development server:
   ```bash
   npm start
   ```

The API will be available at `http://localhost:5000` and Swagger docs at `http://localhost:5000/api-docs`.

## Expense Model

```javascript
{
  amount: Number,      // Required, must be numeric
  description: String, // Required, max 100 characters
  date: Date,         // Defaults to current date
  category: String,    // One of: Food, Transport, Entertainment, Tech, Health, Other
  userId: ObjectId     // Reference to User, immutable
}
```
