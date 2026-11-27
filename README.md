# 🛒 ShopSphere – Full-Stack E-Commerce Platform

ShopSphere is a full-stack e-commerce web application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

The platform provides a complete online shopping experience with customer authentication, product browsing, shopping cart, order placement, and an administrative dashboard for managing products and orders.

## ✨ Features

### Customer Features
- User registration and login
- Secure authentication using JWT
- Browse available products
- View product details
- Add products to shopping cart
- Update product quantities and remove items
- Place orders using Cash on Delivery
- View order information

### Admin Features
- Admin authentication and role-based access
- Add new products
- Edit existing products
- Manage product availability
- View customer orders
- Update order statuses
- Admin dashboard

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- Tailwind CSS
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt

### Development Tools
- Visual Studio Code
- Git and GitHub
- MongoDB Compass

## 📁 Project Structure

```text
ShopSphere/
│
├── client/
│   ├── public/
│   │   └── images/
│   ├── src/
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── app.js
│   ├── seed.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ShopSphere
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file using `.env.example`.

Configure:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/shopsphere?replicaSet=rs0
JWT_SECRET=your_secure_secret
CLIENT_URL=http://localhost:5173
```

Start MongoDB and initialize the database:

```bash
npm run seed
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file using `.env.example`.

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

http://localhost:5173

## 🔐 Security

- Passwords are hashed using bcrypt.
- JWT-based authentication.
- Role-based authorization for administrative operations.
- Environment variables are used for sensitive configuration.
- Actual `.env` files and credentials should never be committed to GitHub.

## 🧪 Testing

The backend includes automated API tests using Jest and Supertest.

Run:

```bash
cd server
npm test
```

## 💳 Payment Method

The current application supports Cash on Delivery (COD). Online payment gateway integration is not included.

## 🚀 Future Improvements

- Online payment gateway integration
- Product search and advanced filtering
- Product reviews and ratings
- Wishlist functionality
- Email notifications
- AWS cloud deployment

## 👨‍💻 Developer

Developed as a full-stack web development project using the MERN stack.

---

**ShopSphere – Your Shopping Destination.**