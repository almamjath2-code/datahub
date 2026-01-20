# DataHub Backend API

A RESTful backend API for DataHub web application built with Node.js, Express.js, and MySQL.

## Features

- User authentication with JWT
- Role-based access control (client, analyst)
- Data post management with file uploads
- Contact access for analysts
- MVC architecture
- CORS enabled

## Tech Stack

- Node.js
- Express.js
- MySQL
- JWT for authentication
- Multer for file uploads
- bcryptjs for password hashing

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Set up MySQL database:
   - Create a MySQL database
   - Run the schema.sql file to create tables

3. Configure environment variables in `.env`:
   ```
   DB_HOST=localhost
   DB_USER=your_db_user
   DB_PASSWORD=your_db_password
   DB_NAME=datahub
   JWT_SECRET=your_jwt_secret
   PORT=5000
   ```

4. Start the server:
   ```
   npm start
   ```

   For development:
   ```
   npm run dev
   ```

## API Endpoints

### Authentication
- POST /api/auth/register - Register a new user
- POST /api/auth/login - Login user

### Posts
- POST /api/posts - Create a new post (with optional file upload)
- GET /api/posts - Get all posts
- GET /api/posts/:id - Get a single post
- DELETE /api/posts/:id - Delete own post

### Contacts
- GET /api/contacts - Get all contacts (analyst only)

## Usage

All protected routes require a Bearer token in the Authorization header.

Example login request:
```
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "password"
}
```

Response:
```
{
  "token": "jwt_token_here"
}
```

Use the token for subsequent requests:
```
Authorization: Bearer jwt_token_here
```

## File Uploads

Posts can include file uploads (Excel/CSV). Files are stored in the `uploads/` directory.

## Troubleshooting

- Ensure MySQL is running and credentials are correct.
- Check that the database and tables are created using schema.sql.
- Verify JWT_SECRET is set in .env.
- For file uploads, ensure the uploads directory exists and is writable.