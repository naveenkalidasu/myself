 
const express = require('express');
const Spiritual = require('../models/Spiritual');
const router = express.Router();

// Middleware to check if user is logged in
const requireAuth = (req, res, next) => {
    if (!req.session.user) {
        return res.redirect('/login');
    }
    next();
};

// Spiritual route
router.get('/spiritual', requireAuth, async (req, res) => {
    try {
        const userId = req.session.user._id;
        let spiritual = await Spiritual.findOne({ userId });
        
        if (!spiritual) {
            spiritual = await Spiritual.create({ userId });
        }
        
        res.render('spiritual', {
            title: 'Spiritual & Devotional',
            user: req.session.user,
            spiritual
        });
    } catch (error) {
        console.error('Spiritual error:', error);
        res.status(500).render('error', {
            title: 'Error',
            error: 'Failed to load spiritual data'
        });
    }
});

router.post('/spiritual', requireAuth, async (req, res) => {
    try {
        const userId = req.session.user._id;
        const updates = req.body;
        
        // If starting a new sankalp
        if (updates.startSankalp === 'true') {
            updates.sankalpProgress = {
                startDate: new Date(),
                currentDay: 1,
                completed: false
            };
        }
        
        await Spiritual.findOneAndUpdate(
            { userId },
            updates,
            { upsert: true, new: true }
        );
        
        res.redirect('/spiritual');
    } catch (error) {
        console.error('Spiritual update error:', error);
        res.status(500).render('error', {
            title: 'Error',
            error: 'Failed to update spiritual data'
        });
    }
});

// API endpoint to increment Hanuman Chalisa count
router.post('/spiritual/increment-chalisa', requireAuth, async (req, res) => {
    try {
        const userId = req.session.user._id;
        
        await Spiritual.findOneAndUpdate(
            { userId },
            { $inc: { hanumanChalisaCount: 1 } },
            { upsert: true, new: true }
        );
        
        res.json({ success: true });
    } catch (error) {
        console.error('Increment chalisa error:', error);
        res.status(500).json({ success: false, error: 'Failed to update count' });
    }
});

module.exports = router;