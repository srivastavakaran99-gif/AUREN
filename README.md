# AUREN — Full-Stack AI-Powered E-Commerce Platform

**AUREN** is a modern, full-stack MERN fashion e-commerce platform featuring dual payment gateways, real-time multi-currency support, a Google Gemini-powered AI shopping assistant, and a comprehensive Admin & Financial Analytics dashboard.

🔗 **Live Demo:** [https://auren-bice-three.vercel.app](https://auren-bice-three.vercel.app)  
⚙️ **Backend API:** [https://auren-backend.vercel.app](https://auren-backend.vercel.app)

---

## Key Features

### Storefront & Customer Experience
* **Authentication & Authorization:** Secure JWT-based login, registration, and role-based access control (User & Admin).
* **Smart Search & Filtering:** Dynamic product search with query analysis, gender/category filters, sorting, New Arrivals, and Best Sellers.
* **Dual Payment Gateways:** Seamless checkout powered by **Razorpay** (UPI/Cards) and **PayPal**.
* **Multi-Currency Support:** Automatic country detection with real-time currency conversion.
* **AI Shopping Assistant:** Interactive conversational chatbot widget powered by the **Google Gemini API** for product discovery and customer support.
* **Cart & Order Management:** Persistent shopping cart, checkout flow, order confirmation, and order history tracking.

### Admin Dashboard & Analytics
* **Financial Analytics:** Track revenue, business expenses, financial targets, and automated email alerts.
* **Inventory Management:** Full CRUD operations for creating, editing, and managing products and images.
* **Order & User Management:** Update order statuses, manage registered users, and view customer contact messages.

---

## Tech Stack

* **Frontend:** React.js (Vite), Redux Toolkit, Tailwind CSS, React Router, Axios
* **Backend:** Node.js, Express.js, MongoDB (Mongoose), JSON Web Tokens (JWT)
* **Integrations:** Razorpay,Google Gemini API, Nodemailer, Cloudinary
* **Deployment:** Vercel (Decoupled Frontend & Serverless Backend), MongoDB Atlas

---

## Project Structure

```text
AUREN/
├── Backend/
│   ├── config/          # Database (serverless cached) & Gemini AI config
│   ├── middleware/      # JWT Auth & Admin middleware
│   ├── models/          # Mongoose schemas (Users, Products, Orders, Financials, etc.)
│   ├── routes/          # REST API endpoints
│   ├── services/        # Chatbot service
│   ├── utils/           # Currency, Search Analyzer, Email & Alert services
│   └── Server.js        # Express entry point
└── Frontend/
    ├── src/
    │   ├── Components/  # Admin, Cart, Common, Layout, Products
    │   ├── context/     # CurrencyContext
    │   ├── pages/       # Route pages
    │   └── redux/       # Redux Toolkit store & slices
    └── vite.config.js
