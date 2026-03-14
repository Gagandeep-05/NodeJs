// http server to print a message also from previously existing file using the readfile method  apply color to the message and content read from the file 

const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  fs.readFile('text.txt', 'utf8', (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/html' });
      res.end('<h2 style="color:red;">Error reading the file!</h2>');
      return;
    }

    const message = '<h1 style="color:blue;">hello from the Node.js server!</h1>';
    const fileContent = `<p style="color:green;">${data}</p>`;

    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`${message}${fileContent}`);
  });
});


server.listen(3000, () => {
  console.log(`Server running at port 3000`);
});

