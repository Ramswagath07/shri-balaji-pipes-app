const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const Expense = require('../models/Expense');

router.get('/dashboard', async (req, res) => {
    try {
        const transactions = await Transaction.find();
        const expenses = await Expense.find();

        const totalRevenue = transactions.reduce((acc, curr) => acc + curr.amount, 0);
        const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);
        const profit = totalRevenue - totalExpenses;

        // Monthly data aggregation (simplified for now)
        // In a real app, use MongoDB aggregation pipeline

        res.json({
            totalRevenue,
            totalExpenses,
            profit,
            transactionCount: transactions.length,
            expenseCount: expenses.length
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
