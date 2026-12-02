# Mandatory II - Node.js

A fullstack authentication and authorization system
using Express, Svelte and SQLite.

## Features

- Login, logout and signup
- Password hashing with bcrypt
- Session based authentication
- Protected routes
- Toast notifications
- Welcome email using Nodemailer and Ethereal

## How to run the project

Node.js version used: v24.19.0

### Backend

```bash
cd server
npm install
```

Create a `.env` file based on `.env.example`.

Generate a session key:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Add the generated key to SESSION_KEY in your `.env` file.

Create the database:

```bash
node database/createDatabase.js
```

Start the server:

```bash
node app.js
```

Backend: http://localhost:8080

### Frontend

In another terminal, from the project root:

```bash
cd client
npm install
npm run dev
```

Frontend: http://localhost:5173

## Test user

A test user is created when initializing the database.

- Email: test@example.com
- Password: hunter12

You can also create your own user on the signup page.

## Email

Emails are simulated using Ethereal.
The preview URL is printed in the backend terminal.
