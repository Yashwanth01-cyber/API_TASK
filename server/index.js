const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../public')));

// Mock database
let items = [
  { id: 1, name: 'Item One', description: 'Description for item one' },
  { id: 2, name: 'Item Two', description: 'Description for item two' }
];

// CRUD Endpoints

// READ: Get all items
app.get('/api/items', (req, res) => {
  res.json(items);
});

// CREATE: Add new item
app.post('/api/items', (req, res) => {
  const newItem = { id: Date.now(), ...req.body };
  items.push(newItem);
  res.json(newItem);
});

// UPDATE: Edit an item
app.put('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = items.findIndex(item => item.id === id);
  if (index !== -1) {
    items[index] = { id, ...req.body };
    res.json(items[index]);
  } else {
    res.status(404).json({ message: 'Item not found' });
  }
});

// DELETE: Remove an item
app.delete('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  items = items.filter(item => item.id !== id);
  res.json({ message: 'Item deleted' });
});

// Start server
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
