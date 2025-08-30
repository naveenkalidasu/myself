 
const mongoose = require('mongoose');

const spiritualSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    hanumanChalisaCount: {
        type: Number,
        default: 0
    },
    sankalpProgress: {
        startDate: Date,
        endDate: Date,
        currentDay: {
            type: Number,
            default: 0
        },
        completed: {
            type: Boolean,
            default: false
        }
    },
    japaMala: {
        totalCount: {
            type: Number,
            default: 108
        },
        completedCount: {
            type: Number,
            default: 0
        },
        lastCompleted: Date
    },
    fasts: [{
        type: String,
        date: Date,
        description: String
    }],
    templeVisits: [{
        name: String,
        date: Date,
        location: String,
        experience: String
    }],
    blessings: [{
        date: Date,
        description: String
    }],
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

spiritualSchema.pre('save', function(next) {
    // Auto-calculate sankalp progress
    if (this.sankalpProgress.startDate && !this.sankalpProgress.completed) {
        const daysDiff = Math.floor((Date.now() - this.sankalpProgress.startDate) / (1000 * 60 * 60 * 24));
        this.sankalpProgress.currentDay = Math.min(daysDiff + 1, 108);
        
        if (this.sankalpProgress.currentDay >= 108) {
            this.sankalpProgress.completed = true;
            this.sankalpProgress.endDate = new Date();
        }
    }
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('Spiritual', spiritualSchema);