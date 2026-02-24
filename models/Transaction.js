const db = require('../config/database');

// Your 13-character randomizer
const generateTransactionId = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 13; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
};

const Transaction = {
    // --- 1. CREATE TRANSACTION (Now with Audit Trail) ---
    create: async (data) => {
        const { 
            customer_id, payment_method, payment_status, 
            security_deposit = 0, balance = 0, created_by // <-- Added created_by
        } = data;
        
        const customId = generateTransactionId(); 

        const query = `
            INSERT INTO transactions 
            (transaction_id, customer_id, transaction_date, payment_method, payment_status, security_deposit, balance, created_by)
            VALUES (?, ?, NOW(), ?, ?, ?, ?, ?)`;

        await db.execute(query, [
            customId, 
            customer_id, 
            payment_method, 
            payment_status, 
            security_deposit, 
            balance,
            created_by // <-- Saving the Maker's ID
        ]);

        return customId;
    },

    // --- 2. DASHBOARD SUMMARY (Now fetching the Maker's Name) ---
    getDashboardSummary: async () => {
        const query = `
            SELECT 
                t.transaction_id,
                t.transaction_date,
                c.full_name AS customer_name,
                e.model AS equipment_model,
                ti.total_cost,
                t.payment_status,
                u.username AS processed_by -- <-- The Audit Trail name
            FROM transactions t
            JOIN customers c ON t.customer_id = c.customer_id
            JOIN transaction_items ti ON t.transaction_id = ti.transaction_id
            JOIN equipment e ON ti.equipment_id = e.unit_id
            LEFT JOIN users u ON t.created_by = u.user_id`; // <-- Joining the users table

        const [rows] = await db.execute(query);
        return rows;
    }
};

module.exports = Transaction;