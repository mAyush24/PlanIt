# Multi-Feature App

A comprehensive React application that combines expense tracking, note-taking, and todo list management in one place. Built with React, Vite, Tailwind CSS, and Auth0 authentication.

## Features

### 🏠 Dashboard
- Overview of all features with quick statistics
- Recent activity feed
- Quick action buttons for adding expenses, notes, and tasks

### 💰 Expense Tracker
- Add, edit, and delete expenses
- Categorize expenses (Food & Drinks, Transportation, Entertainment, etc.)
- Track spending with date and amount
- View total expenses and spending patterns

### 📝 Notes
- Create, edit, and delete notes
- Organize notes by categories (Work, Personal, Learning, etc.)
- Add tags for better organization
- Search functionality across all notes
- Rich text content support

### ✅ Todo List
- Add, edit, and delete tasks
- Set priorities (Low, Medium, High)
- Categorize tasks
- Set due dates with overdue tracking
- Mark tasks as complete/incomplete
- Filter tasks by status (All, Active, Completed)

### 🎨 Theme Support
- Light and dark mode
- Automatic theme persistence
- Smooth transitions between themes

### 🔐 Authentication
- Secure login with Auth0
- User profile management
- Protected routes

## Tech Stack

- **Frontend**: React 18 with JSX
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Authentication**: Auth0
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Backend**: Express.js with MongoDB
- **Database**: MongoDB Atlas

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Auth0 account
- MongoDB Atlas account (already configured)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Auth0

1. Go to [Auth0 Dashboard](https://manage.auth0.com/)
2. Create a new application or use an existing one
3. Set the application type to "Single Page Application"
4. Configure the following settings:

#### Allowed Callback URLs
```
http://localhost:5173, http://localhost:5173/
```

#### Allowed Logout URLs
```
http://localhost:5173, http://localhost:5173/
```

#### Allowed Web Origins
```
http://localhost:5173
```

5. Copy your **Domain** and **Client ID** from the Auth0 dashboard

### 3. Update Environment Variables

Create a `.env` file in the root directory:

```env
VITE_AUTH0_DOMAIN=your-auth0-domain.auth0.com
VITE_AUTH0_CLIENT_ID=your-auth0-client-id
```

### 4. Update Auth0 Configuration

Open `src/main.jsx` and replace the placeholder values:

```jsx
<Auth0Provider
  domain={import.meta.env.VITE_AUTH0_DOMAIN}
  clientId={import.meta.env.VITE_AUTH0_CLIENT_ID}
  authorizationParams={{
    redirect_uri: window.location.origin
  }}
>
```

### 5. Configure Tailwind CSS

Since you mentioned you'll configure Tailwind yourself, make sure to:

1. Install Tailwind CSS: `npm install -D tailwindcss postcss autoprefixer`
2. Initialize Tailwind: `npx tailwindcss init -p`
3. Configure your `tailwind.config.js` to include the source files
4. The app is already set up with Tailwind directives in `src/index.css`

### 6. Start Backend Server

```bash
cd server
npm install
npm run dev
```

The backend will start on `http://localhost:5000`

### 7. Start Frontend Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Project Structure

```
├── src/                    # Frontend source code
│   ├── components/         # Reusable UI components
│   │   ├── Navbar.jsx     # Navigation bar with theme toggle
│   │   └── Sidebar.jsx    # Sidebar with navigation and quick actions
│   ├── contexts/          # React contexts
│   │   └── ThemeContext.jsx # Theme management (dark/light mode)
│   ├── pages/             # Main page components
│   │   ├── Dashboard.jsx  # Main dashboard with overview
│   │   ├── Expenses.jsx   # Expense tracking page
│   │   ├── Notes.jsx      # Notes management page
│   │   ├── TodoList.jsx   # Todo list management page
│   │   └── Login.jsx      # Authentication page
│   ├── services/          # API services
│   │   └── api.js         # Backend API integration
│   ├── App.jsx            # Main app component with routing
│   ├── main.jsx           # App entry point with Auth0 provider
│   └── index.css          # Global styles and Tailwind directives
├── server/                 # Backend server
│   ├── config/            # Configuration files
│   │   └── db.js          # MongoDB connection
│   ├── models/            # Database models
│   │   ├── Expense.js     # Expense model
│   │   ├── Note.js        # Note model
│   │   └── Task.js        # Task model
│   ├── routes/            # API routes
│   │   ├── expenses.js    # Expense API endpoints
│   │   ├── notes.js       # Note API endpoints
│   │   └── tasks.js       # Task API endpoints
│   ├── server.js          # Express server
│   └── package.json       # Backend dependencies
├── package.json            # Frontend dependencies
└── README.md               # This file
```

## Key Features Implementation

### Quick Actions
- **Add Expense**: Green button in sidebar and dashboard
- **Add Note**: Blue button in sidebar and dashboard
- **Add Task**: Purple button in dashboard

### URL Parameters
The app supports URL parameters for quick access:
- `/expenses?action=add` - Opens add expense form
- `/notes?action=add` - Opens add note form
- `/todo?action=add` - Opens add task form

### Data Persistence
The app now uses MongoDB Atlas for data persistence:
- All data is stored in MongoDB with user-specific isolation
- Express.js backend API handles CRUD operations
- Data persists between sessions and is accessible from any device
- User authentication via Auth0 ensures data security

## Customization

### Adding New Categories
You can easily add new categories by updating the arrays in each component:
- **Expenses**: Update the `categories` array in `Expenses.jsx`
- **Notes**: Update the `categories` array in `Notes.jsx`
- **Tasks**: Update the `categories` array in `TodoList.jsx`

### Styling
The app uses Tailwind CSS utility classes. You can:
- Modify colors in `src/index.css` CSS variables
- Update component-specific styles
- Add custom Tailwind classes

### Adding New Features
The modular structure makes it easy to add new features:
1. Create a new page component
2. Add the route in `App.jsx`
3. Add navigation in `Sidebar.jsx`
4. Update the dashboard if needed

## Deployment

### Build for Production

```bash
npm run build
```

### Environment Variables for Production
Make sure to update your Auth0 configuration with your production domain:
- Update callback URLs
- Update logout URLs
- Update web origins

## Troubleshooting

### Common Issues

1. **Auth0 Login Not Working**
   - Check your domain and client ID
   - Verify callback URLs in Auth0 dashboard
   - Check browser console for errors

2. **Tailwind Styles Not Loading**
   - Ensure Tailwind is properly configured
   - Check that `src/index.css` is imported in `main.jsx`

3. **Build Errors**
   - Clear `node_modules` and reinstall dependencies
   - Check for syntax errors in JSX files

## Contributing

Feel free to customize and extend this app according to your needs. The modular structure makes it easy to:
- Add new features
- Modify existing functionality
- Update styling and themes
- Integrate with different backends

## License

This project is open source and available under the MIT License.
