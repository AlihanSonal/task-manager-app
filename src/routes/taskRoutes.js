const router = require('express').Router();
const { randomUUID } = require('crypto');
const config = require('../config');
const Task = require('../models/Task');
const validateTask = require('../middleware/validateTask');
const { readJson, writeJson } = require('../utils/fileHelper');
const { filterTasks, sortTasks } = require('../filters/taskFilters');
const { searchItems } = require('../filters/search');
const { paginate } = require('../filters/paginate');

// GET /tasks?status=&priority=&sort=priority|createdAt&page=1&limit=10
router.get('/', (req, res) => {
  const { status, priority, sort, page, limit } = req.query;

  let tasks = readJson(config.tasksFile);
  tasks = filterTasks(tasks, { status, priority });
  tasks = sortTasks(tasks, sort);

  res.status(200).json(paginate(tasks, page, limit));
});

// GET /tasks/search?keyword=backend  (looks in title and description)
// Must stay above "/:id", otherwise "search" would be read as an id.
router.get('/search', (req, res) => {
  const { keyword, page, limit } = req.query;
  const tasks = searchItems(readJson(config.tasksFile), keyword, ['title', 'description']);

  res.status(200).json(paginate(tasks, page, limit));
});

// GET /tasks/assignee/musa  (case-insensitive)
router.get('/assignee/:assignee', (req, res) => {
  const name = req.params.assignee.trim().toLowerCase();
  const tasks = readJson(config.tasksFile).filter((t) => (t.assignee || '').toLowerCase() === name);

  res.status(200).json(paginate(tasks, req.query.page, req.query.limit));
});

// GET /tasks/:id
router.get('/:id', (req, res) => {
  const task = readJson(config.tasksFile).find((t) => t.id === req.params.id);
  if (!task) {
    return res.status(404).json({ error: `Task with id "${req.params.id}" not found` });
  }
  res.status(200).json({ data: task });
});

// POST /tasks
router.post('/', validateTask, (req, res) => {
  const tasks = readJson(config.tasksFile);
  const task = new Task({ id: new Date(), ...req.body });

  tasks.push(task);
  writeJson(config.tasksFile, tasks);
  res.status(201).json({ message: 'Task created', data: task });
});

// PUT /tasks/:id  
router.put('/:id', validateTask, (req, res) => {
  const tasks = readJson(config.tasksFile);
  const index = tasks.findIndex((t) => t.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: `Task with id "${req.params.id}" not found` });
  }

  tasks[index] = new Task({ ...tasks[index], ...req.body });
  writeJson(config.tasksFile, tasks);
  res.status(200).json({ message: 'Task updated', data: tasks[index] });
});

// DELETE /tasks/:id
router.delete('/:id', (req, res) => {
  const tasks = readJson(config.tasksFile);
  const index = tasks.findIndex((t) => t.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: `Task with id "${req.params.id}" not found` });
  }

  const [removed] = tasks.splice(index, 1);
  writeJson(config.tasksFile, tasks);
  res.status(200).json({ message: 'Task deleted', data: removed });
});

module.exports = router;
