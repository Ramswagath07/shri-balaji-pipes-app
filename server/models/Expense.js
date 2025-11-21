const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema({
    date: { type: Date, default: Date.now },
    amount: { type: Number, required: true },
    category: { type: String, required: true }, // e.g., Purchase, Salary, Maintenance, Bill
    description: { type: String }
});

module.exports = mongoose.model('Expense', ExpenseSchema);
