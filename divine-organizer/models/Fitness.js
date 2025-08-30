 
const mongoose = require('mongoose');

const fitnessSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    currentWeight: {
        value: Number,
        unit: {
            type: String,
            default: 'kg'
        }
    },
    targetWeight: {
        value: Number,
        unit: {
            type: String,
            default: 'kg'
        }
    },
    height: {
        value: Number,
        unit: {
            type: String,
            default: 'cm'
        }
    },
    bmi: Number,
    gymSchedule: [{
        day: String,
        exercises: [{
            name: String,
            sets: Number,
            reps: Number,
            weight: Number
        }]
    }],
    meals: [{
        date: Date,
        items: [{
            name: String,
            calories: Number,
            protein: Number,
            carbs: Number,
            fats: Number
        }],
        totalCalories: Number
    }],
    waterIntake: [{
        date: Date,
        amount: Number, // in ml
        goal: {
            type: Number,
            default: 2000
        }
    }],
    medicalHistory: {
        allergies: [String],
        conditions: [String],
        vaccinations: [{
            name: String,
            date: Date
        }]
    },
    sleepRecords: [{
        date: Date,
        hours: Number,
        quality: {
            type: String,
            enum: ['Poor', 'Fair', 'Good', 'Excellent']
        }
    }],
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

fitnessSchema.pre('save', function(next) {
    if (this.currentWeight && this.height) {
        const weightKg = this.currentWeight.unit === 'kg' ? 
            this.currentWeight.value : this.currentWeight.value * 0.453592;
        const heightM = this.height.unit === 'm' ? 
            this.height.value : this.height.value / 100;
        this.bmi = weightKg / (heightM * heightM);
    }
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('Fitness', fitnessSchema);