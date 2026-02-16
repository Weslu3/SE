const express = require('express');
const app = express();

app.use(express.json());

// Import Routes
const transactionRoutes = require('./routes/transaction.routes');
const transactionItemsRoutes = require('./routes/transactionItems.routes');

// Use Routes
app.use('/api/transactions', transactionRoutes);
app.use('/api/items', transactionItemsRoutes);

app.listen(3000, () => console.log('Server running on port 3000'));