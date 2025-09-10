const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const db = require('../config/database');

// Get all doctors
router.get('/', async (req, res) => {
  try {
    const doctors = await db.query(`
      SELECT 
        d.id,
        d.specialization,
        d.experience_years,
        d.consultation_fee,
        d.bio,
        u.name,
        u.email,
        u.phone,
        u.avatar
      FROM doctors d
      JOIN users u ON d.user_id = u.id
      ORDER BY u.name
    `);

    res.json(doctors);
  } catch (error) {
    console.error('Get doctors error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get doctor by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const doctors = await db.query(`
      SELECT 
        d.id,
        d.specialization,
        d.experience_years,
        d.consultation_fee,
        d.bio,
        u.name,
        u.email,
        u.phone,
        u.avatar
      FROM doctors d
      JOIN users u ON d.user_id = u.id
      WHERE d.id = ?
    `, [id]);

    if (doctors.length === 0) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    res.json(doctors[0]);
  } catch (error) {
    console.error('Get doctor error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
