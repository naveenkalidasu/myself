const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema({
    collegeName: {
        type: String,
        required: true
    },
    rollNumber: {
        type: String,
        required: true
    },
    branch: {
        type: String,
        default: 'B.Tech CSE'
    },
    year: {
        type: Number,
        default: 3
    },
    cgpa: {
        type: Number,
        min: 0,
        max: 10
    },
    marks: [{
        subject: String,
        midTerm: Number,
        finalTerm: Number,
        credit: Number
    }],
    placementGoal: {
        type: String,
        default: '18-24 LPA'
    },
    skills: [String],
    projects: [{
        name: String,
        description: String,
        link: String,
        technologies: [String]
    }],
    codingProgress: [{
        platform: String,
        username: String,
        problemsSolved: Number,
        rank: String,
        lastUpdated: Date
    }],
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

educationSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('Education', educationSchema);