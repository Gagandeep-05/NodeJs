const express = require('express');
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`
        <form action="/user" method="POST">
            <input type="text" name="name" placeholder="enter your name" /><br><br>
            <input type="email" name="email" placeholder="enter your email" /><br><br>
            <input type="number" name="number" placeholder="enter your number" /><br><br>
            <input type="text" name="city" placeholder="enter your city" /><br><br>
            <button type="submit">Submit</button>
        </form>
    `);
});

app.post('/user', (req, res) => {
    const { name, email, number, city } = req.body;

    res.send(`
        <h1>Registration Successful</h1>
        <p>Name: ${name}</p>
        <p>Email: ${email}</p>
        <p>Number: ${number}</p>
        <p>City: ${city}</p>
    `);
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});