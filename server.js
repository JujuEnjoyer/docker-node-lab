const http = require('http');

const port = process.env.PORT || 3000;

http.createServer((request, response) => {
  response.writeHead(200, {
    'Content-Type': 'text/plain; charset=utf-8'
  });
  response.end('Hello from GitHub Container Registry!\n');
}).listen(port, '0.0.0.0', () => {
  console.log(`Server started on port ${port}`);
});
