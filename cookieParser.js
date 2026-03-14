import express from "express";
const app = express();
import cookieParser from "cookie-parser";
app.use(cookieParser());

app.get('/set', (req, res) => {
    res.cookie('coursecode','nodejs', {maxAge: 10000});
    res.send('Cookie is set');
});

app.get('/get',(req, res)=> {
    console.log(req.cookies);
    res.send();
});

app.get('/clear', (req, res) => {
    res.clearCookie('coursecode');
    res.send('Cookie is deleted');
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});