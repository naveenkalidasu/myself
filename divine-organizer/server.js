const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
    secret: process.env.SESSION_SECRET || 'divine-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 } // 24 hours
}));

// Database connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/divine-organizer', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected successfully'))
.catch(err => console.log(err));

// Set EJS as view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Simple authentication middleware
app.use((req, res, next) => {
    // Bypass authentication for login page and static assets
    if (req.path === '/login' || req.path.startsWith('/public/')) {
        return next();
    }
    
    // Check if user is logged in
    if (req.session.user) {
        next();
    } else {
        res.redirect('/login');
    }
});

// Login route
app.get('/login', (req, res) => {
    if (req.session.user) {
        res.redirect('/dashboard');
    } else {
        res.render('auth/login', { title: 'Login', error: null });
    }
});

app.post('/login', (req, res) => {
    const { password } = req.body;
    const correctPassword = process.env.APP_PASSWORD || 'naveen123'; // Default password
    
    if (password === correctPassword) {
        req.session.user = {
            fullName: 'Naveen Kalidasu',
            email: 'naveen@example.com',
            isAuthenticated: true
        };
        res.redirect('/dashboard');
    } else {
        res.render('auth/login', { title: 'Login', error: 'Incorrect password' });
    }
});

// Logout route
app.get('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error('Logout error:', err);
            return res.redirect('/dashboard');
        }
        res.clearCookie('connect.sid');
        res.redirect('/login');
    });
});

// Dashboard route
app.get('/dashboard', async (req, res) => {
    try {
        res.render('dashboard', {
            title: 'Dashboard',
            user: req.session.user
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

// Spiritual routes
app.get('/spiritual', (req, res) => {
    // Sample spiritual data - in a real app, this would come from a database
    const spiritualData = {
        hanumanChalisaCount: 27,
        sankalpProgress: {
            currentDay: 27,
            startDate: new Date('2023-04-15'),
            endDate: new Date('2023-08-01'),
            completed: false
        },
        japaMala: {
            completedCount: 27
        },
        blessings: [
            {
                description: "Received guidance in my studies today",
                date: new Date()
            },
            {
                description: "Felt peaceful during meditation",
                date: new Date(Date.now() - 86400000) // yesterday
            }
        ]
    };
    
    res.render('spiritual', {
        title: 'Spiritual & Devotional',
        user: req.session.user,
        spiritual: spiritualData
    });
});

app.post('/spiritual/increment-chalisa', (req, res) => {
    // Handle incrementing chalisa count
    console.log('Incrementing Hanuman Chalisa count');
    res.redirect('/spiritual');
});

app.post('/spiritual/start-sankalp', (req, res) => {
    // Handle starting a new sankalp
    console.log('Starting new 108-day sankalp');
    res.redirect('/spiritual');
});

app.post('/spiritual/mark-sankalp', (req, res) => {
    // Handle marking today's sankalp as complete
    console.log('Marking today\'s sankalp as complete');
    res.redirect('/spiritual');
});

app.post('/spiritual/japa', (req, res) => {
    // Handle adding japa count
    console.log('Adding japa count:', req.body.count);
    res.redirect('/spiritual');
});

app.post('/spiritual/blessing', (req, res) => {
    // Handle recording blessing
    console.log('Recording blessing:', req.body.blessing);
    res.redirect('/spiritual');
});

// Simple routes for other pages
app.get('/education', (req, res) => {
    res.render('education', {
        title: 'Education & Career',
        user: req.session.user
    });
});

app.get('/fitness', (req, res) => {
    res.render('fitness', {
        title: 'Fitness & Health',
        user: req.session.user
    });
});

app.get('/finance', (req, res) => {
    res.render('finance', {
        title: 'Finance & Personal Growth',
        user: req.session.user
    });
});

app.get('/goals', (req, res) => {
    // Sample goals data
    const goalsData = {
        placement: {
            targetPackage: '18-24 LPA',
            progress: 35
        },
        fitness: {
            currentWeight: 68,
            targetWeight: 75,
            deadline: '2023-12-31',
            progress: 45
        },
        academic: {
            currentCGPA: 8.7,
            targetCGPA: 9.2,
            semester: 6,
            progress: 78
        },
        personal: {
            wakeUpTime: '05:00',
            progress: 75
        }
    };
    
    res.render('goals', {
        title: 'Goals Dashboard',
        user: req.session.user,
        goals: goalsData
    });
});

app.get('/profile', (req, res) => {
    // Sample user profile data
    const userProfile = {
        fullName: 'Naveen Kalidasu',
        email: 'naveen@example.com',
        phoneNumber: '+91 9876543210',
        dob: new Date('2000-01-01'),
        bloodGroup: 'O+',
        aadhaarNumber: '123456789012',
        panCard: 'ABCDE1234F',
        collegeId: '20B81A1234',
        permanentAddress: {
            street: '123 Main Street',
            city: 'Hyderabad',
            state: 'Telangana',
            pincode: '500001'
        },
        currentAddress: {
            street: '456 College Road',
            city: 'Hyderabad',
            state: 'Telangana',
            pincode: '500002'
        }
    };
    
    res.render('profile', {
        title: 'Profile',
        user: req.session.user,
        user: userProfile
    });
});

app.post('/profile', (req, res) => {
    // Handle profile update
    console.log('Updating profile:', req.body);
    res.redirect('/profile');
});

// Home route redirects to dashboard
app.get('/', (req, res) => {
    if (req.session.user) {
        res.redirect('/dashboard');
    } else {
        res.redirect('/login');
    }
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('404', { 
        title: 'Page Not Found', 
        user: req.session.user 
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Visit http://localhost:${PORT} to access the application`);
});