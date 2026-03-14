const express = require('express');
const app = express();
app.use(express.urlencoded({ extended: true }));

const checkAuth = (req,res,next) => {
    const {username} = req.body;
    if(username === 'Admin'){
        next();
    } else {
        res.send('<h1>Unauthorize access</h1>');
    }
}

app.get('/',(req, res) => {
    res.send(`
            <h2>Login Page</h2>
    <form action="/dashboard" method="POST">
      <label>Username:</label>
      <input type="text" name="username" required />
      <button type="submit">Login</button>
    </form>
        `)
})

app.post('/dashboard',checkAuth,(req, res) => {
    res.send('<h1> welcome Admin</h1>');
})

app.listen(3000);