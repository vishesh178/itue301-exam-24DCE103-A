# MedCare Plus — Hospital Appointment System

**Course**: ITUE301 — Advanced Web Development Frameworks  
**Examination**: Open-Book Practical Examination (SET A)  
**Tech Stack**: React + Express.js + MongoDB (Mongoose)

---

## 1. Project Name
**MedCare Plus — Hospital Appointment System**  
A full-stack web application designed for hospitals to manage doctors, patients, appointment bookings, and schedules.

---

## 2. Frontend Setup and Run Command

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Installation & Run Steps
```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Start the Vite development server
npm run dev

# (Optional) Build for production
npm run build
```
The frontend application will be running at `http://localhost:5173`.

---

## 3. Backend Setup and Run Command

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Installation & Run Steps
```bash
# Navigate to the backend directory
cd backend

# Install dependencies
npm install

# Start the Express server
node server.js
# or
npm start
```
The backend server will start on port `5001` (or the port defined in your `.env` file).

---

## 4. MongoDB Setup

1. **Local MongoDB Instance**: Ensure MongoDB is installed and running on your system (default port `27017`):
   ```bash
   mongod
   ```
2. **MongoDB Atlas (Cloud)**: Alternatively, use a MongoDB Atlas cluster URI.
3. **Mongoose Schema & Validation Verification Script**:
   You can run the automated demonstration test script for Task 5:
   ```bash
   cd backend
   node demo_mongo.js
   ```

---

## 5. Required Environment Variables

Create a `.env` file inside the `backend/` directory (see [`.env.example`](./.env.example)):

```env
PORT=5001
MONGO_URI=mongodb://localhost:27017/hospital_db
```

| Variable | Description | Default |
| :--- | :--- | :--- |
| `PORT` | Port number for the Express backend | `5001` |
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/hospital_db` |

---

## 6. API Endpoints Overview

| Method | Endpoint | Description | Status Code |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/v1/doctors` | Get all specialist doctors | `200 OK` |
| **GET** | `/api/v1/appointments` | Get all hospital appointments | `200 OK` |
| **POST** | `/api/v1/appointments` | Book a new appointment | `201 Created` |
| **POST** | `/api/v1/db/patients` | Register a new patient in MongoDB | `201 Created` / `400 Validation Error` |
| **POST** | `/api/v1/db/appointments`| Create populated appointment in MongoDB | `201 Created` / `400 Validation Error` |
| **GET** | `/api/v1/db/appointments` | Get populated appointments from MongoDB | `200 OK` |

---

## 7. Project Structure

```text
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AppointmentCard.jsx
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── DoctorsPage.jsx
│   │   │   └── BookingPage.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── models/
│   │   ├── Patient.js
│   │   ├── Doctor.js
│   │   └── Appointment.js
│   ├── server.js
│   ├── demo_mongo.js
│   └── package.json
│
├── .env.example
├── .gitignore
└── README.md
```
