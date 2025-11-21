const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
    date: { type: Date, default: Date.now },
    amount: { type: Number, required: true },
    description: { type: String },
    type: { type: String, enum: ['income'], default: 'income' }, // For future extensibility
    paymentMethod: { type: String, enum: ['cash', 'online', 'credit'], default: 'cash' }
});

module.exports = mongoose.model('Transaction', TransactionSchema);
