/**
 * Task 5: MongoDB + Mongoose Schema Design and Validation Demonstration Script
 * 
 * Demonstrates:
 * 1. Connecting to MongoDB using connection string in .env
 * 2. Creating Patient, Doctor, and Appointment documents with references
 * 3. Populating references in query
 * 4. Demonstrating validation failures (missing field, invalid blood group, invalid status, reason > 300 chars)
 * 5. Returning meaningful error responses without exposing raw Mongoose error stack
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Patient = require('./models/Patient');
const Doctor = require('./models/Doctor');
const Appointment = require('./models/Appointment');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/hospital_db';

/**
 * Format Mongoose errors into clean, structured user-friendly JSON
 */
function formatMongooseError(err) {
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => e.message);
    return {
      success: false,
      errorType: 'ValidationError',
      message: 'Document validation failed',
      errors: errors
    };
  }
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return {
      success: false,
      errorType: 'DuplicateKeyError',
      message: `A record with that ${field} already exists (${err.keyValue[field]}).`
    };
  }
  return {
    success: false,
    errorType: 'DatabaseError',
    message: err.message || 'An unexpected database error occurred.'
  };
}

async function runDemo() {
  console.log('===============================================================');
  console.log('🏥 Task 5: MongoDB + Mongoose Schema & Validation Demonstration');
  console.log('===============================================================\n');

  try {
    console.log(`🔌 Connecting to MongoDB: ${MONGO_URI}...`);
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB successfully!\n');

    // Clean up previous test collections for clean demonstration
    await Patient.deleteMany({ email: /@testmedcare\.com$/ });
    await Doctor.deleteMany({ email: /@testmedcare\.com$/ });
    await Appointment.deleteMany({});

    // ------------------------------------------------------------------------
    // Step 1: Demonstrate Successful Operations (Schemas working)
    // ------------------------------------------------------------------------
    console.log('--- [1] Demonstrating Successful Schema Operations ---');

    // 1.1 Create Patient
    const patient = await Patient.create({
      name: 'Alice Wonder',
      email: 'alice.wonder@testmedcare.com',
      phone: '+1-555-0199',
      bloodGroup: 'O+',
      age: 29
    });
    console.log('✅ Patient Created:');
    console.log(JSON.stringify({ id: patient._id, name: patient.name, bloodGroup: patient.bloodGroup }, null, 2));

    // 1.2 Create Doctor
    const doctor = await Doctor.create({
      name: 'Dr. Gregory House',
      email: 'dr.house@testmedcare.com',
      specialisation: 'Diagnostic Medicine',
      available: true
    });
    console.log('\n✅ Doctor Created:');
    console.log(JSON.stringify({ id: doctor._id, name: doctor.name, specialisation: doctor.specialisation }, null, 2));

    // 1.3 Create Appointment with references
    const appointment = await Appointment.create({
      patientId: patient._id,
      doctorId: doctor._id,
      date: '2026-08-30',
      timeSlot: '10:00 AM - 10:30 AM',
      status: 'pending',
      reason: 'Routine diagnostic consultation'
    });
    console.log('\n✅ Appointment Created with Patient & Doctor References:');
    console.log(JSON.stringify(appointment, null, 2));

    // 1.4 Query with populated references
    const populatedAppointment = await Appointment.findById(appointment._id)
      .populate('patientId', 'name email bloodGroup')
      .populate('doctorId', 'name specialisation');

    console.log('\n✅ Populated Appointment Query Result:');
    console.log(JSON.stringify(populatedAppointment, null, 2));

    // ------------------------------------------------------------------------
    // Step 2: Demonstrate Validation Failures & Meaningful Error Responses
    // ------------------------------------------------------------------------
    console.log('\n--- [2] Demonstrating Validation Failures & Meaningful Errors ---');

    // Validation Test 1: Missing Required Field
    console.log('\n🔸 Test 2.1: Missing Required Field (Patient without name & email)');
    try {
      await Patient.create({ phone: '1234567890' });
    } catch (err) {
      console.log('Formatted Error Response:');
      console.log(JSON.stringify(formatMongooseError(err), null, 2));
    }

    // Validation Test 2: Invalid Blood Group Enum
    console.log('\n🔸 Test 2.2: Invalid Blood Group Enum (bloodGroup: "Z+")');
    try {
      await Patient.create({
        name: 'Invalid Blood Patient',
        email: 'invalid.blood@testmedcare.com',
        bloodGroup: 'Z+'
      });
    } catch (err) {
      console.log('Formatted Error Response:');
      console.log(JSON.stringify(formatMongooseError(err), null, 2));
    }

    // Validation Test 3: Invalid Appointment Status Enum
    console.log('\n🔸 Test 2.3: Invalid Appointment Status Enum (status: "in-progress")');
    try {
      await Appointment.create({
        patientId: patient._id,
        doctorId: doctor._id,
        date: '2026-08-30',
        timeSlot: '10:00 AM - 10:30 AM',
        status: 'in-progress'
      });
    } catch (err) {
      console.log('Formatted Error Response:');
      console.log(JSON.stringify(formatMongooseError(err), null, 2));
    }

    // Validation Test 4: Reason Exceeding 300 Characters MaxLength
    console.log('\n🔸 Test 2.4: Reason Exceeding 300 Characters (maxlength violation)');
    try {
      const longReason = 'A'.repeat(350);
      await Appointment.create({
        patientId: patient._id,
        doctorId: doctor._id,
        date: '2026-08-30',
        timeSlot: '10:00 AM - 10:30 AM',
        reason: longReason
      });
    } catch (err) {
      console.log('Formatted Error Response:');
      console.log(JSON.stringify(formatMongooseError(err), null, 2));
    }

    console.log('\n===============================================================');
    console.log('🎉 Task 5 Demonstration Complete! All Schemas & Validations Verified');
    console.log('===============================================================');
  } catch (error) {
    console.error('Fatal Demo Error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB.');
  }
}

runDemo();
