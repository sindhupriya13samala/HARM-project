const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const db = require('../config/database');

// Get all appointments for a patient
router.get('/patient', authenticateToken, async (req, res) => {
  try {
    const patientId = req.user.userId;
    
    const appointments = await db.query(`
      SELECT 
        a.id,
        a.appointment_date,
        a.appointment_time,
        a.status,
        a.reason,
        a.notes,
        a.created_at,
        u.name as doctor_name,
        d.specialization as doctor_specialty,
        d.consultation_fee
      FROM appointments a
      JOIN doctors d ON a.doctor_id = d.id
      JOIN users u ON d.user_id = u.id
      WHERE a.patient_id = (
        SELECT p.id FROM patients p WHERE p.user_id = ?
      )
      ORDER BY a.appointment_date DESC, a.appointment_time DESC
    `, [patientId]);

    res.json(appointments);
  } catch (error) {
    console.error('Get patient appointments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all appointments for a doctor
router.get('/doctor', authenticateToken, async (req, res) => {
  try {
    const doctorId = req.user.userId;
    
    const appointments = await db.query(`
      SELECT 
        a.id,
        a.appointment_date,
        a.appointment_time,
        a.status,
        a.reason,
        a.notes,
        a.created_at,
        u.name as patient_name,
        p.date_of_birth,
        p.gender
      FROM appointments a
      JOIN patients p ON a.patient_id = p.id
      JOIN users u ON p.user_id = u.id
      WHERE a.doctor_id = (
        SELECT d.id FROM doctors d WHERE d.user_id = ?
      )
      ORDER BY a.appointment_date DESC, a.appointment_time DESC
    `, [doctorId]);

    res.json(appointments);
  } catch (error) {
    console.error('Get doctor appointments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all appointments (admin)
router.get('/admin', authenticateToken, async (req, res) => {
  try {
    const appointments = await db.query(`
      SELECT 
        a.id,
        a.appointment_date,
        a.appointment_time,
        a.status,
        a.reason,
        a.notes,
        a.created_at,
        u1.name as patient_name,
        u2.name as doctor_name,
        d.specialization as doctor_specialty
      FROM appointments a
      JOIN patients p ON a.patient_id = p.id
      JOIN users u1 ON p.user_id = u1.id
      JOIN doctors d ON a.doctor_id = d.id
      JOIN users u2 ON d.user_id = u2.id
      ORDER BY a.appointment_date DESC, a.appointment_time DESC
    `);

    res.json(appointments);
  } catch (error) {
    console.error('Get all appointments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new appointment
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { doctorId, appointmentDate, appointmentTime, reason, notes } = req.body;
    const patientId = req.user.userId;

    // Get patient ID from users table
    const patients = await db.query(
      'SELECT p.id FROM patients p WHERE p.user_id = ?',
      [patientId]
    );

    if (patients.length === 0) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    const patientDbId = patients[0].id;

    // Create appointment
    const result = await db.query(
      'INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, reason, notes, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [patientDbId, doctorId, appointmentDate, appointmentTime, reason, notes, 'scheduled']
    );

    res.status(201).json({
      message: 'Appointment created successfully',
      appointmentId: result.insertId
    });
  } catch (error) {
    console.error('Create appointment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update appointment status
router.put('/:id/status', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    await db.query(
      'UPDATE appointments SET status = ? WHERE id = ?',
      [status, id]
    );

    res.json({ message: 'Appointment status updated successfully' });
  } catch (error) {
    console.error('Update appointment status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Cancel appointment
router.put('/:id/cancel', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    await db.query(
      'UPDATE appointments SET status = ? WHERE id = ?',
      ['cancelled', id]
    );

    res.json({ message: 'Appointment cancelled successfully' });
  } catch (error) {
    console.error('Cancel appointment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
