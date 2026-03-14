import express from "express";
const app = express();
import session from "express-session";

app.use(session({
    secret: 'mySecretKey',
    resave: false,
    saveUninitialized: true,
}));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`
        <form method="POST" action="/login">
            Username: <input type="text" name="username" required/>
            Password: <input type="password" name="password" required/>
            <input type="submit" value="Login"/>
        </form>`)
});

app.post('/login', (req, res) => {
    req.session.user = { username: req.body.username , password: req.body.password};
    res.redirect('/dashboard');
});

app.get('/dashboard', (req, res) => {
    if (req.session.user) {
        res.send(`Welcome ${req.session.user.username}! <br><a href="/logout">Logout</a>`);
    } else {
        res.send('Please login first. <a href="/">Go to login</a>');
    }
});

app.get('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            res.send('Error logging out');
        } else {
            res.send('You have been logged out. <a href="/">Login again</a>');
        }
    });
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});