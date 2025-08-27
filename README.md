# Transactions API (Express + Jest + Supertest)

This project implements the CRUD routes required by the assignment and includes tests covering all requirements.

## Endpoints
- `GET /api/transactions` — returns all transactions
- `POST /api/transactions` — adds a transaction
- `PUT /api/transactions/:id` — updates a transaction (e.g., amount or type)
- `DELETE /api/transactions/:id` — deletes a transaction and returns the remaining list

## Sample Data
```json
[
  { "id": 1, "type": "deposit", "amount": 1000 },
  { "id": 2, "type": "withdrawal", "amount": 500 }
]
```

## Run locally
```bash
npm install
npm test        # run tests
npm run dev     # start server on http://localhost:3000 (optional)
```
