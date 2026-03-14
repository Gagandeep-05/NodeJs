import express from "express";
const app = express();
import cookieParser from "cookie-parser";
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/set-theme/:mode', (req, res) => {
    const theme = req.params.mode == 'dark' ? 'dark' : 'light';
    res.cookie('theme', theme);
    res.redirect('/')
});

app.get('/', (req, res) => {
    const theme = req.cookies.theme || 'light';
    res.send(`
        <html>
            <head>
                <link rel="stylesheet" type="text/css" href="/${theme}-style.css">
            </head>
            <body>
                <h1>Current Theme: ${theme}</h1>
                <a href="/set-theme/light">Light Theme</a>
                <a href="/set-theme/dark">Dark Theme</a>
            </body>
        </html>
    `);
});

app.listen(3000, () => {
    console.log('Server is running ✅ on port 3000');
});

