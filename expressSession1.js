import express from 'express';
import session from 'express-session';
const app = express();
app.use(session({
    secret: 'secretKey',
    resave: false,
    saveUninitialized: true
}));
app.use(express.urlencoded({ extended: true }));


app.get('/login', (req, res) => {
    res.send(`
        <html>
            <body>
                <h1>Enter your details</h1>
                <form method="POST" action="/dashboard">
                    <input type="text" name="username" placeholder="username" required/>
                    <input type="email" name="email" placeholder="email" required/>
                    <button type="submit">Submit</button>
                </form>
            </body>
        </html>
    `);
});


app.post('/dashboard', (req, res) => {
    const { username, email } = req.body;
    req.session.user = { username, email };
    res.send(`
        <h1>Welcome ${username}</h1>
        <p>Your email: ${email}</p>
        <a href="/logout">Logout</a>
    `);
});


app.get('/dashboard', (req, res) => {
    if (req.session.user) {
        res.send(`
            <h1>Welcome ${req.session.user.username}</h1>
            <p>Your email: ${req.session.user.email}</p>
            <a href="/logout">Logout</a>
        `);
    } else {
        res.send('Login required. <a href="/login">Go to login</a>');
    }
});


app.get('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            res.send('Error in logout');
        } else {
            res.send('You have been logged out');
        }
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});