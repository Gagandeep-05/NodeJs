// create express app that accept course and user through textboxarea. then set both the cookie for 1 min and expire after include a button or link to clear the cookie
import express from "express";
const app = express();
import cookieParser from "cookie-parser";
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`
        <form method='POST' action='/setcookie'>
            <input type='text' name='course' required/>
            <input type='text' name='user' required/>
            <button type='submit'>Set Cookie</button>
            <a href="/clear-cookies">Clear Cookies</a>
        </form>
    `);
});

app.post('/setcookie', (req, res) => {
    const { course, user } = req.body;
    res.cookie('course', course, { maxAge: 60000 });
    res.cookie('user', user, { maxAge: 60000 });
    res.send(`Cookies set: Course - ${course}, User - ${user} 
        <br/><a href='/'>Go Back</a>`);
    res.end();

});

app.get('/clear-cookies', (req, res) => {
    res.clearCookie('course');
    res.clearCookie('user');
    res.send('Cookies are deleted');
});

app.listen(3000, () => {
    console.log('Server is running ✅ on port 3000');
});