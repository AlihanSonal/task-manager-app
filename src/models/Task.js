/**
 * Task model: declares the fields. No validation here (see middleware/validateTask.js).
 * Only the listed fields can ever be set.
 */
class Task {
  id;
  title;
  description;
  status;
  priority;
  assignee;
  createdAt;

  constructor({ id, title, description, status, priority, assignee, createdAt } = {}) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.status = status ?? 'pending';
    this.priority = priority;
    this.assignee = assignee;
    this.createdAt = createdAt || new Date();
  }
}

module.exports = Task;
