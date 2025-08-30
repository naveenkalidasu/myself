 
const mongoose = require('mongoose');

const goalsSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    placementGoal: {
        target: {
            type: String,
            default: '18-24 LPA'
        },
        progress: {
            type: Number,
            min: 0,
            max: 100,
            default: 0
        },
        steps: [{
            description: String,
            completed: Boolean
        }]
    },
    fitnessGoal: {
        targetWeight: Number,
        currentWeight: Number,
        progress: {
            type: Number,
            min: 0,
            max: 100,
            default: 0
        },
        deadline: Date
    },
    sankalpGoal: {
        daysCompleted: {
            type: Number,
            default: 0
        },
        totalDays: {
            type: Number,
            default: 108
        },
        progress: {
            type: Number,
            min: 0,
            max: 100,
            default: 0
        }
    },
    academicGoal: {
        targetCGPA: Number,
        currentCGPA: Number,
        progress: {
            type: Number,
            min: 0,
            max: 100,
            default: 0
        },
        semester: Number
    },
    personalGoal: {
        description: String,
        wakeUpTime: String,
        habits: [{
            name: String,
            streak: Number
        }],
        progress: {
            type: Number,
            min: 0,
            max: 100,
            default: 0
        }
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

goalsSchema.pre('save', function(next) {
    // Calculate progress percentages
    if (this.fitnessGoal.currentWeight && this.fitnessGoal.targetWeight) {
        const totalChange = Math.abs(this.fitnessGoal.targetWeight - this.fitnessGoal.currentWeight);
        const currentChange = Math.abs(this.fitnessGoal.currentWeight - this.fitnessGoal.currentWeight);
        this.fitnessGoal.progress = Math.min(100, Math.max(0, (currentChange / totalChange) * 100));
    }
    
    this.sankalpGoal.progress = (this.sankalpGoal.daysCompleted / this.sankalpGoal.totalDays) * 100;
    
    if (this.academicGoal.currentCGPA && this.academicGoal.targetCGPA) {
        this.academicGoal.progress = (this.academicGoal.currentCGPA / this.academicGoal.targetCGPA) * 100;
    }
    
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('Goals', goalsSchema);