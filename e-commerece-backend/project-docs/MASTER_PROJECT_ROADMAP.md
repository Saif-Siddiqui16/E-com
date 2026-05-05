# 🚀 OXIDUR® MASTER ROADMAP (Hinglish Version)

Is doc mein humne step-by-step bataya hai ki front-end aur back-end kaise connect honge.

---

## 👤 1. USER FLOW (Customer kya-kya karega?)

1.  **Home & Shop Section**: User website par aakar paint products dekhega. Sara data Backend ki `GET /api/products` API se fetch hoga (Par abhi humne temporary `DUMMY_DATA` use kiya hai).
2.  **Product Details**: User kisi bhi paint par click karke uska **Size** aur **Color** select karega.
3.  **Cart Process**: User product ko Cart mein add karega aur **Checkout** button dabayega.
4.  **Checkout & Payment**: 
    - User apni shipping details bharega.
    - Phir **Mercado Pago API** se payment confirm hogi.
    - Payment success hote hi, data Backend pe jayega order save karne ke liye.

---

## 🛡️ 2. ADMIN FLOW (Admin kaise control karega?)

Admin ke paas poora control panel (Sidebar) hai:

- **Dashboard**: Yahan admin check karega ki total revenue kitni hui aur kitne orders pending hain.
- **Inventory (Manage Products)**: 
    - Naya product add karne ke liye admin detail bharega.
    - Photo upload karne ke liye **Cloudinary API** ka use hoga.
- **Orders Section**: Admin dekh sakta hai kisne kya kharida aur wo order ka status (Pending se Shipped) update kar sakta hai.
- **Offers**: Admin yahan se "Mega Offers" ko ON ya OFF kar sakta hai.

---

## 🔌 3. THIRD-PARTY APIs (Bahar ki APIs ka use)

- **Mercado Pago**: Online payment handle karne ke liye.
- **Cloudinary**: Products ki photos high-quality mein store karne ke liye.
- **MongoDB Atlas**: Poora database online save rakhne ke liye.

---

## 📝 IMPORTANT NOTE
Abhi humne API integrate nahi ki hai, isliye hum **LocalStorage** aur **Dummy Data** use kar rahe hain. Baad mein bas database connect karna hai aur website live ho jayegi!
