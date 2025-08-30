const express = require('express');
const Education = require('../models/Education');
const Fitness = require('../models/Fitness');
const Spiritual = require('../models/Spiritual');
const Finance = require('../models/Finance');
const Goals = require('../models/Goals');
const router = express.Router();

// Dashboard route
router.get('/dashboard', async (req, res) => {
    try {
        // Since there's only one user, we don't need to query by user ID
        const [education, fitness, spiritual, finance, goals] = await Promise.all([
            Education.findOne(),
            Fitness.findOne(),
            Spiritual.findOne(),
            Finance.findOne(),
            Goals.findOne()
        ]);
        
        res.render('dashboard', {
            title: 'Dashboard',
            user: req.session.user,
            education,
            fitness,
            spiritual,
            finance,
            goals
        });
    } catch (error) {
        console.error('Dashboard error:', error);
        res.status(500).render('error', {
            title: 'Error',
            error: 'Failed to load dashboard',
            user: req.session.user
        });
    }
});

module.exports = router;