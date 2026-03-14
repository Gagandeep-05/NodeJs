const express = require("express");
const app = express();



const logger = (req, res, next) => {
    const method = req.method;
    const url = req.url;
    const time = new Date().toLocaleString();

    console.log(`[${time}] ${method} ${url}`);
    next();
}

app.use(logger);

app.get('/',(req, res) => {
    res.send("home page");
})

app.get('/about', (req, res) => {
    res.send("about page")
})

app.listen(3000, () => {
    console.log("server is running on port 3000");
})