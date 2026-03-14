const express = require('express')
const app = express();
const session = require('express-session');
app.request(session({
    secret: 'mySecret',
    saveUninitialized: 'false',
    resave: 'false'
}));

app.get('/login',(req, res) =>{
    req.session.user = {username: 'gagandeep', email: 'gagandeep@gmail.com'};
    res.send('you have been logged in');
});

app.get('/dashboard', (req, res) => {
    if(req.session.user){
        res.send(`welcome ${req.session.user.username}`);
    } else{
        res.send('login required');
    }
});

app.get('/logout',(req, res) => {
    req.session.destroy((err) => {
        if(err){
            res.send('error in login')
        } else {
            res.send('you have been logged out');
        }
    })
});
app.listen(3000);
