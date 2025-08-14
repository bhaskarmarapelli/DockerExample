const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let todos = [{ id: 1, text: "Learn CI/CD", done: false }];

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/todos', (req, res) => {
  res.json(todos);
});

app.post('/api/todos', (req, res) => {
  const { text } = req.body || {};
  if (!text || typeof text !== 'string' || !text.trim()) {
    return res.status(400).json({ error: 'text is required' });
  }
  const todo = { id: Date.now(), text: text.trim(), done: false };
  todos.push(todo);
  res.status(201).json(todo);
});

// Export app for testing
module.exports = app;

// Start server only if run directly
if (require.main === module) {
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`API listening on ${port}`));
}
