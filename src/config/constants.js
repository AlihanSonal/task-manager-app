// Each list has a Set next to it: the array is for error text, the Set is for fast `.has()` checks.
const TASK_STATUS = [ 'pending', 'completed'];
const TASK_STATUS_SET = new Set(TASK_STATUS);

// Ordered from least to most urgent: the index of a priority is its rank (used for sorting).
const TASK_PRIORITY = ['low', 'medium', 'high'];
const TASK_PRIORITY_SET = new Set(TASK_PRIORITY);

module.exports = {
  TASK_STATUS,
  TASK_STATUS_SET,
  TASK_PRIORITY,
  TASK_PRIORITY_SET,
};
