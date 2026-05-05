# API Specification - OXIDUR

## 1. Authentication
- `POST /api/auth/register`: Create new user.
- `POST /api/auth/login`: Authenticate and return JWT.

## 2. Products
- `GET /api/products`: Fetch all products.
- `GET /api/products/:id`: Fetch single product.
- `POST /api/products` (Admin): Create new product.

## 3. Orders
- `POST /api/orders`: Create new order.
- `GET /api/orders/my-orders`: Fetch current user orders.
- `GET /api/orders/all` (Admin): Fetch all project orders.

## 4. Payments
- `POST /api/payments/create-preference`: Init Mercado Pago.
- `POST /api/payments/webhook`: Handle IPN notifications.

## 5. Offers
- `GET /api/offers`: Fetch active promotional bundles.
