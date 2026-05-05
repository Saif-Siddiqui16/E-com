# 🛠 OXIDUR Backend System Design & Roadmap

This document outlines the backend architecture planned based on the existing OXIDUR frontend.

## 1. Technlogy Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Atlas)
- **ODM**: Mongoose
- **Auth**: JWT (JSON Web Tokens)
- **Security**: Bcrypt.js (Password hashing)
- **Communications**: Axios (Frontend) <-> CORS (Backend)
- **Payments**: Mercado Pago API SDK

## 2. API Routes Structure

### 🔓 Public Routes (Storefront)
- `GET /api/products`: Fetch all live products.
- `GET /api/products/:id`: Fetch specific product details.
- `GET /api/offers`: Fetch active promo bundles.
- `POST /api/auth/register`: Customer sign-up.
- `POST /api/auth/login`: Customer login.

### 🔐 User Routes (Dashboard)
- `GET /api/orders/my-orders`: List of orders for the logged-in user.
- `GET /api/user/profile`: Manage user details and addresses.
- `POST /api/payments/create-preference`: Initiate Mercado Pago checkout.

### 🛡 Admin Routes (Control Panel)
- `GET /api/admin/stats`: Total revenue, low stock alerts, order counts.
- `GET /api/admin/orders`: List all orders in the system.
- `PUT /api/admin/orders/:id`: Update shipping status (Processing -> Shipped).
- `POST /api/admin/products`: Create new products.
- `PUT /api/admin/products/:id`: Update product price/stock.
- `DELETE /api/admin/products/:id`: Remove product from inventory.

## 3. Database Models (Mongoose)

### 👤 User Model
```javascript
{
  name, email, password, role ('admin'|'customer'), 
  addresses: [{ street, city, zip }],
  createdAt
}
```

### 📦 Product Model
```javascript
{
  name, sku, price, stock, category, 
  images: [String], status ('Active'|'Low Stock'),
  variants: { sizes: [String], colors: [String] }
}
```

### 🧾 Order Model
```javascript
{
  userId, items: [], totalAmount, 
  paymentStatus ('paid'|'pending'), 
  shippingStatus ('processing'|'shipped'|'delivered'),
  paymentMethod, transactionId
}
```

## 4. Folder Structure (Inside /backend)
```text
├── config/             # Mongo Connection Logic
├── controllers/        # Request Handlers (The "Brain")
├── models/             # Database Schemas
├── routes/             # API Endpoints
├── middleware/         # Auth & Role Checks
├── utils/              # PDF/Invoice Helpers
└── index.js            # Main Server File
```
