# System Architecture - OXIDUR

## 1. Tech Stack
- **Frontend**: React.js, Tailwind CSS, Framer Motion.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Atlas) via Mongoose.
- **Authentication**: JWT (JSON Web Tokens) + Bcrypt.js.
- **Payments**: Mercado Pago SDK.

## 2. Directory Structure (Backend)
```text
backend/
├── config/             # DB connection & Globals
├── controllers/        # Request Logic
├── models/             # Mongoose Schemas
├── routes/             # API Endpoints
├── middleware/         # Auth & Validation
├── utils/              # Helpers (Invoices, etc)
└── server.js           # Entry Point
```

## 3. Communication
- REST API pattern.
- JSON data exchange.
- CORS enabled for Frontend-Backend handshake.
