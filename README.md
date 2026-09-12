# Login Interface with OTP Verification

A simple full-stack Login Interface project built using **HTML, CSS, JavaScript, Node.js, and Express.js**.

The project provides:
- OTP verification page
- User registration
- User login
- Login success/home page
- Logout functionality
- REST API using Express.js
- CORS support
- Responsive glass-style user interface

## Project Structure

```text
pj-1-(Login interface)/
│
├── backend/
│   ├── node_modules/
│   ├── package.json
│   ├── package-lock.json
│   ├── server.js
│   └── users.json
│
├── frontend/
│   ├── index.html
│   ├── register.html
│   ├── login.html
│   ├── home.html
│   ├── script.js
│   └── style.css
│
└── README.md
```

> **Important:** `node_modules` should normally not be uploaded to GitHub. It can be recreated using `npm install`.

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript
- Google Fonts (Outfit)

### Backend
- Node.js
- Express.js
- Body Parser
- CORS

## Main Features

### 1. OTP Verification
The user enters a mobile number or email and requests an OTP.

The backend generates a 6-digit OTP and temporarily stores it in memory.

For this development version, the OTP is returned to the frontend and also printed in the backend console.

### 2. User Registration
After OTP verification, the user is redirected to the registration page.

The user provides:
- Username
- User ID
- Password

The backend checks whether the username already exists and creates the user account in the current server session.

### 3. User Login
The login page accepts:
- Username
- User ID
- Password

The backend validates all three values.

If the credentials are correct, the user is redirected to the home page.

### 4. Home Page
After successful login, the application displays a successful-login message and provides a Logout button.

### 5. Logout
Logout redirects the user back to the OTP verification page.

## Backend API

The Express server runs on:

```text
http://localhost:3000
```

### Send OTP

```text
POST /send-otp
```

Request:

```json
{
  "mobile": "9876543210"
}
```

### Verify OTP

```text
POST /verify-otp
```

Request:

```json
{
  "mobile": "9876543210",
  "otp": "123456"
}
```

### Register

```text
POST /register
```

Request:

```json
{
  "username": "akhil",
  "userid": "AKHIL001",
  "password": "12345"
}
```

### Login

```text
POST /login
```

Request:

```json
{
  "username": "akhil",
  "userid": "AKHIL001",
  "password": "12345"
}
```

## Requirements

Install the following before running the project:

- Node.js
- npm
- A web browser such as Chrome or Edge

Check Node.js:

```bash
node -v
```

Check npm:

```bash
npm -v
```

## How to Run the Project

### Step 1: Open the project folder

Open Command Prompt or PowerShell and go to the backend folder:

```bash
cd "pj-1-(Login interface)\backend"
```

### Step 2: Install dependencies

Run:

```bash
npm install
```

This installs:

- express
- body-parser
- cors

### Step 3: Start the backend

Run:

```bash
node server.js
```

You should see:

```text
Server running on port 3000
```

### Step 4: Open the application

Open a browser and visit:

```text
http://localhost:3000
```

Because Express serves the frontend folder, the frontend pages are available through the same server.

## Application Flow

```text
OTP Verification
       │
       ▼
   Send OTP
       │
       ▼
  Verify OTP
       │
       ▼
 Registration
       │
       ▼
     Login
       │
       ▼
 Home Page
       │
       ▼
    Logout
       │
       ▼
OTP Verification
```

## Important Development Notes

### OTP

The current project does **not send a real SMS or email**.

The generated OTP is displayed by the application and printed in the backend console. This is suitable for a college/demo project, but a production application should use a real OTP service.

### User Data

The current `server.js` stores registered users in:

```javascript
let users = [];
```

This means registered users are stored only in server memory and are lost whenever the Node.js server restarts.

Although `backend/users.json` exists in the project, the current `server.js` does not read from or write to that file.

For a production-ready version, use a database such as:
- MongoDB
- MySQL
- PostgreSQL
- SQLite

### Password Security

The current project keeps passwords in plain text in server memory. Do not use this approach for a real application.

A production application should hash passwords using a secure password-hashing library such as bcrypt.

### OTP Security

For production:
- Do not return the OTP in the API response.
- Do not display the OTP on the frontend.
- Add OTP expiration.
- Limit OTP attempts.
- Use HTTPS.
- Send OTP through a trusted SMS/email provider.

## GitHub Upload

Place this file directly inside the main project folder:

```text
pj-1-(Login interface)/
└── README.md
```

The final structure should be:

```text
pj-1-(Login interface)/
├── backend/
├── frontend/
└── README.md
```

Do **not** put the README inside `backend` or `frontend`.

## Recommended `.gitignore`

Before uploading the project to GitHub, create a file named:

```text
.gitignore
```

inside the main project folder and add:

```gitignore
backend/node_modules/
```

This prevents the large `node_modules` folder from being uploaded.

## Future Improvements

Possible improvements include:

- Real SMS/email OTP service
- Database integration
- Password hashing 
- JWT-based authentication
- Session management
- Forgot-password functionality
- Password reset using OTP
- User profile page
- Better validation
- Login attempt limits
- HTTPS
- Environment variables for secrets
- Production deployment

## Author

**Teki Akhil Venkat**

B.Tech – Computer Science / AIML

## License

This project is intended for educational and demonstration purposes.
