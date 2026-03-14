import http from 'http';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.write("<h1 style='color: blue'>we are learning http module</h1>");
  res.write("<p style='color: green'>this is paragraph</p>");
  res.end("hi, this is working fine!");
  console.log('response sent');
}); 

server.listen(3000,() => {
  console.log('server is listening on port 3000');
});