# 🔗 OXIDUR: Workflow & Connectivity Documentation

This guide describes how the Frontend and Backend interact to form a functional e-commerce ecosystem.

## 1. User Authentication Flow
1. **Frontend**: User enters credentials in `UserLogin.jsx` or `AdminLogin.jsx`.
2. **API**: `POST /api/auth/login` sends data to Node.js.
3. **Backend**: Controller validates email and verifies password via Bcrypt.
4. **Token**: System generates a JWT and sends it back to the browser.
5. **Storage**: Frontend saves Token in `localStorage` and updates Auth Context.

## 2. Product & Inventory Flow
1. **Database**: Products are stored in MongoDB.
2. **Shop**: `ShopPage.jsx` calls `GET /api/products` on page load.
3. **Admin**: `AdminProducts.jsx` allows adding/editing products which triggers `POST/PUT` requests.
4. **Real-time**: When a purchase is completed, the backend decrements the `stock` count in the `Product` model.

## 3. Order & Payment Lifecycle (The "Mercado Pago" Chain)
1. **Cart**: User adds items to the Cart using `CartContext`.
2. **Checkout**: User fills shipping details in `CheckoutPage.jsx`.
3. **Order Creation**: Frontend sends `orderData` to `POST /api/orders`.
4. **Payment Init**: Backend calls Mercado Pago API to create a `Preference ID`.
5. **Redirect**: User pays on the Mercado Pago official portal.
6. **Webhook**: Mercado Pago notifies our server (`POST /api/payments/webhook`) of the successful payment.
7. **Confirmation**: Order status in DB changes to `PAID`. Frontend redirects to `OrderConfirmationPage.jsx`.

## 4. Admin Management Flow
- **Analytics**: `AdminDashboard.jsx` fetches `Financial Ledger` data to show total revenue and recent activity.
- **Stock Control**: If a product's stock falls below a threshold, the Admin Panel displays a "Low Stock" alert.
- **Order Processing**: Admin manually updates shipping status to "Shipped" via the Admin Orders tab.

## 5. Security Protocols
- **Authorization**: Protected routes (`ProtectedRoute`) block unauthorized access by verifying the JWT.
- **Role Control**: The server checks if the user's role is `ADMIN` before allowing CRUD operations on products.
