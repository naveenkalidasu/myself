const express = require('express');
const Education = require('../models/Education');
const router = express.Router();

// Education route
router.get('/education', async (req, res) => {
    try {
        let education = await Education.findOne();
        
        if (!education) {
            education = await Education.create({
                collegeName: '',
                rollNumber: '',
                branch: 'B.Tech CSE',
                year: 3
            });
        }
        
        res.render('education', {
            title: 'Education & Career',
            user: req.session.user,
            education
        });
    } catch (error) {
        console.error('Education error:', error);
        res.status(500).render('error', {
            title: 'Error',
            error: 'Failed to load education data',
            user: req.session.user
        });
    }
});

// ... rest of the code remains the same