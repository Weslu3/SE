const db = require('../config/database');

// Helper to generate a 13-character case-sensitive alphanumeric ID
const generateTransactionId = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 13; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
};

const Transaction = {
    create: async (data) => {
        const { 
            customer_id, 
            payment_method, 
            payment_status, 
            security_deposit = 0, 
            balance = 0 
        } = data;

        // Generate the custom ID first
        const customId = generateTransactionId();

        // SQL matches your schema columns exactly
        const query = `
            INSERT INTO transactions 
            (transaction_id, customer_id, transaction_date, payment_method, payment_status, security_deposit, balance)
            VALUES (?, ?, NOW(), ?, ?, ?, ?)`;

        // We provide 7 values for the 7 columns
        await db.execute(query, [
            customId,        // 1 (transaction_id)
            customer_id,     // 2
            payment_method,  // 3
            payment_status,  // 4
            security_deposit,// 5
            balance          // 6
        ]);

        return customId; // Return the generated string so the next table can use it
    },

    // Fetches joined data for your Dashboard Summary
    getDashboardSummary: async () => {
        const query = `
            SELECT 
                t.transaction_id,
                t.transaction_date,
                c.full_name,
                e.model AS equipment_model,
                ti.total_cost,
                t.payment_status
            FROM transactions t
            JOIN customers c ON t.customer_id = c.customer_id
            JOIN transaction_items ti ON t.transaction_id = ti.transaction_id
            JOIN equipment e ON ti.equipment_id = e.unit_id`;

        const [rows] = await db.execute(query);
        return rows;
    }
};

module.exports = Transaction;