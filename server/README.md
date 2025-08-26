# Multi-Feature App Backend

Backend API server for the Multi-Feature App with MongoDB integration.

## Features

- **MongoDB Integration**: Uses MongoDB Atlas for data persistence
- **User-specific Data**: All data is associated with Auth0 user IDs
- **RESTful API**: Clean REST endpoints for expenses, notes, and tasks
- **Security**: Helmet, CORS, and rate limiting for security
- **Error Handling**: Comprehensive error handling and validation

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Security**: Helmet, CORS, Rate Limiting
- **Development**: Nodemon for hot reloading

## Prerequisites

- Node.js (v16 or higher)
- MongoDB Atlas account
- The MongoDB connection string is already configured

## Setup Instructions

### 1. Install Dependencies

```bash
cd server
npm install
```

### 2. Start the Server

#### Development Mode (with auto-reload)
```bash
npm run dev
```

#### Production Mode
```bash
npm start
```

The server will start on port 5000 (or the port specified in your environment variables).

## API Endpoints

### Expenses

- `GET /api/expenses/:userId` - Get all expenses for a user
- `POST /api/expenses` - Create a new expense
- `PUT /api/expenses/:id` - Update an expense
- `DELETE /api/expenses/:id` - Delete an expense
- `GET /api/expenses/:userId/stats` - Get expense statistics

### Notes

- `GET /api/notes/:userId` - Get all notes for a user (with search and category filtering)
- `POST /api/notes` - Create a new note
- `PUT /api/notes/:id` - Update a note
- `DELETE /api/notes/:id` - Delete a note
- `GET /api/notes/:userId/stats` - Get note statistics

### Tasks

- `GET /api/tasks/:userId` - Get all tasks for a user (with filtering)
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task
- `PATCH /api/tasks/:id/toggle` - Toggle task completion
- `GET /api/tasks/:userId/stats` - Get task statistics

## Database Models

### Expense Model
- `userId`: Auth0 user ID
- `description`: Expense description
- `amount`: Expense amount
- `category`: Expense category
- `date`: Expense date
- `timestamps`: Created and updated timestamps

### Note Model
- `userId`: Auth0 user ID
- `title`: Note title
- `content`: Note content
- `tags`: Comma-separated tags
- `category`: Note category
- `timestamps`: Created and updated timestamps

### Task Model
- `userId`: Auth0 user ID
- `title`: Task title
- `description`: Task description
- `priority`: Task priority (low/medium/high)
- `dueDate`: Task due date
- `category`: Task category
- `completed`: Completion status
- `timestamps`: Created and updated timestamps

## Security Features

- **CORS**: Configured for frontend domains
- **Helmet**: Security headers
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Input Validation**: Mongoose schema validation
- **User Isolation**: All data is scoped to user ID

## Environment Variables

The MongoDB connection string is hardcoded in `config/db.js` for simplicity. In production, you should:

1. Create a `.env` file
2. Move the connection string to environment variables
3. Update the database connection to use `process.env.MONGODB_URI`

## Database Indexes

The models include optimized indexes for:
- User ID queries
- Date-based sorting
- Category filtering
- Text search (for notes)
- Priority and completion status (for tasks)

## Error Handling

- Comprehensive try-catch blocks
- HTTP status codes
- Descriptive error messages
- Console logging for debugging

## Development

### File Structure
```
server/
├── config/
│   └── db.js          # MongoDB connection
├── models/
│   ├── Expense.js     # Expense model
│   ├── Note.js        # Note model
│   └── Task.js        # Task model
├── routes/
│   ├── expenses.js    # Expense routes
│   ├── notes.js       # Note routes
│   └── tasks.js       # Task routes
├── server.js          # Main server file
├── package.json       # Dependencies
└── README.md          # This file
```

### Adding New Features

1. Create a new model in `models/`
2. Create routes in `routes/`
3. Add the route to `server.js`
4. Update the frontend API service

## Production Deployment

1. Set `NODE_ENV=production`
2. Update CORS origins for production domain
3. Use environment variables for sensitive data
4. Set up proper logging
5. Configure MongoDB Atlas for production use

## Troubleshooting

### Common Issues

1. **MongoDB Connection Failed**
   - Check your internet connection
   - Verify the connection string
   - Check MongoDB Atlas network access settings

2. **CORS Errors**
   - Verify the frontend URL is in the CORS configuration
   - Check that the frontend is making requests to the correct backend URL

3. **Data Not Loading**
   - Check the browser console for errors
   - Verify the user ID is being passed correctly
   - Check the backend logs for errors

### Debug Mode

To enable debug logging, add this to your environment:
```bash
DEBUG=app:*
```

## API Response Format

All API responses follow this format:

**Success Response:**
```json
{
  "data": {...},
  "message": "Success message"
}
```

**Error Response:**
```json
{
  "error": "Error message",
  "status": 400
}
```

## Rate Limiting

The API includes rate limiting to prevent abuse:
- 100 requests per 15 minutes per IP address
- Customizable in `server.js`

## Health Check

The server includes a health check endpoint:
- `GET /health` - Returns server status and timestamp

This can be used by monitoring tools to check if the server is running.
