const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Transaction = require('./models/Transaction');
const Expense = require('./models/Expense');
const bcrypt = require('bcryptjs');

dotenv.config();

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log('MongoDB Connected for Seeding'))
    .catch(err => console.error(err));

const seedData = async () => {
    try {
        // Clear existing data
        await User.deleteMany({});
        await Transaction.deleteMany({});
        await Expense.deleteMany({});

        // Create Users
        const adminPassword = await bcrypt.hash('admin123', 10);
        const staffPassword = await bcrypt.hash('staff123', 10);

        await User.create([
            { username: 'admin', password: adminPassword, role: 'admin' },
            { username: 'staff', password: staffPassword, role: 'staff' }
        ]);

        // Create Transactions
        await Transaction.create([
            { amount: 5000, description: 'Pipe Sale', paymentMethod: 'cash', date: new Date('2023-10-01') },
            { amount: 1200, description: 'Electrical Wiring', paymentMethod: 'online', date: new Date('2023-10-02') },
            { amount: 3000, description: 'Bulk Order - PVC', paymentMethod: 'credit', date: new Date('2023-10-05') },
            { amount: 800, description: 'Switchboard', paymentMethod: 'cash', date: new Date('2023-10-10') }
        ]);

        // Create Expenses
        await Expense.create([
            { amount: 10000, category: 'Purchase', description: 'Stock Refill', date: new Date('2023-10-01') },
            { amount: 500, category: 'Bill', description: 'Electricity Bill', date: new Date('2023-10-03') },
            { amount: 200, category: 'Maintenance', description: 'Shop Cleaning', date: new Date('2023-10-07') }
        ]);

        console.log('Data Seeded Successfully');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();
