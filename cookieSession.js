import express from "express";
const app = express();
import cookieSession from "cookie-session";
app.use(cookieSession({
    name: 'mysession',
    keys: ['key1','key2'],
    maxAge: 30000
}));
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/login', (req, res) => {
    req.session.user = 'GAGANDEEP';
    res.send('your session is created');
});

app.get('/dashboard',(req, res) => {
    if(req.session.user){
        res.send(`welcome ${req.session.user}`);
    } else {
        res.send('please login first');
    }
});

app.get('/logout',(req, res) => {
    req.session = null;
    res.send("you have been logged out");
});

app.listen(3000,() => {
    console.log("server running successfully in port 3000");
});

