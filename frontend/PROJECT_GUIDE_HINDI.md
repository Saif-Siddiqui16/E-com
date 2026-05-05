# 🚀 OXIDUR® Project Guide (Simple Hinglish)

Is guide mein humne project ke features ka pura "Logic" easy language mein samjhaya hai.

---

## 👥 1. CUSTOMER JOURNEY 

*   **Shopping**: User website par products browse karega. Frontend sara data 'GET /api/products' API se lega (abhi humne dummy data use kiya hai).
*   **Cart & Checkout**: User pasandida paint cart mein dal kar "Pay Now" dabayega. Yahan **Mercado Pago** payment handle karega.

---

## 🛡️ 2. ADMIN POWER (Control Panel)

Admin sidebar mein ye main options hain:

*   **Dashboard**: Business ki health (Sales/Revenue) check karne ke liye.
*   **Inventory**: Naya maal add karne ke liye. Image upload **Cloudinary** ke through hogi.
*   **Orders**: Order ka status (Paid/Shipped) manage karne ke liye.

---

## 🔌 3. API & CONNECTION (Backend Setup)

Humnay project aise banaya hai ki baad mein smoothly API connect ho jaye:

1.  **Backend Link**: `.env` file mein database (MongoDB) ka link save hai.
2.  **External APIs**: Payment ke liye Mercado Pago aur Photo ke liye Cloudinary settings ready hain.
3.  **Data Flow**: Jab admin data change karega, wo database mein update hoga aur frontend automatic naya data fetch kar lega.

---

### 📝 STRICT RULES (Kuch Zaruri Baatein):
- Photos sirf **Cloudinary** par save hongi (Direct server par nahi).
- Password hamesha **Secure/Hashed** form mein database mein jayenge.
- Bina login kiye koi bhi admin dashboard nahi dekh payega.

---

**Jyada detail ke liye dekho**: `backend/project-docs/MASTER_PROJECT_ROADMAP.md`
