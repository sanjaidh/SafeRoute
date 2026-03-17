const express = require('express');
const Report = require('../models/Report');
const auth = require('../middleware/auth');
const rateLimit = require('express-rate-limit');
const router = express.Router();

// Rate limiter for report submissions: max 10 reports per 15 minutes per IP
const reportLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: 'Too many reports submitted. Please try again later.' }
});

/**
 * POST /api/report
 * Submit a safety report (authenticated + rate limited)
 */
router.post('/', auth, reportLimiter, async (req, res) => {
  try {
    const { location, type, description } = req.body;

    // Validation
    if (!location || !location.lat || !location.lng) {
      return res.status(400).json({ message: 'Valid location (lat, lng) is required' });
    }

    if (!type || !['unsafe', 'poor_lighting', 'suspicious_activity'].includes(type)) {
      return res.status(400).json({ message: 'Valid report type is required' });
    }

    // Validate coordinates are reasonable
    if (Math.abs(location.lat) > 90 || Math.abs(location.lng) > 180) {
      return res.status(400).json({ message: 'Invalid coordinates' });
    }

    const report = new Report({
      userId: req.user.id,
      location,
      type,
      description: description || ''
    });

    await report.save();

    // Emit new report event via Socket.IO (if available)
    if (req.app.get('io')) {
      req.app.get('io').emit('newReport', report);
    }

    res.status(201).json(report);
  } catch (err) {
    console.error('Report error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * GET /api/report
 * Get all reports (optionally filter by bounds)
 */
router.get('/', async (req, res) => {
  try {
    const reports = await Report.find()
      .sort({ timestamp: -1 })
      .limit(500)
      .populate('userId', 'username');
    
    res.json(reports);
  } catch (err) {
    console.error('Get reports error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * GET /api/report/stats
 * Get report statistics for admin dashboard
 */
router.get('/stats', async (req, res) => {
  try {
    const totalReports = await Report.countDocuments();
    
    // Reports by type
    const byType = await Report.aggregate([
      { $group: { _id: '$type', count: { $sum: 1 } } }
    ]);

    // Reports over last 7 days
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const recentReports = await Report.aggregate([
      { $match: { timestamp: { $gte: sevenDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$timestamp' } },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      totalReports,
      byType,
      recentReports
    });
  } catch (err) {
    console.error('Stats error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
