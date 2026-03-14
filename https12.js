const fs = require('fs');
const http = require('http');
const { URLSearchParams } = require('url');

const server = http.createServer((req, res) => {

    if(req.url === '/' && req.method === 'GET'){
        res.writeHead(200, {'content-type':'text/html'});
        res.end(`
      <form action="/submit" method="POST">
        <label>Name: </label>
        <input type="text" name="name" /><br><br>
        
        <label>Age: </label>
        <input type="number" name="age" /><br><br>

        <button type="submit">Submit</button>
      </form>
            `)
    }


    else if(req.url === '/submit' && req.method === 'POST'){
        let body = '';

        req.on('data', Chunk => {
            body += Chunk.toString();
        });

        req.on('end',() => {
            const params = new URLSearchParams(body);
            const name = params.get('name');
            const age = params.get('age');


            res.writeHead(200, {'constent-type':'text/html'});
            res.end(`<h1> hello ${name}, your age is ${age} </h1>`);
        })
    }

    else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end(`<p> page not found error </p>`)
    }

});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});