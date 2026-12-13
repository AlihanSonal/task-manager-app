const path = require('path');

module.exports = {
  port: Number(process.env.PORT) || 3000,
  apiPrefix: '/api',
  tasksFile: path.join(__dirname, '..', 'data', 'tasks.json'),
};
