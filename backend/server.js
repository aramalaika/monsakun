// Entry point: tinggal nyalain server
const app = require('./app');

if (require.main === module) {
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`Monsakun API jalan di http://localhost:${port}`));
}

module.exports = app;
