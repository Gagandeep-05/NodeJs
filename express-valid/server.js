const express = require('express');
const path = require('path');
const { body, validationResult } = require('express-validator');

const app = express();

app.use(express.urlencoded({ extended: true }));

// Serve HTML Form
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'form.html'));
});

// POST Route with Validation
app.post('/submit', 
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Invalid Email Address')
  ],
  (req, res) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.send(`
        <h3>Validation Errors:</h3>
        <ul>
          ${errors.array().map(err => `<li>${err.msg}</li>`).join('')}
        </ul>
        <a href="/">Go Back</a>
      `);
    }

    const { name, email } = req.body;
    res.send(`
      <h1>Form Submitted Successfully!</h1>
      <p>Name: ${name}</p>
      <p>Email: ${email}</p>
      <a href="/">Go Back</a>
    `);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
