 
const express = require('express');
const Goals = require('../models/Goals');
const router = express.Router();

// Middleware to check if user is logged in
const requireAuth = (req, res, next) => {
    if (!req.session.user) {
        return res.redirect('/login');
    }
    next();
};

// Goals route
router.get('/goals', requireAuth, async (req, res) => {
    try {
        const userId = req.session.user._id;
        let goals = await Goals.findOne({ userId });
        
        if (!goals) {
            goals = await Goals.create({ userId });
        }
        
        res.render('goals', {
            title: 'Goals Dashboard',
            user: req.session.user,
            goals
        });
    } catch (error) {
        console.error('Goals error:', error);
        res.status(500).render('error', {
            title: 'Error',
            error: 'Failed to load goals data'
        });
    }
});

router.post('/goals', requireAuth, async (req, res) => {
    try {
        const userId = req.session.user._id;
        const updates = req.body;
        
        await Goals.findOneAndUpdate(
            { userId },
            updates,
            { upsert: true, new: true }
        );
        
        res.redirect('/goals');
    } catch (error) {
        console.error('Goals update error:', error);
        res.status(500).render('error', {
            title: 'Error',
            error: 'Failed to update goals data'
        });
    }
});

module.exports = router;