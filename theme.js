const express = require('express');
const cookieParser = require('cookie-parser');

const app = express();
app.use(cookieParser());

// Home route
app.get('/', (req, res) => {
  const theme = req.cookies.theme || 'light'; // default: light

  // Simple colors based on theme
  const bg = theme === 'dark' ? 'black' : 'white';
  const color = theme === 'dark' ? 'white' : 'black';

  res.send(`
    <html>
      <body style="background:${bg}; color:${color}; font-family:Arial;">

        <h1>Current Theme: ${theme}</h1>

        <p>Choose Theme:</p>
        <a href="/set-theme/light">Light</a> |
        <a href="/set-theme/dark">Dark</a>

      </body>
    </html>
  `);
});

// Set Light theme
app.get('/set-theme/light', (req, res) => {
  res.cookie('theme', 'light');   // set cookie
  res.redirect('/');              // go back to home
});

// Set Dark theme
app.get('/set-theme/dark', (req, res) => {
  res.cookie('theme', 'dark');    // set cookie
  res.redirect('/');              // go back to home
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
