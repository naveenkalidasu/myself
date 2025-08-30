 
const express = require('express');
const Fitness = require('../models/Fitness');
const router = express.Router();

// Middleware to check if user is logged in
const requireAuth = (req, res, next) => {
    if (!req.session.user) {
        return res.redirect('/login');
    }
    next();
};

// Fitness route
router.get('/fitness', requireAuth, async (req, res) => {
    try {
        const userId = req.session.user._id;
        let fitness = await Fitness.findOne({ userId });
        
        if (!fitness) {
            fitness = await Fitness.create({ userId });
        }
        
        res.render('fitness', {
            title: 'Fitness & Health',
            user: req.session.user,
            fitness
        });
    } catch (error) {
        console.error('Fitness error:', error);
        res.status(500).render('error', {
            title: 'Error',
            error: 'Failed to load fitness data'
        });
    }
});

router.post('/fitness', requireAuth, async (req, res) => {
    try {
        const userId = req.session.user._id;
        const updates = req.body;
        
        await Fitness.findOneAndUpdate(
            { userId },
            updates,
            { upsert: true, new: true }
        );
        
        res.redirect('/fitness');
    } catch (error) {
        console.error('Fitness update error:', error);
        res.status(500).render('error', {
            title: 'Error',
            error: 'Failed to update fitness data'
        });
    }
});

module.exports = router;