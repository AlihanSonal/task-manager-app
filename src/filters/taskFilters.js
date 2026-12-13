const { TASK_PRIORITY } = require('../config/constants');

/** Keeps only tasks matching the given status / priority (both optional). */
function filterTasks(tasks, { status, priority } = {}) {
  return tasks.filter((task) => (!status || task.status === status) && (!priority || task.priority === priority));
}

/**
 * ?sort=priority   most urgent first
 * ?sort=createdAt  newest first
 * Unknown values are ignored.
 */
function sortTasks(tasks, sort) {
  if (sort === 'priority') {
    // The position in TASK_PRIORITY is the rank (low = 0, high = 2).
    return [...tasks].sort((a, b) => TASK_PRIORITY.indexOf(b.priority) - TASK_PRIORITY.indexOf(a.priority));
  }
  if (sort === 'createdAt') {
    return [...tasks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
  return tasks;
}

module.exports = { filterTasks, sortTasks };
