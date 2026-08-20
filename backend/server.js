const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const Patient = require('./models/Patient');
const Doctor = require('./models/Doctor');
const Appointment = require('./models/Appointment');

const app = express();
const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/hospital_db';

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

/**
 * Custom requestLogger Middleware (Task 3)
 * For every request, logs: [METHOD] [PATH] [TIMESTAMP]
 * Example: [GET] /api/v1/appointments [2026-08-20T10:15:20.000Z]
 */
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${req.method}] ${req.originalUrl || req.url} [${timestamp}]`);
  next();
};

app.use(requestLogger);

/**
 * Connect to MongoDB using Mongoose (Task 5)
 */
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log(`🍃 Connected to MongoDB: ${MONGO_URI}`);
  })
  .catch((err) => {
    console.warn(`⚠️ MongoDB connection warning: ${err.message}`);
  });

// ============================================================================
// TASK 3: In-Memory REST API Endpoints
// ============================================================================

const doctors = [
  {
    id: 1,
    name: 'Dr. Sarah Jenkins',
    email: 'sarah.jenkins@medcare.com',
    specialisation: 'Cardiology',
    available: true
  },
  {
    id: 2,
    name: 'Dr. Michael Chang',
    email: 'michael.chang@medcare.com',
    specialisation: 'Neurology',
    available: true
  },
  {
    id: 3,
    name: 'Dr. Emily Carter',
    email: 'emily.carter@medcare.com',
    specialisation: 'Pediatrics',
    available: false
  },
  {
    id: 4,
    name: 'Dr. David Miller',
    email: 'david.miller@medcare.com',
    specialisation: 'Orthopedics',
    available: true
  }
];

const appointments = [
  {
    id: 1,
    patientName: 'John Doe',
    doctorName: 'Sarah Jenkins',
    date: '2026-08-25',
    timeSlot: '10:00 AM - 10:30 AM',
    status: 'confirmed',
    reason: 'Regular cardiac checkup'
  },
  {
    id: 2,
    patientName: 'Jane Smith',
    doctorName: 'Michael Chang',
    date: '2026-08-26',
    timeSlot: '02:00 PM - 02:30 PM',
    status: 'pending',
    reason: 'Migraine consultation'
  }
];

// Health check
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'MedCare Plus Hospital Appointment API is running.',
    version: '1.0.0',
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

/**
 * 1. GET /api/v1/appointments (Task 3)
 */
app.get('/api/v1/appointments', (req, res) => {
  res.status(200).json({
    success: true,
    count: appointments.length,
    data: appointments
  });
});

/**
 * 2. POST /api/v1/appointments (Task 3)
 */
app.post('/api/v1/appointments', (req, res, next) => {
  try {
    const { patientName, doctorName, date, timeSlot, reason, status } = req.body;

    if (!patientName || !doctorName || !date || !timeSlot) {
      return res.status(400).json({
        success: false,
        error: 'Missing required appointment fields (patientName, doctorName, date, timeSlot).'
      });
    }

    const newAppointment = {
      id: appointments.length + 1,
      patientName,
      doctorName,
      date,
      timeSlot,
      status: status || 'pending',
      reason: reason || ''
    };

    appointments.push(newAppointment);

    res.status(201).json({
      success: true,
      message: 'Appointment created successfully.',
      data: newAppointment
    });
  } catch (err) {
    next(err);
  }
});

/**
 * 3. GET /api/v1/doctors (Task 3)
 */
app.get('/api/v1/doctors', (req, res) => {
  res.status(200).json({
    success: true,
    count: doctors.length,
    data: doctors
  });
});

// ============================================================================
// TASK 5: Mongoose MongoDB Endpoints & Operations
// ============================================================================

/**
 * POST /api/v1/db/patients - Create a Patient in MongoDB
 */
app.post('/api/v1/db/patients', async (req, res, next) => {
  try {
    const patient = await Patient.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Patient registered in MongoDB successfully.',
      data: patient
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/v1/db/doctors - Create a Doctor in MongoDB
 */
app.post('/api/v1/db/doctors', async (req, res, next) => {
  try {
    const doctor = await Doctor.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Doctor registered in MongoDB successfully.',
      data: doctor
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/v1/db/appointments - Create an Appointment with references in MongoDB
 */
app.post('/api/v1/db/appointments', async (req, res, next) => {
  try {
    const appointment = await Appointment.create(req.body);
    const populated = await Appointment.findById(appointment._id)
      .populate('patientId', 'name email bloodGroup')
      .populate('doctorId', 'name specialisation');

    res.status(201).json({
      success: true,
      message: 'Appointment scheduled in MongoDB successfully.',
      data: populated
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/v1/db/appointments - Get all Appointments populated from MongoDB
 */
app.get('/api/v1/db/appointments', async (req, res, next) => {
  try {
    const allAppointments = await Appointment.find()
      .populate('patientId', 'name email bloodGroup')
      .populate('doctorId', 'name specialisation');

    res.status(200).json({
      success: true,
      count: allAppointments.length,
      data: allAppointments
    });
  } catch (err) {
    next(err);
  }
});

// Error test endpoint
app.get('/api/v1/error-test', (req, res, next) => {
  const err = new Error('Simulated unhandled server error for testing global error middleware');
  err.status = 500;
  next(err);
});

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    error: `Route ${req.originalUrl} not found.`
  });
});

/**
 * Global Error-Handling Middleware (Task 3 + Task 5 Mongoose Error Formatting)
 * Returns structured JSON without exposing raw error stacks.
 */
app.use((err, req, res, next) => {
  console.error(`[Error] ${err.message}`);

  // Mongoose Validation Error
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      errorType: 'ValidationError',
      message: 'Document validation failed',
      errors: errors
    });
  }

  // Mongoose Duplicate Key Error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(409).json({
      success: false,
      errorType: 'DuplicateKeyError',
      message: `A record with that ${field} already exists (${err.keyValue[field]}).`
    });
  }

  const statusCode = err.statusCode || err.status || 500;
  res.status(statusCode).json({
    success: false,
    error: err.message || 'Internal Server Error',
    statusCode: statusCode
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Hospital Appointment Backend Server running on port ${PORT}`);
  console.log(`   - GET  http://localhost:${PORT}/api/v1/doctors`);
  console.log(`   - GET  http://localhost:${PORT}/api/v1/appointments`);
  console.log(`   - POST http://localhost:${PORT}/api/v1/appointments`);
});

module.exports = app;
