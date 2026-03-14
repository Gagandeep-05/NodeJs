const express = require('express');
const app = express();
const path = require('path');
app.use(express.urlencoded({extended: true}))

const checkAuth = (req, res, next) => {
    const username = req.body.username;
    if(username === 'Admin'){
        next();
    } else {
        res.send('<h1>unauthorize access</h1>')
    }

}

app.get('/',(req,res) => {
    res.sendFile(path.join(__dirname,'index.html'));
})

app.post('/dashboard', checkAuth,(req, res) => {
    res.send('<h1>welcome admin</h1>')
})

app.listen(3000);