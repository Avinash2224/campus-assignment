# MERN Todo App

This is a simple Todo application built using the MERN stack (MongoDB, Express, React, Node.js).

## Deployed App

[Link to deployed app](https://campus-assignment-37cg.vercel.app)

## Schema Design

The application uses two main models: `User` and `Task`.

### User Schema

```javascript
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    resetToken:{type:String,required:false},
})
```

### Task Schema

```javascript
const taskInstance = mongoose.Schema({
    title:{type:String, required:true},
    description:{type:String, required:true},
    userId:{type:String, required:true},
    completed:{type:Boolean, required:true}
}, {timestamps:true});
```

## Module & Class Structure

### Backend

```
backend
├── controllers
│   ├── userController.js   // Handles user registration and login
│   └── taskController.js     // Handles CRUD operations for tasks
├── middleware
│   └── requireAuth.js      // Middleware to protect routes
├── models
│   ├── userModel.js        // User schema
│   └── taskModel.js        // Task schema
├── routes
│   ├── userRoute.js        // Routes for user authentication
│   └── taskRoute.js        // Routes for task management
└── index.js                // Express server setup
```

### Frontend

```
frontend
├── src
│   ├── components
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── AllTask.jsx
│   │   ├── CompletedTask.jsx
│   │   └── CreateTask.jsx
│   ├── context
│   │   ├── TaskContext.js
│   │   └── TokenContext.js
│   ├── App.js
│   └── index.js
```

## AI Prompts Used

*   **Initial Project Setup:** "Create a new MERN stack project with a standard folder structure for frontend and backend." - This helped to quickly bootstrap the project with a clean and organized directory structure.
*   **Component Generation:** "Generate a React component for a login form with email and password fields." - This prompt was used to create the basic structure of the login component, which was then customized.
*   **Backend API Scaffolding:** "Create an Express route to handle a POST request for user login." - This helped to quickly generate the boilerplate code for the login API endpoint.
*   **Schema Definition:** "Define a Mongoose schema for a `Task` with fields for title, description, and completion status." - This prompt was used to create the initial schema for the `Task` model.
*   **Bug Fixing:** "My React component is not re-rendering after the state changes. What are the possible reasons?" - This prompt was used to troubleshoot and identify issues with component lifecycle and state management.

## Test Plan

### Positive Test Cases

*   A new user can successfully register with a unique email.
*   A registered user can log in with correct credentials.
*   A logged-in user can create a new task.
*   A logged-in user can view all their tasks.
*   A logged-in user can mark a task as complete.
*   A logged-in user can delete a task.

### Negative Test Cases

*   A user cannot register with an existing email.
*   A user cannot log in with incorrect credentials.
*   A user cannot create a task with an empty title or description.
*   A user cannot access the tasks page without being logged in.

### Edge Test Cases

*   A user can have multiple tasks with the same title.
*   A user can have tasks with very long descriptions.
*   The application handles server errors gracefully.

## Reflection

If I had more time, I would improve the following:

*   **User Experience:** Implement drag-and-drop functionality to reorder tasks.
*   **Real-time Updates:** Use WebSockets to provide real-time updates across multiple clients.
*   **Testing:** Write comprehensive unit and integration tests for both the frontend and backend.
*   **Styling:** Improve the overall UI/UX of the application with a more polished design.
*   **Security:** Implement more robust security measures, such as rate limiting and input validation.
