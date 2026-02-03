const categoriesRoutes = require("./routes/categories.routes");
const equipmentRoutes = require("./routes/equipment.routes");
const usersRoutes = require("./routes/users.routes");
const customersRoutes = require("./routes/customers.routes");
const transactionsRoutes = require("./routes/transactions.routes");
const transactionItemsRoutes = require("./routes/transactionItems.routes");

app.use("/api/categories", categoriesRoutes);
app.use("/api/equipment", equipmentRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/customers", customersRoutes);
app.use("/api/transactions", transactionsRoutes);
app.use("/api/transaction-items", transactionItemsRoutes);

// Optional home route
app.get("/", (req, res) => res.send("Welcome to StillHouse API"));

// Middleware
app.use(express.json());

// Routes
const equipmentRoutes = require("./routes/equipment.routes");
const usersRoutes = require("./routes/users.routes");
const rentalsRoutes = require("./routes/rentals.routes");

app.use("/api/equipment", equipmentRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/rentals", rentalsRoutes);

// Start server
app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});
