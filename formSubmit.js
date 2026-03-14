import express from 'express';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.use(express.urlencoded({ extended: true }));

app.get('/showform', (req, res) => {
  res.send(`
    <form action="/submitform" method="post">
    Username: <input type="text" name="username"><br>
    Email: <input type="email" name="email"><br>
    <input type="submit" value="Submit">
  </form>
    `)
});

app.post('/submitform', (req, res) => {
  const { username, email } = req.body;
  const data = { username, email };
  fs.appendFile('formdata.txt', JSON.stringify(data) + '\n', (err) => {
    if (err) console.error('Error writing to file', err);
  });
  res.send(`Form submitted! Username: ${username}, Email: ${email}`);
  console.log(req.body);
});

app.listen(3000, () => console.log('server is running✅'));