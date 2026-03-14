import express from "express";
const app = express();
app.use(express.static('public'));


app.get("/", (req, res) => {
  res.send(`
    <html>
        <head>
            <link rel="stylesheet" type="text/css" href="/style.css">
        </head>
        <body>
            <h1>NODE JS</h1>
        </body>
    </html>
    `);
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});