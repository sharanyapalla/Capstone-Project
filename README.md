# Women Support Portal – Capstone Project

## 1. Project Overview

The Women Support Portal is a web-based application designed to provide women with easy access to important information about their rights, government schemes, helpline services, and supporting organizations.

The portal helps users find useful resources through a simple interface with search and category filtering options.

## 2. Objectives

- To create awareness about women's rights.
- To provide information about government schemes.
- To make women helpline details easily accessible.
- To provide information about supporting organizations.
- To manage resources through an admin dashboard.

## 3. Technologies Used

**Frontend**
- React.js
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Tools**
- Visual Studio Code
- Postman
- GitHub

## 4. Main Features

### User Features
- View available support resources.
- Search resources by title.
- Filter resources by category.
- View detailed resource information.
- Access official website links.

### Admin Features
- Secure admin login.
- Add new resources.
- Edit existing resources.
- Delete resources.
- Manage resource information through the dashboard.

## 5. Resource Categories

- Rights
- Government Schemes
- Helplines
- Organizations

## 6. Project Structure

```text
Capstone-Project/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── Resources.js
│   │   ├── ResourceDetails.js
│   │   ├── AdminLogin.js
│   │   └── AdminDashboard.js
│   └── package.json
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── index.js
│   └── package.json
│
└── .gitignore
```

## 7. Installation and Execution

### Backend Setup

```bash
cd server
npm install
npm start
```

Configure the required environment variables in the server `.env` file.

### Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm start
```

The frontend runs at:

`http://localhost:3000`

The backend runs at:

`http://localhost:5000`

## 8. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/login | Admin login |
| GET | /api/resources | Get all resources |
| GET | /api/resources/:id | Get resource details |
| POST | /api/resources | Add resource |
| PUT | /api/resources/:id | Update resource |
| DELETE | /api/resources/:id | Delete resource |

Resource creation, updating, and deletion require admin authentication.

## 9. Security

- Password hashing using bcrypt.
- JWT-based admin authentication.
- Protected admin operations.
- Environment variables for sensitive configuration.

## 10. Conclusion

The Women Support Portal provides a centralized platform for accessing information related to women's rights, government schemes, helplines, and support organizations. It aims to improve awareness and make important support resources easier to find.

---

**Project Type:** Individual Capstone Project  
**Repository:** Capstone-Project
