const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { authenticateToken } = require('../middleware/auth');
const db = require('../config/database');

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/profiles';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `profile-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// Get user profile
router.get('/', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    
    const users = await db.query(
      'SELECT id, name, email, role, phone, created_at FROM users WHERE id = ?',
      [userId]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    const user = users[0];

    // Get role-specific data
    let additionalData = {};
    if (user.role === 'doctor') {
      const doctors = await db.query(
        'SELECT specialization, experience_years, consultation_fee, bio FROM doctors WHERE user_id = ?',
        [userId]
      );
      if (doctors.length > 0) {
        additionalData = doctors[0];
      }
    } else if (user.role === 'patient') {
      const patients = await db.query(
        'SELECT date_of_birth, gender, address, emergency_contact FROM patients WHERE user_id = ?',
        [userId]
      );
      if (patients.length > 0) {
        additionalData = patients[0];
      }
    }

    res.json({
      ...user,
      ...additionalData
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user profile
router.put('/', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    const { name, email, phone, bio, specialization, experience_years, address, date_of_birth, gender } = req.body;

    // Update basic user info
    await db.query(
      'UPDATE users SET name = ?, email = ?, phone = ? WHERE id = ?',
      [name, email, phone, userId]
    );

    // Update role-specific data
    const user = await db.query('SELECT role FROM users WHERE id = ?', [userId]);
    if (user.length > 0) {
      if (user[0].role === 'doctor' && specialization) {
        await db.query(
          'UPDATE doctors SET specialization = ?, experience_years = ?, bio = ? WHERE user_id = ?',
          [specialization, experience_years, bio, userId]
        );
      } else if (user[0].role === 'patient' && address) {
        await db.query(
          'UPDATE patients SET address = ?, date_of_birth = ?, gender = ? WHERE user_id = ?',
          [address, date_of_birth, gender, userId]
        );
      }
    }

    res.json({ message: 'Profile updated successfully' });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Upload profile image
router.post('/upload-image', authenticateToken, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image file provided' });
    }

    const userId = req.user.userId;
    const imagePath = `/uploads/profiles/${req.file.filename}`;

    // Update user's avatar in database
    await db.query(
      'UPDATE users SET avatar = ? WHERE id = ?',
      [imagePath, userId]
    );

    res.json({
      message: 'Image uploaded successfully',
      imagePath: imagePath
    });
  } catch (error) {
    console.error('Upload image error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
