# Stillhouse Equipment Rental API - Transaction Module

This repository contains the backend logic for managing camera equipment rentals, specifically focusing on the database normalization between transactions and rental items.

## Key Features
* **Custom 13-Character Transaction IDs**: Instead of standard auto-incrementing integers, this system generates a case-sensitive alphanumeric ID (e.g., `A1b2C3d4E5f6G`) for every new rental session.
* **Dual-Table Normalization**: A single API call handles data insertion into both the `transactions` (header) and `transaction_items` (line items) tables.
* **Automated Cost Calculation**: The backend automatically fetches the `unit_cost` from the equipment table and calculates the `total_cost` based on the rental duration.
* **Dashboard Summary**: A unified `GET` endpoint that performs a 4-way SQL JOIN to display customer names and equipment models in a single view.

## Known Exclusions
* **Authentication Middleware**: The `verifyToken` middleware is currently bypassed in `transactionRoutes.js` to allow for direct API testing via Postman.
* **Equipment Management**: This module focuses purely on transactions; adding or editing the equipment list is handled by a separate administrative module.

## Needs to Be changed
* **Dashcboard Summary**: in the models transaction.js the query is not finished it is only temporary for testing

## Testing with Postman
1. Run the server: `npm run dev`.
2. Use `POST /api/transactions/add` to create a new rental.
3. Use `GET /api/transactions/summary` to view the dashboard data.