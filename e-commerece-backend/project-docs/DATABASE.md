# Database Schema - OXIDUR (MongoDB)

## 1. Users Collection
- `name`: String
- `email`: String (Unique)
- `password`: String (Hashed)
- `role`: Enum ['customer', 'admin']
- `addresses`: Array [Object]

## 2. Products Collection
- `name`: String
- `description`: String
- `price`: Number
- `stock`: Number
- `category`: String
- `images`: Array [String]
- `specs`: Object

## 3. Orders Collection
- `userId`: Reference (Users)
- `items`: Array [Object]
- `totalAmount`: Number
- `paymentStatus`: Enum ['pending', 'paid', 'refunded']
- `shippingStatus`: Enum ['processing', 'shipped', 'delivered', 'cancelled']
- `paymentMethod`: String (Mercado Pago / Transfer)
- `transactionId`: String

## 4. Offers Collection
- `title`: String
- `badge`: String
- `description`: String
- `discountPrice`: Number
- `originalPrice`: Number
- `includedItems`: Array [Reference Products]
- `status`: Enum ['active', 'inactive']
