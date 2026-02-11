const express = require('express');
const path = require('path');
const tasks = require('./tasks');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// GET /api/tasks - List all tasks
app.get('/api/tasks', (req, res) => {
  const allTasks = tasks.listTasks();
  res.json(allTasks);
});

// POST /api/tasks - Add a new task
app.post('/api/tasks', (req, res) => {
  try {
    const { title } = req.body;
    
    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }
    
    const newTask = tasks.addTask(title);
    res.status(201).json(newTask);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/tasks/:id - Delete a task
app.delete('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const deleted = tasks.deleteTask(id);
  
  if (!deleted) {
    return res.status(404).json({ error: 'Task not found' });
  }
  
  res.status(204).send();
});

// PATCH /api/tasks/:id - Mark a task as completed
app.patch('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const updatedTask = tasks.completeTask(id);
  
  if (!updatedTask) {
    return res.status(404).json({ error: 'Task not found' });
  }
  
  res.json(updatedTask);
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

// Start server
const server = app.listen(PORT, () => {
  console.log(`Todo API server running on port ${PORT}`);
});

module.exports = { app, server };
