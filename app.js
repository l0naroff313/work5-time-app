const express = require('express');

const app = express();

let timeRequestCount = 0;

app.get('/time', (req, res) => {
  timeRequestCount += 1;

  res.json({
    time: Math.floor(Date.now() / 1000)
  });
});

app.get('/metrics', (req, res) => {
  res.json({
    count: timeRequestCount
  });
});

app.resetMetrics = () => {
  timeRequestCount = 0;
};

if (require.main === module) {
  const port = process.env.PORT || 3000;

  app.listen(port, () => {
    console.log(`App is running on port ${port}`);
  });
}

module.exports = app;
