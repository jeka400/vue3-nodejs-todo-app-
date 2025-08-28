# To-Do CRUD Fronednd Vue3 + Backend NodeJsApp

A simple CRUD application for managing tasks, 
built with **Vue 3 + Vite** on the frontend and 
**Node.js + Express + SQLite** on the backend. 
Axios is used for handling HTTP requests between the frontend and backend.

---

## Technologies

**Frontend**
- Vue 3 (Composition API with `<script setup>`)
- Vue Router
- Vite
- Axios

**Backend**
- Node.js
- Express.js
- Sequelize ORM with SQLite

---

## Getting Started

### Backend
1. Navigate to the backend folder  
   ```bash
    cd todolist-backend
    ````

2. Install dependencies

   ```bash
   npm install
   ```

3. Start the server

   ```bash
   node server.js
   ```

4. The API will be available at `http://localhost:3001/api/tasks`.


### Frontend

1. Navigate to the frontend folder

   ```bash
   cd todolist-frontend
   ```

2. Install dependencies

   ```bash
   npm install
   ```

3. Start the development server

   ```bash
   npm run dev
   ```

4. Open the app at `http://localhost:5173`.

---

## Features

* Display all tasks
* Create new tasks
* Delete tasks
* Edit task
* Communication between frontend and backend handled with Axios