import express from "express";
const app = express();
import cookieSession from "cookie-session";

app.use(cookieSession({
    name: 'Session',
    keys: ['Key1', 'Key2'],
    maxAge: 30000
}));

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', (req, res) => {
    if (req.session.views) {
        req.session.views++;
    } else {
        req.session.views = 1;
    }
    res.send(`
        <html>
            <body>
                <h1>Homepage</h1>
                <p>You have visited this page ${req.session.views} times.</p>
            </body>
        </html>
    `);
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});