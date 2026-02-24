const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const TransactionItem = require('../models/TransactionItems');
const verifyToken = require('../middleware/auth'); 

router.post('/add', verifyToken, async (req, res) => { 
    try {
        const { 
            customer_id, 
            start_date, 
            end_date, 
            payment_method, 
            equipment_id, 
            add_ons,
            payment_status = 'Paid', 
            security_deposit = 0,
            balance = 0
            
        } = req.body;

        
        if (!customer_id || !equipment_id || !start_date || !end_date || !payment_method) {
            return res.status(400).json({ error: "Missing required fields." });
        }

        
        const created_by = req.user.userId;

        
        const transactionId = await Transaction.create({
            customer_id,
            payment_method,
            payment_status,
            security_deposit,
            balance,
            created_by 
        });

        
        const itemId = await TransactionItem.add({
            transaction_id: transactionId,
            equipment_id,
            start_date,
            end_date,
            add_ons
        });

        res.status(201).json({ 
            message: "Success! Rental recorded.", 
            transactionId, 
            itemId 
        });

    } catch (error) {
        console.error("API Error:", error.message);
        res.status(500).json({ error: error.message });
    }
});


// Summary for displaying 
router.get('/summary', verifyToken, async (req, res) => { 
    try {
        const data = await Transaction.getDashboardSummary();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;