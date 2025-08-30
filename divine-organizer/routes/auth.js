const express = require('express');
const User = require('../models/User');
const router = express.Router();

// Login route
router.get('/login', (req, res) => {
    if (req.session.user) {
        return res.redirect('/dashboard');
    }
    res.render('auth/login', { title: 'Login', error: null, success: null });
});

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).render('auth/login', {
                title: 'Login',
                error: 'Please provide email and password',
                success: null
            });
        }
        
        const user = await User.findOne({ email });
        
        if (!user || !(await user.correctPassword(password, user.password))) {
            return res.status(401).render('auth/login', {
                title: 'Login',
                error: 'Incorrect email or password',
                success: null
            });
        }
        
        // Remove password from session
        const userWithoutPassword = { ...user._doc };
        delete userWithoutPassword.password;
        
        req.session.user = userWithoutPassword;
        res.redirect('/dashboard');
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).render('auth/login', {
            title: 'Login',
            error: 'An error occurred during login',
            success: null
        });
    }
});

// Register route
router.get('/register', (req, res) => {
    if (req.session.user) {
        return res.redirect('/dashboard');
    }
    res.render('auth/register', { title: 'Register', error: null, success: null });
});

router.post('/register', async (req, res) => {
    try {
        const { fullName, email, password, confirmPassword, phoneNumber } = req.body;
        
        if (!fullName || !email || !password || !confirmPassword || !phoneNumber) {
            return res.status(400).render('auth/register', {
                title: 'Register',
                error: 'Please fill all required fields',
                success: null
            });
        }
        
        if (password !== confirmPassword) {
            return res.status(400).render('auth/register', {
                title: 'Register',
                error: 'Passwords do not match',
                success: null
            });
        }
        
        if (password.length < 6) {
            return res.status(400).render('auth/register', {
                title: 'Register',
                error: 'Password must be at least 6 characters',
                success: null
            });
        }
        
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).render('auth/register', {
                title: 'Register',
                error: 'User with this email already exists',
                success: null
            });
        }
        
        const newUser = await User.create({
            fullName,
            email,
            password,
            phoneNumber
        });
        
        req.session.user = newUser;
        res.redirect('/dashboard');
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).render('auth/register', {
            title: 'Register',
            error: 'An error occurred during registration',
            success: null
        });
    }
});

// Logout route
router.get('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error('Logout error:', err);
            return res.redirect('/dashboard');
        }
        res.clearCookie('connect.sid');
        res.redirect('/login');
    });
});

module.exports = router;