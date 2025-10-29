const express = require('express');
const path = require('path');
const app = express();

// serve static files
app.use(express.static(path.join(__dirname, 'public')));

// simple API to compute (optional)
app.get('/api/calc', (req, res) => {
  const { a, b, op } = req.query;
  const x = parseFloat(a);
  const y = parseFloat(b);
  if (isNaN(x) || isNaN(y)) return res.status(400).json({ error: 'Invalid numbers' });

  let result;

  switch (op) {
    case 'add':
      // Nếu là phép cộng thì trả ra "Hello World!"
      result = "Hello World!";
      break;
    case 'sub':
      result = x - y;
      break;
    case 'mul':
      result = x * y;
      break;
    case 'div':
      if (y === 0) return res.status(400).json({ error: 'Division by zero' });
      result = x / y;
      break;
    default:
      return res.status(400).json({ error: 'Invalid op' });
  }

  res.json({ result });
});

// bind to port from env (Heroku) or 3000 locally
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});
