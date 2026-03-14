import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { body, validationResult } from 'express-validator';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.urlencoded({ extended: true }));

app.get('/showform', (req, res) => {
    res.sendFile(path.join(__dirname, 'formval.html'));
});

app.post('/submit', [
    body('name').notEmpty().withMessage('Name field cannot be empty'),
    body('email').isEmail().withMessage('Please enter a valid email address')
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const errorMessages = errors.array().map(err => `<li>${err.msg}</li>`).join('');
        return res.send(`
            <h1>Form submission failed</h1>
            <ul>${errorMessages}</ul>
            <a href="/showform">Go back to the form</a>
        `);
    }
    res.send(`<h2>Form submitted successfully!</h2> 
              <p>Name: ${req.body.name}</p> 
              <p>Email: ${req.body.email}</p>`);
});

app.listen(3000, () => console.log('Server is running✅')); 