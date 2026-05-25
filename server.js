const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end(JSON.stringify({ message: "Hello from sidecar-example" }));
});

server.listen(8080, () => {
  console.log("sidecar-example listening on port 8080");
});