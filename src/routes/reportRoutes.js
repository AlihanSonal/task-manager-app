const router = require('express').Router();
const config = require('../config');
const { readJson } = require('../utils/fileHelper');
const { sortTasks } = require('../filters/taskFilters');
const { TASK_STATUS, TASK_PRIORITY } = require('../config/constants');

// GET /reports/completed  -> every task with status "done"
router.get('/completed', (req, res) => {
  const tasks = readJson(config.tasksFile).filter((task) => task.status === 'completed');

  res.status(200).json({ total: tasks.length, data: tasks });
});

// GET /reports/pending  
router.get('/pending', (req, res) => {
  const tasks = sortTasks(
    readJson(config.tasksFile).filter((task) => task.status !== 'completed'),
    'priority'
  );

  res.status(200).json({
    total: tasks.length,
   
    data: tasks,
  });
});

// GET /reports/summary  -> overview numbers (like a dashboard)
router.get('/summary', (req, res) => {
  const tasks = readJson(config.tasksFile);

  const byStatus = {};
  for (const status of TASK_STATUS) {
    byStatus[status] = tasks.filter((task) => task.status === status).length;
  }

  const byPriority = {};
  for (const priority of TASK_PRIORITY) {
    byPriority[priority] = tasks.filter((task) => task.priority === priority).length;
  }

  // workload of every assignee (names are grouped case-insensitively): total / completed / pending
  const workload = [];
  for (const task of tasks) {
    const name = task.assignee || '';
    let entry = workload.find((w) => w.assignee.toLowerCase() === name.toLowerCase());
    if (!entry) {
      entry = { assignee: name, total: 0, completed: 0, pending: 0 };
      workload.push(entry);
    }
    entry.total += 1;
    if (task.status === 'completed') entry.completed += 1;
    else entry.pending += 1;
  }

  res.status(200).json({
    data: {
      totalTasks: tasks.length,
      byStatus,
      byPriority,
      completionRate: tasks.length === 0 ? 0 : Math.round((byStatus.completed / tasks.length) * 1000) / 10, // percent
      workload,
    },
  });
});

module.exports = router;
