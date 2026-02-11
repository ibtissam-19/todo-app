// In-memory task storage
let tasks = [];
let taskId = 1;

/**
 * Add a new task
 * @param {string} title - The task title
 * @returns {object} The created task
 */
function addTask(title) {
  if (!title || title.trim() === '') {
    throw new Error('Task title cannot be empty');
  }
  
  const task = {
    id: taskId++,
    title: title.trim(),
    completed: false,
    createdAt: new Date()
  };
  
  tasks.push(task);
  return task;
}

/**
 * List all tasks
 * @returns {array} Array of tasks
 */
function listTasks() {
  return tasks;
}

/**
 * Delete a task by ID
 * @param {number} id - The task ID
 * @returns {boolean} True if deleted, false if not found
 */
function deleteTask(id) {
  const index = tasks.findIndex(task => task.id === parseInt(id));
  
  if (index === -1) {
    return false;
  }
  
  tasks.splice(index, 1);
  return true;
}

/**
 * Mark a task as completed
 * @param {number} id - The task ID
 * @returns {object} The updated task or null if not found
 */
function completeTask(id) {
  const task = tasks.find(t => t.id === parseInt(id));
  
  if (!task) {
    return null;
  }
  
  task.completed = true;
  task.completedAt = new Date();
  return task;
}

/**
 * Reset tasks for testing
 */
function resetTasks() {
  tasks = [];
  taskId = 1;
}

module.exports = {
  addTask,
  listTasks,
  deleteTask,
  completeTask,
  resetTasks
};
