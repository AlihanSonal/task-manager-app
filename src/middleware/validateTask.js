const { TASK_STATUS, TASK_STATUS_SET, TASK_PRIORITY, TASK_PRIORITY_SET } = require('../config/constants');

const trim = (value) => (typeof value === 'string' ? value.trim() : value);

/**
 * Validates the Task entity itself. The same rules apply wherever it is used:
 * title, description, priority and assignee are required and must not be empty;
 * status is optional (defaults to "todo") but must be valid when sent.
 * On success req.body is replaced with the cleaned, allowed fields only.
 */
function validateTask(req, res, next) {
  const body = req.body || {};
  const title = trim(body.title);
  const description = trim(body.description);
  const priority = trim(body.priority);
  const assignee = trim(body.assignee);
  const status = trim(body.status);

  const errors = [];

  // Validate title
  if (typeof title !== 'string' || title.length === 0) {
    errors.push('"title" is required and must be a non-empty string');
  } else if (title.length > 150) {
    errors.push('"title" must be at most 150 characters');
  }

  // Validate description
  if (typeof description !== 'string' || description.length === 0) {
    errors.push('"description" is required and must be a non-empty string');
  } else if (description.length > 2000) {
    errors.push('"description" must be at most 2000 characters');
  }

  // Validate priority
  if (!TASK_PRIORITY_SET.has(priority)) {
    errors.push(`"priority" is required and must be one of: ${TASK_PRIORITY.join(', ')}`);
  }

  // Validate assignee
  if (typeof assignee !== 'string' || assignee.length === 0) {
    errors.push('"assignee" is required and must be a non-empty string');
  }

  // Validate status
  if (status !== undefined && !TASK_STATUS_SET.has(status)) {
    errors.push(`"status" must be one of: ${TASK_STATUS.join(', ')}`);
  }

  // If any errors were collected, return all of them at once
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  // Construct sanitized task object
  const task = { title, description, priority, assignee };
  if (status !== undefined) {
    task.status = status;
  }

  req.body = task;
  next();
}

module.exports = validateTask;
