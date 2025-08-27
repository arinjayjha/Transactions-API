const express = require('express');
const store = require('./data/transactionsStore');

const app = express();
app.use(express.json());

// Routes
app.get('/api/transactions', (req, res) => {
  res.status(200).json(store.getAll());
});

app.post('/api/transactions', (req, res) => {
  const { id, type, amount } = req.body || {};
  if (typeof id !== 'number' || typeof type !== 'string' || typeof amount !== 'number') {
    return res.status(400).json({ error: 'id (number), type (string), amount (number) are required' });
  }
  const created = { id, type, amount };
  store.add(created);
  return res.status(201).json(created);
});

app.put('/api/transactions/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = store.findIndexById(id);
  if (idx === -1) return res.status(404).json({ error: 'Transaction not found' });

  const items = store.getAll();
  const updated = { ...items[idx], ...req.body };
  items[idx] = updated;
  store.setAll(items);
  return res.status(200).json(updated);
});

app.delete('/api/transactions/:id', (req, res) => {
  const id = Number(req.params.id);
  const items = store.getAll();
  const idx = store.findIndexById(id);
  if (idx === -1) return res.status(404).json({ error: 'Transaction not found' });
  items.splice(idx, 1);
  store.setAll(items);
  // Return the remaining list so tests can assert it's gone (per assignment wording)
  return res.status(200).json(items);
});

module.exports = app;
