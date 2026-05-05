# Application Flows - OXIDUR

## 1. Purchase Flow
1. User adds items to Cart.
2. User proceeds to Checkout.
3. System creates a "Pending" Order.
4. User initiates Mercado Pago payment.
5. Mercado Pago sends Webhook update.
6. System updates Order status to "Paid".
7. System notifies Admin via Dashboard.

## 2. Order Fulfillment Flow
1. Admin reviews "Paid" orders.
2. Admin updates status to "Shipped".
3. System updates Stock/Inventory quantities.
4. User tracks shipping via Dashboard.
5. Admin marks as "Delivered".

## 3. Product Management (Admin)
1. Admin enters Product Specs & Price.
2. Admin uploads Image.
3. System validates & pushes to MongoDB.
4. Storefront instantly reflects new items.
