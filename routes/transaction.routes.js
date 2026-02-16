const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const TransactionItem = require('../models/TransactionItems');

router.post('/add', async (req, res) => {
    try {
        const { customer_id, start_date, end_date, payment_method, equipment_id, add_ons } = req.body;

        // Helper to ensure walang kulang sa pagsend sa DB
        if (!customer_id || !start_date || !end_date || !equipment_id) {
            return res.status(400).json({ error: "Required fields are missing." });
        }

        // Step 1: Makes The header
        const transactionId = await Transaction.create({ // Gets transaction ID sa TransactionItems.routes
            customer_id, //Auto Incremented
            payment_method,
            payment_status: 'Paid'
        });

        // Step 2: Create Transaction Item
        const itemId = await TransactionItem.add({
            transaction_id: transactionId,
            equipment_id,
            start_date,
            end_date,
            add_ons
        });

        res.status(201).json({ message: "Successfully saved to both tables!", transactionId, itemId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// Summary for displaying
router.get('/summary', async (req, res) => {
    try {
        const data = await Transaction.getDashboardSummary();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;