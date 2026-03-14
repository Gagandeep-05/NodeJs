import express from 'express';
const app = express();
const mylogger = (req, res) => {
    next();
    console.log('before login');
    console.log('after login');
};

// app.use(mylogger);

app.get('/home',(req, res, next) => {
    res.send();
    console.log('this is home page');
    next();
    console.log('after home page');
});

app.use(mylogger);

app.get('/about', mylogger, (req, res) => {
    res.send();
    console.log('this is about page');
});

app.listen(3000, () => console.log('Server is running on port 3000 ✅'));



