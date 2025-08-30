 
const mongoose = require('mongoose');

const financeSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    monthlyExpenses: [{
        month: String,
        year: Number,
        categories: [{
            name: String,
            amount: Number,
            budget: Number
        }],
        total: Number
    }],
    incomes: [{
        source: String,
        amount: Number,
        frequency: {
            type: String,
            enum: ['Daily', 'Weekly', 'Monthly', 'Yearly']
        },
        date: Date
    }],
    savingsGoals: [{
        name: String,
        targetAmount: Number,
        currentAmount: Number,
        targetDate: Date,
        completed: {
            type: Boolean,
            default: false
        }
    }],
    investments: [{
        type: String,
        amount: Number,
        date: Date,
        returnRate: Number,
        maturityDate: Date
    }],
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

financeSchema.pre('save', function(next) {
    // Calculate total for monthly expenses
    this.monthlyExpenses.forEach(expense => {
        expense.total = expense.categories.reduce((sum, category) => sum + category.amount, 0);
    });
    
    // Check if savings goals are completed
    this.savingsGoals.forEach(goal => {
        if (goal.currentAmount >= goal.targetAmount) {
            goal.completed = true;
        }
    });
    
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('Finance', financeSchema);