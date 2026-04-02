# UniTix - University Event Ticketing Platform

UniTix is a robust, full-stack event management and ticketing system designed specifically for university environments. It streamlines the entire process from event discovery and ticket registration to automated delivery and administrative management.

![Project Preview](https://via.placeholder.com/1200x600?text=UniTix+Event+Ticketing+Platform)

## 🚀 Features

### 🎟️ For Users
- **Event Discovery**: Browse upcoming university events by category, date, and venue.
- **Seamless Booking**: Simple checkout process for reserving event tickets.
- **My Tickets Dashboard**: Personal space to view, track, and manage purchased tickets.
- **Automated E-Tickets**: Professional PDF tickets generated instantly with unique QR codes.
- **Email Delivery**: Instant ticket delivery to the user's inbox upon successful registration.
- **Modern UI**: Smooth animations and responsive design for a premium user experience.

### 🛠️ For Administrators
- **Event Management**: Create, update, and manage event listings and capacities.
- **User Control**: Oversee registered users and their activities.
- **Ticket Lifecycle**: Handle cancellations and process refunds directly from the dashboard.
- **System Insights**: Get a high-level overview of event performance and ticket sales.

---

## 💻 Tech Stack

### Frontend
- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Routing**: [React Router DOM](https://reactrouter.com/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Notifications**: [React Hot Toast](https://react-hot-toast.com/) & [React Toastify](https://fkhadra.github.io/react-toastify/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **Authentication**: [JWT](https://jwt.io/) & [BcryptJS](https://github.com/dcodeIO/bcrypt.js)
- **File Handling**: [Multer](https://github.com/expressjs/multer)
- **Utilities**: [PDFKit](https://pdfkit.org/) (PDF Generation), [QRCode](https://github.com/soldair/node-qrcode) (Dynamic QR Codes), [Nodemailer](https://nodemailer.com/) (Email Service)

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js installed
- MongoDB Atlas account (or local MongoDB instance)
- SMTP credentials (e.g., Gmail App Password)

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/unitix.git
cd unitix
```

### 2. Backend Setup
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
PORT=5000
```

### 3. Frontend Setup
```bash
cd ../client
npm install
```

### 4. Running the Application
**Start Backend:**
```bash
cd server
npm run dev
```

**Start Frontend:**
```bash
cd client
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## 📂 Project Structure

```
Ticketing & Registration/
├── client/                # React Frontend (Vite)
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components (Home, Dashboard, etc.)
│   │   ├── context/       # State management
│   │   └── assets/        # Global styles and images
├── server/                # Express Backend
│   ├── controllers/       # Business logic for routes
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API endpoints
│   ├── utils/             # PDF & QR generation, Email helpers
│   └── uploads/           # Event images
└── README.md
```

---

## 📄 License
This project is licensed under the Apache 2.0 License.

---

Designed and Developed by Sithum Buddhika
