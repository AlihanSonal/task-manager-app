const app = require('./app');
const config = require('./config');

app.listen(config.port, () => {
  console.log(`Task Manager API running on http://localhost:${config.port}${config.apiPrefix}`);
});
