 
const express = require('express');
const Finance = require('../models/Finance');
const router = express.Router();

// Middleware to check if user is logged in
const requireAuth = (req, res, next) => {
    if (!req.session.user) {
        return res.redirect('/login');
    }
    next();
};

// Finance route
router.get('/finance', requireAuth, async (req, res) => {
    try {
        const userId = req.session.user._id;
        let finance = await Finance.findOne({ userId });
        
        if (!finance) {
            finance = await Finance.create({ userId });
        }
        
        res.render('finance', {
            title: 'Finance & Personal Growth',
            user: req.session.user,
            finance
        });
    } catch (error) {
        console.error('Finance error:', error);
        res.status(500).render('error', {
            title: 'Error',
            error: 'Failed to load finance data'
        });
    }
});

router.post('/finance', requireAuth, async (req, res) => {
    try {
        const userId = req.session.user._id;
        const updates = req.body;
        
        await Finance.findOneAndUpdate(
            { userId },
            updates,
            { upsert: true, new: true }
        );
        
        res.redirect('/finance');
    } catch (error) {
        console.error('Finance update error:', error);
        res.status(500).render('error', {
            title: 'Error',
            error: 'Failed to update finance data'
        });
    }
});

module.exports = router;